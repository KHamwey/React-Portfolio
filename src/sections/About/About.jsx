import { motion } from "framer-motion";
import profile from "../../assets/img/profile/profile.svg";
import {
  AI_ASSISTANT_CALL_DISPLAY,
  AI_ASSISTANT_CALL_NUMBER,
  AWS_EXAMPLES_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  RESUME_URL,
  SCHEDULE_APPOINTMENT_URL,
} from "../../constants/links";
import "./About.css";

const LINKS = [
  { href: `tel:${AI_ASSISTANT_CALL_NUMBER}`, label: `AI: ${AI_ASSISTANT_CALL_DISPLAY}` },
  { href: SCHEDULE_APPOINTMENT_URL, label: "Schedule", external: true },
  { href: RESUME_URL, label: "Resume", external: true },
  { href: AWS_EXAMPLES_URL, label: "AWS examples", external: true },
  { href: GITHUB_URL, label: "GitHub", external: true },
  { href: LINKEDIN_URL, label: "LinkedIn", external: true },
  { href: MEDIUM_URL, label: "Medium", external: true },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <motion.div
          className="about__portrait"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={profile} alt="Kyle Hamwey" width={320} height={320} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section__eyebrow">About</p>
          <h2 className="section__title">Engineer focused on AWS delivery</h2>
          <p className="about__lead">
            Strengths in Python, TypeScript, Go, JavaScript, React, HTML, and CSS —
            plus hands-on AWS work across networking, security patterns, and reliable
            deployments.
          </p>
          <p className="about__body">
            I turn messy requirements into clear, maintainable systems. Based in
            Florida, I care about practical delivery for users and teams.
          </p>
          <ul className="about__links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
