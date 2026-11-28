import SectionHeading from "./SectionHeading";
import { journey } from "../data/portfolio";

export default function Journey() {
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <SectionHeading index="04" eyebrow="LEARNING LOG">
        <h2 id="journey-title">Өнөөдрийг хүртэлх замнал.</h2>
      </SectionHeading>
      <div className="timeline reveal">
        {journey.map((item) => (
          <article key={item.number}>
            <span className="timeline-marker">{item.number}</span>
            <p className="timeline-date">{item.date}</p>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
