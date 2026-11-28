import { useEffect, useRef } from "react";

const vertexSource = `attribute vec2 position; void main(){ gl_Position=vec4(position,0.0,1.0); }`;
const fragmentSource = `precision highp float;
uniform float uTime; uniform vec2 uResolution; uniform vec2 uPointer;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=gl_FragCoord.xy/uResolution; vec2 p=(gl_FragCoord.xy-.5*uResolution)/min(uResolution.x,uResolution.y); float t=uTime*.16; float n=noise(p*3.2+vec2(t,-t)); float r=length(p); float wave=sin(atan(p.y,p.x)*7.0+r*24.0-t*4.0+n*3.0); float ring=1.0-smoothstep(0.0,.04,abs(r-.30-.04*wave)); float orbit=1.0-smoothstep(0.0,.018,abs(length(p-vec2(cos(t),sin(t))*.26)-.035)); float pointer=1.0-smoothstep(.0,.6,length(p-uPointer*.5)); vec3 base=vec3(.015,.025,.028); vec3 cyan=vec3(.04,.55,.72)*ring; vec3 lime=vec3(.45,.9,.20)*orbit; vec3 glow=vec3(.02,.16,.20)*n*(1.0-r); gl_FragColor=vec4(base+cyan+lime+glow*pointer,1.0);}`;

export default function GenerativeField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: true });
    if (!canvas || !gl) return undefined;
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn("Generative field shader unavailable:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };
    const program = gl.createProgram();
    const vertexShader = compile(gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertexShader || !fragmentShader) return undefined;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Generative field program unavailable:", gl.getProgramInfoLog(program));
      return undefined;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "uTime");
    const resolution = gl.getUniformLocation(program, "uResolution");
    const pointer = gl.getUniformLocation(program, "uPointer");
    let frame = 0;
    let start = performance.now();
    let px = 0;
    let py = 0;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const move = (event) => {
      px = event.clientX / window.innerWidth - 0.5;
      py = 0.5 - event.clientY / window.innerHeight;
    };
    const render = (now) => {
      gl.uniform1f(time, (now - start) / 1000);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform2f(pointer, px, py);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = requestAnimationFrame(render);
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <canvas className="generative-field" ref={canvasRef} aria-hidden="true" />
  );
}
