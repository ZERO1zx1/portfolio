import { projects, skills } from "../data/portfolio";

const overview = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Сонгосон төсөл",
    accent: "lime",
  },
  {
    value: String(skills.length).padStart(2, "0"),
    label: "Технологи",
    accent: "cyan",
  },
  { value: "∞", label: "Сурах зүйлс", accent: "purple" },
];

export default function OverviewBand() {
  return (
    <section className="overview-wrap reveal" aria-label="Portfolio snapshot">
      <div className="overview-intro">
        <span className="overview-prompt" aria-hidden="true">
          &gt;_
        </span>
        <div>
          <p>CURRENT SNAPSHOT</p>
          <strong>Жижиг алхам. Бодит бүтээл. Тасралтгүй өсөлт.</strong>
        </div>
      </div>
      <dl className="overview-stats">
        {overview.map((item) => (
          <div
            className={`overview-stat accent-${item.accent}`}
            key={item.label}
          >
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
