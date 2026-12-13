import Welcome from "../components/Welcome";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <>
      <Welcome />
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
