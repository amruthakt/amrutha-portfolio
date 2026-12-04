import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutEducationSection from './components/AboutEducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsResumeSection from './components/CertificationsResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070B16] text-slate-100 navy-purple-glow">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
