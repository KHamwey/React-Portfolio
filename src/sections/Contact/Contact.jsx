import {
  AI_ASSISTANT_CALL_DISPLAY,
  AI_ASSISTANT_CALL_NUMBER,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  SCHEDULE_APPOINTMENT_URL,
} from "../../constants/links";
import "./Contact.css";

const ACTIONS = [
  { href: `mailto:${EMAIL}`, label: "Email", detail: EMAIL },
  { href: LINKEDIN_URL, label: "LinkedIn", detail: "Connect", external: true },
  { href: GITHUB_URL, label: "GitHub", detail: "KHamwey", external: true },
  { href: MEDIUM_URL, label: "Medium", detail: "Writing", external: true },
  {
    href: `tel:${AI_ASSISTANT_CALL_NUMBER}`,
    label: "AI assistant",
    detail: AI_ASSISTANT_CALL_DISPLAY,
  },
  {
    href: SCHEDULE_APPOINTMENT_URL,
    label: "Schedule",
    detail: "Book a call",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="section__eyebrow">Contact</p>
        <h2 className="section__title">Start a conversation</h2>
        <p className="section__lede">
          Reach me directly, talk to the Lex-powered assistant, or book time on the
          calendar.
        </p>

        <div className="contact__grid">
          {ACTIONS.map((action) => (
            <a
              key={action.label}
              className="contact__item"
              href={action.href}
              {...(action.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className="contact__label">{action.label}</span>
              <span className="contact__detail">{action.detail}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
