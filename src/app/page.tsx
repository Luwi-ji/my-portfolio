import Hero from "@/components/Hero";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Skills from "@/components/Skills";
import Writeups from "@/components/Writeups";
import Community from "@/components/Community";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Certifications />
      <Skills />
      <Writeups />
      <Community />
      <Resume />
      <Contact />
    </>
  );
}
