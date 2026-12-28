'use client';
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import SkillSection from "./components/SkillSection";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";
import Loader from "./components/Loader";
import { useScroll, AnimatePresence, MotionConfig } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { projects } from '../data';
import Card from '../app/components/Card';
import ScrollToTopButton from './components/ScrollToTopButton';
import Cursor from "./components/Cursor";
import { FairyLights, WoodenShelfDivider } from "./components/CozyDecor";

export default function Home({ pageProps }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  }) || { scrollYProgress: 0 };

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLoaded(true);
      return;
    }

    let locomotiveInstance = null;
    let cancelled = false;

    (async () => {
      try {
        const LocomotiveScroll = (await import('locomotive-scroll')).default;
        if (cancelled) return;
        locomotiveInstance = new LocomotiveScroll();
      } catch (error) {
        if (!cancelled) {
          console.error('Failed to initialize locomotive-scroll:', error);
        }
      }
    })();

    const timer = setTimeout(() => {
      setLoaded(true);
      document.body.style.cursor = 'default';
    }, 1800);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (locomotiveInstance && typeof locomotiveInstance.destroy === 'function') {
        locomotiveInstance.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (loaded && location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, [loaded]);

  return (
    <main
      ref={container}
      data-scroll-container
      className="relative flex flex-col min-h-screen bg-gradient-to-br from-[#1a110b] via-[#281810] to-[#3d2316] overflow-x-clip">
      <AnimatePresence>
        {!loaded && <Loader key="loader2" />}
      </AnimatePresence>
      {loaded && (
        <MotionConfig reducedMotion="user">
          <Navbar />
          <FairyLights />
          <div className="container px-4 sm:px-8 md:px-12 lg:px-16 mx-auto mt-2 max-w-7xl">
            <HeroSection />
            <WoodenShelfDivider />
            <AboutSection />
            <WoodenShelfDivider />
            <SkillSection />
            <WoodenShelfDivider />
            <ProjectsSection />
            <div className="pt-4 pb-8 sm:pb-12" id="certificate">
              {projects.map((project, i) => {
                const targetScale = 1 - ((projects.length - i) * 0.05);
                return (
                  <Card
                    key={`p_${i}`}
                    i={i}
                    {...project}
                    progress={scrollYProgress}
                    range={[i * 0.2, 1]}
                    targetScale={targetScale}
                  />
                );
              })}
            </div>
            <WoodenShelfDivider />
            <EmailSection />
          </div>
          <ScrollToTopButton />
          <Cursor />
        </MotionConfig>
      )}
    </main>
  );
}