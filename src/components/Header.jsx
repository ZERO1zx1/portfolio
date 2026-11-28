import { useEffect, useRef, useState } from "react";
import { navItems } from "../data/portfolio";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mobile drawer: Escape closes it, focus enters the menu, and Tab stays in
  // the visible drawer rather than moving into content behind the overlay.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const links = Array.from(
        menuRef.current?.querySelectorAll("a[href]") || [],
      );
      const focusable = [toggleRef.current, ...links].filter(Boolean);
      const currentIndex = focusable.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      const isAtStart = currentIndex === 0;
      const isAtEnd = currentIndex === focusable.length - 1;
      if (event.shiftKey && isAtStart) {
        event.preventDefault();
        focusable[focusable.length - 1]?.focus();
      } else if (!event.shiftKey && isAtEnd) {
        event.preventDefault();
        focusable[0]?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector("a")?.focus();
    }, 0);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`} id="top">
      <nav className="nav-shell" aria-label="Үндсэн цэс">
        <a
          className="brand"
          href="#home"
          aria-label="Uuganbayar нүүр хуудас"
          onClick={close}
        >
          <span className="brand-mark">U</span>
          <span className="brand-text">
            UUGANBAYAR<span className="accent">.DEV</span>
          </span>
        </a>
        <button
          className="menu-button"
          type="button"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Цэс хаах" : "Цэс нээх"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <div
          className={`nav-menu ${open ? "open" : ""}`}
          id="site-menu"
          ref={menuRef}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
              onClick={close}
            >
              <span>{item.index}</span> {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={close}>
            Холбогдох <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
