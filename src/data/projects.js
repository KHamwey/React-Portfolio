import Portfolio from "../assets/img/projects/portfolio.png";
import WordPressSite from "../assets/img/projects/Wordpress-site.png";
import LandingPage from "../assets/img/projects/Landing-Page.png";
import ConnectCallCenter from "../assets/img/projects/callcenter.png";

export const projects = [
  {
    id: "callcenter",
    date: "2026",
    title: "AWS Connect Call Center",
    summary:
      "Terraform-built Amazon Connect contact center with Lex V2 chat, Cognito identity, and phone outreach wired into this portfolio.",
    image: ConnectCallCenter,
    imageAlt: "AWS Connect call center architecture and console",
    featured: true,
    links: [
      {
        label: "Source",
        href: "https://github.com/KHamwey/terraform-aws-connect-callcenter",
      },
    ],
    features: [
      "Inbound voice via Amazon Connect",
      "Chat powered by Amazon Lex V2",
      "Cognito identity for the web widget",
      "Infrastructure as code with Terraform",
    ],
    tech: ["Terraform", "Amazon Connect", "Lex V2", "Cognito"],
  },
  {
    id: "portfolio",
    date: "2025",
    title: "Portfolio Website",
    summary:
      "Personal site showcasing engineering work, hosted on AWS Amplify with React and integrated Connect/Lex CTAs.",
    image: Portfolio,
    imageAlt: "Portfolio website screenshot",
    links: [
      { label: "Live", href: "https://www.kylehamwey.com/" },
      {
        label: "Source",
        href: "https://github.com/KHamwey/React-Portfolio",
      },
    ],
    features: [
      "Responsive React experience",
      "Amplify continuous deploy",
      "Live call and chat integrations",
    ],
    tech: ["React", "JavaScript", "CSS", "AWS Amplify"],
  },
  {
    id: "wordpress",
    date: "2025",
    title: "WordPress Site",
    summary:
      "Commerce-oriented WordPress build for refurbished hardware, with inventory tooling via an eBay plugin.",
    image: WordPressSite,
    imageAlt: "WordPress site screenshot",
    links: [{ label: "Live", href: "https://ktrlcomputers.com/" }],
    features: [
      "Responsive storefront",
      "Auth-friendly WordPress setup",
      "eBay inventory plugin",
    ],
    tech: ["WordPress", "HTML5", "CSS3"],
  },
  {
    id: "landing",
    date: "2025",
    title: "Landing Page",
    summary:
      "Lightweight HTML/CSS landing page for portfolio and service offerings, hosted on GitHub Pages.",
    image: LandingPage,
    imageAlt: "Landing page screenshot",
    links: [
      { label: "Live", href: "https://khamwey.github.io/" },
      {
        label: "Source",
        href: "https://github.com/KHamwey/KHamwey.github.io",
      },
    ],
    features: [
      "Vanilla HTML5 and CSS",
      "Professional bio and project highlights",
      "Fully responsive layout",
    ],
    tech: ["HTML5", "CSS3"],
  },
];
