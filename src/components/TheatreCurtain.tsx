"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function TheatreCurtain({ children }: { children: React.ReactNode }) {
  const [isInitialLoad, setIsInitialLoad] = useState(false);
  const [showCurtain, setShowCurtain] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Temporarily disabled sessionStorage check so the animation shows on every refresh during development
    // const hasVisited = sessionStorage.getItem("cascaid_visited");
    // if (!hasVisited) {
    //   sessionStorage.setItem("cascaid_visited", "true");
      setIsInitialLoad(true);
      setShowCurtain(true);
      
      const timer = setTimeout(() => {
        setShowCurtain(false);
      }, 2500);
      return () => clearTimeout(timer);
    // }
  }, []);

  const letters = "CASCAID".split("");

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <AnimatePresence>
        {isMounted && showCurtain && isInitialLoad && (
          <motion.div
            key="curtain-overlay"
            className="fixed inset-0 z-50 flex pointer-events-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 1, duration: 0.1 } }}
          >
            {/* Left Curtain */}
            <motion.div
              className="w-1/2 h-full bg-gradient-to-r from-[#050000] to-[#200000] relative overflow-hidden"
              initial={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-overlay"></div>
            </motion.div>

            {/* Right Curtain */}
            <motion.div
              className="w-1/2 h-full bg-gradient-to-l from-[#050000] to-[#200000] relative overflow-hidden"
              initial={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-overlay"></div>
            </motion.div>

            {/* Content Container (Centered) */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Logo className="scale-150" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="w-full h-full min-h-screen relative"
        initial={isMounted && isInitialLoad ? { scale: 1.05, filter: "brightness(2) blur(4px)" } : { opacity: 0, y: 20 }}
        animate={
          isMounted 
            ? isInitialLoad
              ? showCurtain
                ? { scale: 1.05, filter: "brightness(2) blur(4px)", opacity: 1, y: 0 }
                : { scale: 1, filter: "brightness(1) blur(0px)", opacity: 1, y: 0 }
              : { opacity: 1, y: 0, scale: 1, filter: "brightness(1) blur(0px)" }
            : { opacity: 0, y: 20 }
        }
        transition={
          isInitialLoad
            ? { duration: 1.5, ease: "easeOut", delay: 0.2 }
            : { duration: 0.3, ease: "easeOut" }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
