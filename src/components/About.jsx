import SectionHeading from "./SectionHeading";
import { bio, values } from "../data/portfolio";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <SectionHeading index="01" eyebrow="ABOUT ME">
        <h2 id="about-title">
          Сонирхлоосоо <span className="outline-text">бодит зүйл</span> бүтээнэ.
        </h2>
      </SectionHeading>
      <div className="about-grid">
        <div className="about-story reveal">
          <p className="lead">{bio.narrative[0]}</p>
          <p>{bio.narrative[1]}</p>
          <p>{bio.narrative[2]}</p>
          <blockquote>
            <span>“</span>Сайн код гэдэг зөвхөн ажилладаг код биш — ойлгомжтой,
            хэрэгтэй, дараагийн хувилбарт илүү сайн болох боломжтой код.
          </blockquote>
        </div>
        <div className="about-panels reveal" data-delay="100">
          {values.map((value) => (
            <article
              className={`value-card card-${value.color}`}
              key={value.number}
            >
              <span className="value-number">{value.number}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
