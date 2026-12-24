import About from "@/components/About";
import EducationCerts from "@/components/EducationCerts";
import Experience from "@/components/Experience";
import DotNav from "@/components/DotNav";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import FreelanceInvite from "@/components/FreelanceInvite";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <DotNav />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <FreelanceInvite />
        <EducationCerts />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
