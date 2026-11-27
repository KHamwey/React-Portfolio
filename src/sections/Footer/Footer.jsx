import { CONNECT_REPO_URL } from "../../constants/links";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          Made by Kyle Hamwey &copy; {new Date().getFullYear()}
        </p>
        <a href={CONNECT_REPO_URL} target="_blank" rel="noreferrer">
          Call and chat powered by Amazon Connect, Lex V2, and Terraform
        </a>
      </div>
    </footer>
  );
}
