import L_HTML5 from "../assets/img/skills/html-5.svg";
import L_CSS3 from "../assets/img/skills/css3.svg";
import L_REACT from "../assets/img/skills/react.svg";
import L_JAVASCRIPT from "../assets/img/skills/javascript.svg";
import L_TYPESCRIPT from "../assets/img/skills/typescript.svg";
import L_PYTHON from "../assets/img/skills/python.svg";
import L_GO from "../assets/img/skills/go-6.svg";
import L_NODE from "../assets/img/skills/nodejs.svg";
import L_AWS from "../assets/img/skills/aws.svg";
import L_TERRAFORM from "../assets/img/skills/terraform.png";
import L_GIT from "../assets/img/skills/git-icon.svg";
import L_GITHUB from "../assets/img/skills/github.svg";
import L_POSTGRES from "../assets/img/skills/postgresql.svg";
import L_MYSQL from "../assets/img/skills/mssql.svg";
import L_WORDPRESS from "../assets/img/skills/wordpress-icon.svg";
import L_TAILWIND from "../assets/img/skills/tailwindcss-icon.svg";

export const skillGroups = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "TypeScript", icon: L_TYPESCRIPT },
      { name: "JavaScript", icon: L_JAVASCRIPT },
      { name: "Python", icon: L_PYTHON },
      { name: "Go", icon: L_GO },
      { name: "HTML5", icon: L_HTML5 },
      { name: "CSS3", icon: L_CSS3 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & infra",
    items: [
      { name: "AWS", icon: L_AWS },
      { name: "Terraform", icon: L_TERRAFORM },
      { name: "Node.js", icon: L_NODE },
      { name: "Git", icon: L_GIT },
      { name: "GitHub", icon: L_GITHUB },
    ],
  },
  {
    id: "product",
    title: "Product surface",
    items: [
      { name: "React", icon: L_REACT },
      { name: "Tailwind CSS", icon: L_TAILWIND },
      { name: "WordPress", icon: L_WORDPRESS },
      { name: "PostgreSQL", icon: L_POSTGRES },
      { name: "MySQL", icon: L_MYSQL },
    ],
  },
];
