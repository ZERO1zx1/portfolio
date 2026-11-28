import SectionHeading from "./SectionHeading";
import { bio, projects, skills, profile } from "../data/portfolio";

const coreSkills = skills.map((skill) => skill.name);

export default function Resume() {
  const printResume = () => window.print();

  return (
    <section
      className="section resume"
      id="resume"
      aria-labelledby="resume-title"
    >
      <SectionHeading index="05" eyebrow="CURRICULUM VITAE">
        <h2 id="resume-title">
          Нэг хуудас. <span className="outline-text">Тодорхой чиглэл.</span>
        </h2>
      </SectionHeading>

      <div className="resume-shell reveal">
        <div className="resume-toolbar" aria-label="CV үйлдлүүд">
          <div>
            <span className="resume-file-dot" aria-hidden="true" />
            <p>
              <strong>Uuganbayar_CV</strong>
              <small>Ready to print · A4</small>
            </p>
          </div>
          <div className="resume-toolbar-actions">
            <a
              className="button button-primary"
              href="/pdf/Uuganbayar-CV.pdf"
              download
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <button
              className="button button-secondary"
              type="button"
              onClick={printResume}
            >
              Print <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <article
          className="resume-paper"
          aria-label="Лхагвадоржийн Ууганбаярын CV"
        >
          <header className="resume-header">
            <div>
              <p className="resume-overline">
                STUDENT DEVELOPER · CREATIVE BUILDER
              </p>
              <h3>
                Лхагвадоржийн
                <br />
                Ууганбаяр
              </h3>
            </div>
            <div className="resume-status">
              <span>Based in</span>
              <strong>{profile.location}</strong>
              <span>Contact</span>
              <strong>+976 {profile.phone}</strong>
              <span>Email</span>
              <strong>{profile.email}</strong>
              <span>GitHub</span>
              <strong>{profile.githubHandle}</strong>
              <span>Current focus</span>
              <strong>Python · Discord Bots · Frontend</strong>
            </div>
          </header>

          <div className="resume-body">
            <div className="resume-main">
              <section aria-labelledby="cv-profile">
                <p className="resume-label" id="cv-profile">
                  PROFILE
                </p>
                <p>{bio.concise}</p>
              </section>

              <section aria-labelledby="cv-projects">
                <p className="resume-label" id="cv-projects">
                  SELECTED PROJECTS
                </p>
                <div className="resume-projects">
                  {projects.map((project) => (
                    <article key={project.id}>
                      <div>
                        <h4>{project.title}</h4>
                        <span>{project.focus}</span>
                      </div>
                      <p>{project.copy}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className="resume-side">
              <section aria-labelledby="cv-education">
                <p className="resume-label" id="cv-education">
                  EDUCATION
                </p>
                <h4>Self-directed developer</h4>
                <p>
                  {profile.experience}. Төсөл дээрээ туршиж, source code-оороо
                  ахицаа баримтжуулдаг.
                </p>
              </section>

              <section aria-labelledby="cv-training">
                <p className="resume-label" id="cv-training">
                  TRAINING
                </p>
                <h4>Current interests</h4>
                <p>
                  Software, web systems, new technologies and AI agent
                  workflows.
                </p>
              </section>

              <section aria-labelledby="cv-skills">
                <p className="resume-label" id="cv-skills">
                  SKILLS
                </p>
                <ul className="resume-skill-list">
                  {coreSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="cv-direction">
                <p className="resume-label" id="cv-direction">
                  NEXT DIRECTION
                </p>
                <p>
                  React · Python · JavaScript · Rust · Supabase · AI Agent Tools
                </p>
              </section>
            </aside>
          </div>

          <footer className="resume-footer">
            <span>Code. Music. Learn. Repeat.</span>
            <span>Portfolio · 2026</span>
          </footer>
        </article>
      </div>
    </section>
  );
}
