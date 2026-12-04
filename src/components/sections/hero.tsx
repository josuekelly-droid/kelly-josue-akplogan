
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { QuietGeometry } from "../background/quiet-geometry";

export function Hero() {
  const t = useTranslations("Hero");
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const roles = [
    t("roles.fullStack"),
    t("roles.product"),
    t("roles.platform"),
  ];

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % 3);
    }, 3000);

    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section className="hero" id="top">
      <QuietGeometry />

      <div className="hero-layout">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" />
            {t("availability")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Kelly Josue
            <br />
            <span>AKPLOGAN.</span>
          </motion.h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                className="hero-role-text"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -24 }
                }
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            className="hero-location"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Remote · Benin · GMT+1
          </motion.p>

          <motion.a
            href="#about"
            className="hero-link"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t("discover")}
            <ArrowDown size={16} />
          </motion.a>
        </div>

        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="hero-portrait-frame">
            <Image
              src="/images/kelly-josue-akplogan.jpeg"
              alt={t("portraitAlt")}
              fill
              priority
              sizes="(max-width: 768px) 80vw, 420px"
              className="hero-portrait-image"
            />
          </div>

          <span className="hero-portrait-caption">
            KELLY JOSUE AKPLOGAN
          </span>
        </motion.div>
      </div>

      <div className="hero-index">
        <span>PORTFOLIO</span>
        <span>2026 — 2027</span>
      </div>
    </section>
  );
}
