import { motion } from "framer-motion";
import heroVisual from "../../assets/img/projects/callcenter.png";
import {
  AI_ASSISTANT_CALL_DISPLAY,
  AI_ASSISTANT_CALL_NUMBER,
  SCHEDULE_APPOINTMENT_URL,
} from "../../constants/links";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <motion.img
          src={heroVisual}
          alt=""
          className="hero__img"
          initial={{ scale: 1.08, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__content container">
        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <p className="hero__brand">Kyle Hamwey</p>
          <h1 className="hero__headline">Systems that answer the call.</h1>
          <p className="hero__support">
            AWS Connect, Lex, Terraform, and frontends built for reliable delivery —
            from contact flows to the UI that ships them.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={`tel:${AI_ASSISTANT_CALL_NUMBER}`}>
              Call AI assistant {AI_ASSISTANT_CALL_DISPLAY}
            </a>
            <a
              className="btn btn--ghost"
              href={SCHEDULE_APPOINTMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
            <a className="btn btn--quiet" href="#projects">
              View systems
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        className="hero__scroll"
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
