import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Hero,
  About,
  TechStack,
  Services,
  Projects,
  WhyMe,
  Contact,
  LoadingScreen,
} from "../components/Portfolio";

export const PortfolioPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {!loading && (
        <main className="min-h-screen bg-[#0b0f19] text-gray-200 selection:bg-cyan-500/30">
          <Hero />
          <About />
          <TechStack />
          <Services />
          <Projects />
          <WhyMe />
          <Contact />
        </main>
      )}
    </>
  );
};
