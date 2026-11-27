import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../../data/projects";
import "./Projects.css";

function ProjectRow({ project, index, openId, setOpenId }) {
  const open = openId === project.id;
  const uid = useId();
  const panelId = `${uid}-panel`;
  const btnId = `${uid}-btn`;

  return (
    <motion.article
      className={`project ${project.featured ? "project--featured" : ""}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: index * 0.05,
      }}
    >
      <div className="project__media">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>

      <div className="project__body">
        <div className="project__meta">
          <time>{project.date}</time>
          {project.featured ? <span className="project__badge">Featured system</span> : null}
        </div>
        <h3 className="project__title">{project.title}</h3>
        <p className="project__summary">{project.summary}</p>

        <ul className="project__tech" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project__actions">
          <button
            id={btnId}
            type="button"
            className="btn btn--ghost"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpenId(open ? null : project.id)}
          >
            {open ? "Hide details" : "Details"}
          </button>
          {project.links.map((link) => (
            <a
              key={link.href}
              className="btn btn--quiet"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="project__panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="project__panel-inner">
                <p className="project__panel-label">Capabilities</p>
                <ul>
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="section__eyebrow">Systems</p>
        <h2 className="section__title">Selected work</h2>
        <p className="section__lede">
          Contact centers, Amplify sites, and product surfaces — with infrastructure
          and UX treated as one system.
        </p>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              openId={openId}
              setOpenId={setOpenId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
