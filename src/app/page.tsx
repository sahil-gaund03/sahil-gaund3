import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      {/* Placeholder sections for scroll-spy targets */}
      <section id="about" className="min-h-screen" />
      <section id="skills" className="min-h-screen" />
      <section id="projects" className="min-h-screen" />
      <section id="certifications" className="min-h-screen" />
      <section id="experience" className="min-h-screen" />
      <section id="contact" className="min-h-screen" />
    </>
  );
}
