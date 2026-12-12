import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ThemeToggle from "@/components/ThemeToggle";
import RedSectionDivider from "@/components/RedSectionDivider";
import AboutPage from "./about/page";
import ExpertisePage from "./expertise/page";
import EducationPage from "./education/page";
import CertificationsPage from "./certifications/page";
import ProjectsPage from "./project/page";
import GitHubPage from "./github/page";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 dark:bg-gradient-to-br dark:from-[#030609] dark:via-[#06131f] dark:to-[#0c2638] transition-colors duration-500">
      <Header />
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <AboutPage />
      </section>
      <RedSectionDivider />
      <section id="expertise">
        <ExpertisePage />
      </section>
      <section id="education">
        <EducationPage />
      </section>
      <section id="certifications">
        <CertificationsPage />
      </section>
      <section id="project">
        <ProjectsPage />
      </section>
      <section id="github">
        <GitHubPage />
      </section>

      <ThemeToggle />
      <Footer />
    </div>
  );
}
