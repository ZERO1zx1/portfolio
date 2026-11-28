import { useEffect, useState } from "react";
import { bio, profile } from "../data/portfolio";

const intro = bio.concise;

const email = profile.email;
const phone = profile.phone;

export default function Contact() {
  const [toast, setToast] = useState("");
  const [messagePreview, setMessagePreview] = useState("");
  const [gmailUrl, setGmailUrl] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const copyIntro = async () => {
    try {
      await navigator.clipboard.writeText(intro);
      setToast("Intro copied ✓");
    } catch {
      setToast("Хуулах боломжгүй байна");
    }
  };

  const prepareMessage = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name")?.toString().trim();
    const replyTo = form.get("replyTo")?.toString().trim();
    const message = form.get("message")?.toString().trim();
    const prepared = [
      "Сайн байна уу, Ууганбаяр аа!",
      "",
      message,
      "",
      `— ${name}`,
      `Холбоо барих: ${replyTo}`,
    ].join("\n");

    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      email,
    )}&su=${encodeURIComponent(
      "Portfolio холбоо барих хүсэлт",
    )}&body=${encodeURIComponent(prepared)}`;
    setMessagePreview(prepared);
    setGmailUrl(composeUrl);
    window.open(composeUrl, "_blank", "noopener,noreferrer");
    try {
      await navigator.clipboard.writeText(prepared);
      setToast("Gmail draft нээгдлээ ✓");
    } catch {
      setToast("Мессеж бэлэн боллоо — доороос хуулна уу");
    }
  };

  return (
    <>
      <section
        className="section contact"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-card reveal">
          <div className="contact-orbit" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="section-index">06 / LET’S CONNECT</p>
          <h2 id="contact-title">
            Хамтдаа дараагийн
            <br />
            <span className="gradient-text">сайхан зүйлийг бүтээе.</span>
          </h2>
          <div className="contact-layout">
            <div className="contact-copy">
              <p>
                Шинэ санаа, хамтран суралцах боломж, сонирхолтой төсөл байвал
                танилцахад үргэлж нээлттэй.
              </p>
              <dl className="contact-details">
                <div>
                  <dt>EMAIL</dt>
                  <dd>
                    <a href={`mailto:${email}`}>{email}</a>
                  </dd>
                </div>
                <div>
                  <dt>PHONE</dt>
                  <dd>
                    <a href={`tel:+976${phone}`}>+976 {phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>LOCATION</dt>
                  <dd>Mongolia</dd>
                </div>
                <div>
                  <dt>AVAILABILITY</dt>
                  <dd>
                    <i aria-hidden="true" /> Open to learning &amp;
                    collaboration
                  </dd>
                </div>
                <div>
                  <dt>BEST FOR</dt>
                  <dd>React · Python · Rust · Supabase</dd>
                </div>
              </dl>
              <div className="contact-actions">
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={copyIntro}
                >
                  Танилцуулгаа хуулах <span aria-hidden="true">⌘</span>
                </button>
                <a className="button button-secondary" href="#resume">
                  CV үзэх <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={prepareMessage}>
              <div className="form-heading">
                <span>MESSAGE BUILDER</span>
                <small>Opens a Gmail draft; you send it manually</small>
              </div>
              <label>
                <span>Your name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Нэрээ бичнэ үү"
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                <span>Your contact</span>
                <input
                  name="replyTo"
                  type="text"
                  placeholder="Email, Discord эсвэл GitHub"
                  required
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Юуны талаар холбогдож байгаагаа бичнэ үү…"
                  required
                />
              </label>
              <button className="button button-primary" type="submit">
                Open Gmail draft <span aria-hidden="true">↗</span>
              </button>
              {gmailUrl && (
                <a
                  className="button button-secondary gmail-button"
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Reopen Gmail draft <span aria-hidden="true">↗</span>
                </a>
              )}
              {messagePreview && (
                <textarea
                  className="message-preview"
                  value={messagePreview}
                  readOnly
                  aria-label="Бэлдсэн мессеж"
                  onFocus={(event) => event.currentTarget.select()}
                />
              )}
            </form>
          </div>
        </div>
      </section>
      <div
        className={`toast ${toast ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </>
  );
}
