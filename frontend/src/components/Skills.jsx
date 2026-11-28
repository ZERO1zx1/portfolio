import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section
      className="section skills"
      id="skills"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        index="02"
        eyebrow="TOOLBOX / SNAPSHOT"
        note="Ур чадвар бол дууссан жагсаалт биш. Энэ бол төсөл, туршилт бүрээр шинэчлэгддэг одоогийн зураглал."
      >
        <h2 id="skills-title">
          Ашигладаг зүйлс.
          <br />
          <span className="outline-text">Одоо сурч буй чиглэл.</span>
        </h2>
      </SectionHeading>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <article
            className={`skill-card ${skill.wide ? "skill-wide" : ""} reveal`}
            data-delay={(index % 3) * 60}
            style={{ "--skill-color": skill.color }}
            key={skill.name}
          >
            <div className="skill-top">
              <span className="skill-icon">{skill.icon}</span>
              <span>{skill.levelLabel}</span>
            </div>
            <h3>{skill.name}</h3>
            <p>{skill.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
