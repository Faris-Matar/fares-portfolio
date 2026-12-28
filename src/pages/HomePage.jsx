import { Helmet } from "react-helmet-async";
import Hero from "@/sections/Hero";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Fares Matar | Software Engineer, AI Agents</title>
        <meta
          name="description"
          content="Portfolio of Fares Matar, software engineer specialised in AI agents. First Class EEE graduate building agents and production-ready software for real businesses."
        />
      </Helmet>
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
