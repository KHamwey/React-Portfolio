import { motion } from "framer-motion";
import { skillGroups } from "../../data/skills";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="section__eyebrow">Stack</p>
        <h2 className="section__title">Tools that ship systems</h2>
        <p className="section__lede">
          Languages, cloud primitives, and product surfaces I use to design, automate,
          and operate reliable services.
        </p>

        <div className="skills__groups">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
              className="skills__group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h3 className="skills__heading">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item.name} className="skills__item">
                    <img src={item.icon} alt="" width={22} height={22} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
