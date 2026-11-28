import SectionHeading from "./SectionHeading";
import { achievements } from "../data/portfolio";

export default function Achievements() {
  return (
    <section
      className="section achievements"
      id="achievements"
      aria-labelledby="achievements-title"
    >
      <SectionHeading
        index="04"
        eyebrow="HACKATHONS / CERTIFICATES"
        note="Оролцсон арга хэмжээ, challenge-үүдээс үлдсэн бодит мөрүүд."
      >
        <h2 id="achievements-title">
          Build хийж,
          <br />
          <span className="gradient-text">хуваалцаж, сурна.</span>
        </h2>
      </SectionHeading>
      <div className="achievement-grid">
        {achievements.map((achievement, index) => (
          <article
            className="achievement-card reveal"
            data-delay={index * 70}
            key={achievement.id}
          >
            <div className="achievement-image-wrap">
              <img
                src={achievement.image}
                alt={`${achievement.title} certificate`}
                className="achievement-image"
              />
              <span className="achievement-index">0{index + 1}</span>
            </div>
            <div className="achievement-info">
              <div className="project-kicker">
                <span>{achievement.type}</span>
                <span>{achievement.date}</span>
              </div>
              <h3>{achievement.title}</h3>
              <p>{achievement.copy}</p>
              <strong className="achievement-award">{achievement.award}</strong>
              <div className="achievement-links">
                {achievement.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-button"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
