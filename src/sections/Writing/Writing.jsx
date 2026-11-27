import { motion } from "framer-motion";
import { MEDIUM_URL } from "../../constants/links";
import "./Writing.css";

const POSTS = [
  {
    title: "Hosting a React App via AWS Amplify",
    date: "January 4, 2025",
    href: "https://medium.com/@hamweykyle/launching-a-portfolio-site-using-aws-amplify-f4059f8ac7db",
  },
];

export default function Writing() {
  return (
    <section id="writing" className="section writing">
      <div className="container">
        <p className="section__eyebrow">Writing</p>
        <h2 className="section__title">Notes from the console</h2>
        <p className="section__lede">
          Deploy paths, Amplify, and practical AWS notes on Medium.
        </p>

        <ul className="writing__list">
          {POSTS.map((post, index) => (
            <motion.li
              key={post.href}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <a href={post.href} target="_blank" rel="noopener noreferrer">
                <span className="writing__title">{post.title}</span>
                <span className="writing__date">{post.date}</span>
              </a>
            </motion.li>
          ))}
        </ul>

        <a
          className="btn btn--ghost writing__more"
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          All on Medium
        </a>
      </div>
    </section>
  );
}
