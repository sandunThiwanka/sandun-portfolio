import { lazy, Suspense, useEffect, useState } from "react";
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
import AdminAccess from "./components/admin/AdminAccess";

const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));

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

  const exitAdmin = () => {
    window.location.hash = "#home";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (isAdmin) {
    return (
      <AdminAccess onExit={exitAdmin}>
        {(onLogout) => (
          <Suspense fallback={<p className="p-8">Loading dashboard…</p>}>
            <AdminDashboard onExit={exitAdmin} onLogout={onLogout} />
          </Suspense>
        )}
      </AdminAccess>
    );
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
      <Footer />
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
