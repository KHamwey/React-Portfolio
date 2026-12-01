import { useEffect, useId, useState } from "react";
import logo from "../../assets/icons/logo.png";
import {
  AI_ASSISTANT_CALL_DISPLAY,
  AI_ASSISTANT_CALL_NUMBER,
  SCHEDULE_APPOINTMENT_URL,
} from "../../constants/links";
import "./NavBar.css";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Systems" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div
        className={`nav__backdrop ${open ? "is-open" : ""}`}
        aria-hidden="true"
        onClick={close}
      />

      <nav
        id={navId}
        className={`nav__links nav__links--mobile ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <a className="nav__call" href={`tel:${AI_ASSISTANT_CALL_NUMBER}`}>
          Call {AI_ASSISTANT_CALL_DISPLAY}
        </a>
        <a
          className="btn btn--primary nav__book"
          href={SCHEDULE_APPOINTMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a call
        </a>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
      </nav>

      <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
        <div className="nav__inner container">
          <a className="nav__brand" href="#home" onClick={close}>
            <img src={logo} alt="" className="nav__logo" width={36} height={36} />
            <span>Kyle Hamwey</span>
          </a>

          <button
            type="button"
            className={`nav__menu-btn ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls={navId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className="nav__links nav__links--desktop" aria-label="Primary">
            <a className="nav__call" href={`tel:${AI_ASSISTANT_CALL_NUMBER}`}>
              Call {AI_ASSISTANT_CALL_DISPLAY}
            </a>
            <a
              className="btn btn--primary nav__book"
              href={SCHEDULE_APPOINTMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
