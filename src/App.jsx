import { lazy, Suspense } from "react";
import NavBar from "./components/NavBar/NavBar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Writing from "./sections/Writing/Writing";
import Contact from "./sections/Contact/Contact";
import Footer from "./sections/Footer/Footer";

const LexChat = lazy(() => import("./components/LexChat/LexChat"));

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <LexChat />
      </Suspense>
    </>
  );
}
