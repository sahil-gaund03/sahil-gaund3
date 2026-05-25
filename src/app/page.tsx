import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import FeaturedProjects from "@/components/FeaturedProjects";
import AllProjects from "@/components/AllProjects";
import GitHubAnalytics from "@/components/GitHubAnalytics";
import Certifications from "@/components/Certifications";
import Internships from "@/components/Internships";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <AllProjects />
      <GitHubAnalytics />
      <Certifications />
      <Internships />
      <Contact />
      <Footer />
    </>
  );
}

