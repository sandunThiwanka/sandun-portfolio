import { useEffect, useState } from "react";
import { previewMotion, usePortfolioReducedMotion } from "./usePortfolioReducedMotion";
import { MotionConfig } from "framer-motion";
import { ContentProvider } from "./context/ContentContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminDashboard from "./components/admin/AdminDashboard";

function PortfolioView() {
  const reduced = usePortfolioReducedMotion();
  const [isAdmin, setIsAdmin] = useState(
    () => window.location.hash === "#admin"
  );

  useEffect(() => {
    const syncHash = () => {
      const adminActive = window.location.hash === "#admin";
      setIsAdmin(adminActive);
      if (adminActive) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };

    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const openAdmin = () => {
    window.location.hash = "#admin";
  };

  const exitAdmin = () => {
    window.location.hash = "#home";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (isAdmin) {
    return <AdminDashboard onExit={exitAdmin} />;
  }

  return (
    <div data-motion={reduced ? "reduced" : "full"} className="portfolio-shell min-h-screen bg-bg text-text">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer onOpenAdmin={openAdmin} />
    </div>
  );
}

/**
 * Root single-page portfolio wrapped in ContentProvider and MotionConfig.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion={previewMotion ? "never" : "user"}>
      <ContentProvider>
        <PortfolioView />
      </ContentProvider>
    </MotionConfig>
  );
}
