"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from "@/components/BrandIcons";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** Counts a stat like "100K+" up from zero the first time it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const [, digits = "", suffix = value] = value.match(/^(\d+)(.*)$/) ?? [];
  const target = Number(digits);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setCurrent(target);
      return;
    }
    const controls = animate(0, target, { duration: 1.8, ease, onUpdate: (v) => setCurrent(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduceMotion, target]);

  return (
    <b ref={ref}>
      {digits ? current : ""}
      {suffix}
    </b>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div className="availability" {...rise(0)}>
            <span className="status-dot" /> {profile.availability}
          </motion.div>
          <motion.p className="hero-kicker" {...rise(0.08)}>
            {profile.name} <span>/</span> {profile.role}
          </motion.p>
          <motion.h1 {...rise(0.16)}>
            I build <span className="gradient-text">fast, intelligent</span> web products that people love to use
            <span className="accent-period">.</span>
          </motion.h1>
          <motion.p className="hero-intro" {...rise(0.28)}>
            {profile.intro}
          </motion.p>
          <motion.div className="hero-actions" {...rise(0.38)}>
            <a className="button button-primary" href="#projects">
              View my projects <ArrowRight size={17} />
            </a>
            <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
              Download resume <Download size={16} />
            </a>
          </motion.div>
          <motion.div className="social-links" {...rise(0.48)}>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <LeetCodeIcon />
            </a>
            <span className="social-caption">{profile.tagline}</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
        >
          <div className="portrait-ring" aria-hidden="true" />
          <div className="portrait-frame">
            {profile.photo ? (
              <Image src={profile.photo} alt={profile.name} fill priority sizes="360px" className="portrait-img" />
            ) : (
              <div className="portrait-placeholder">
                <span className="portrait-monogram">
                  SD<span>.</span>
                </span>
              </div>
            )}
          </div>
          <div className="floating-chip chip-top">
            <span className="chip-pulse" /> 5+ years shipping production UIs
          </div>
          <div className="floating-chip chip-bottom">
            <span className="code-bracket">&lt;/&gt;</span> React · Next.js · AI agents
          </div>
        </motion.div>
      </div>

      <motion.div className="container stats-row" {...rise(0.6)}>
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <CountUp value={stat.value} />
            <span>{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
