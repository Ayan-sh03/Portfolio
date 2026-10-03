"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";

const latestProjects = ["symphony", "mini-llm", "chess-review", "termx", "kueue"];

const nowItems = [
  { verb: "building", what: "agent infra", color: "text-accent" },
  { verb: "training", what: "a 123M GPT", color: "text-accent-cyan" },
  { verb: "hacking", what: "Go & Rust CLIs", color: "text-accent-purple" },
];

const stats = [
  { value: "3+", label: "years building" },
  { value: "20+", label: "projects shipped" },
  { value: "500+", label: "problems solved" },
  { value: "4", label: "core languages" },
];

// Reveal terminal lines one after another
const line = (i: number) => ({
  initial: { opacity: 0, x: -6 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: 0.4 + i * 0.25, duration: 0.3 },
});

const HeroSection = () => {
  return (
    <section className="py-8 mono-section">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="col-span-1 md:col-span-7 min-w-0"
        >
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="text-mono-text-alt">{"// "}welcome to my portfolio</span>
            <span className="border border-accent text-accent px-2 text-xs uppercase tracking-wide">
              ● open to work
            </span>
          </div>

          <h1 className="text-mono-text mt-0 mb-2 text-3xl md:text-4xl leading-tight">
            <span className="text-accent">$</span> Hello, I&apos;m{" "}
            <span className="text-accent">Ayan</span>
          </h1>
          <p className="text-mono-text-alt text-sm mb-6 uppercase tracking-widest">
            Software Engineer · AI Agents · Systems
          </p>

          <div className="border-2 border-mono-text mb-6 bg-mono-bg-alt">
            <div className="flex items-center gap-2 px-4 py-2 border-b-2 border-mono-text text-mono-text-alt text-sm">
              <span className="text-accent-alt">●</span>
              <span className="text-accent-yellow">●</span>
              <span className="text-accent">●</span>
              <span className="ml-2">ayan@dev: ~</span>
            </div>
            <div className="p-4 text-sm space-y-1">
              <motion.div {...line(0)}>
                <span className="text-accent">→</span>{" "}
                <span className="text-accent-cyan">whoami</span>
              </motion.div>
              <motion.div {...line(1)} className="text-mono-text">
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    2000,
                    "AI Agent Builder",
                    2000,
                    "Systems Tinkerer (Go · Rust)",
                    2000,
                    "Competitive Programmer",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-mono-text"
                />
                <span className="animate-pulse text-accent">█</span>
              </motion.div>

              <motion.div {...line(2)} className="pt-2">
                <span className="text-accent">→</span>{" "}
                <span className="text-accent-cyan">cat</span> focus.txt
              </motion.div>
              <motion.div {...line(3)} className="text-mono-text-alt">
                AI agents · distributed systems · LLMs from scratch
              </motion.div>

              <motion.div {...line(4)} className="pt-2">
                <span className="text-accent">→</span>{" "}
                <span className="text-accent-cyan">ls</span> ~/projects --latest
              </motion.div>
              <motion.div {...line(5)} className="flex flex-wrap gap-x-4 gap-y-1">
                {latestProjects.map((p) => (
                  <Link
                    key={p}
                    href="/#projects"
                    className="text-accent-yellow hover:text-accent hover:bg-transparent no-underline"
                  >
                    {p}/
                  </Link>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-mono-text-alt mb-6 max-w-lg"
          >
            I build AI agents, backend systems and the occasional LLM from
            scratch, mostly in Go, Rust, TypeScript and Python. I like tools
            that are fast, predictable and pleasant to use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/#contact"
              className="inline-block px-6 py-2 border-2 border-accent text-accent hover:bg-accent hover:text-mono-bg uppercase tracking-wide text-sm transition-colors no-underline"
            >
              [Hire Me]
            </Link>
            <Link
              href={"/Ayan_s_Resume.pdf"}
              className="inline-block px-6 py-2 border-2 border-mono-text text-mono-text hover:bg-mono-text hover:text-mono-bg uppercase tracking-wide text-sm transition-colors no-underline"
            >
              [Download CV]
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-6 flex gap-4"
          >
            <a
              href="https://github.com/Ayan-sh03"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mono-text-alt hover:text-accent transition-colors no-underline"
              title="GitHub"
            >
              [GitHub]
            </a>
            <a
              href="https://www.linkedin.com/in/ayan-sh003/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mono-text-alt hover:text-accent transition-colors no-underline"
              title="LinkedIn"
            >
              [LinkedIn]
            </a>
            <Link
              href="/blog"
              className="text-mono-text-alt hover:text-accent transition-colors no-underline"
              title="Blog"
            >
              [Blog]
            </Link>
          </motion.div>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="col-span-1 md:col-span-5 flex justify-center items-start"
        >
          <div className="border-2 border-mono-text p-4 bg-mono-bg-alt w-full max-w-[320px]">
            <div className="text-center mb-4 text-mono-text-alt text-sm">
              {"/* profile.png */"}
            </div>
            <div className="relative aspect-square overflow-hidden border-2 border-mono-text">
              <Image
                src="/hero.png"
                alt="Ayan profile image"
                fill
                priority
                sizes="320px"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="mt-4 border-2 border-mono-text text-sm">
              <div className="px-3 py-1 border-b-2 border-mono-text text-mono-text-alt text-xs">
                $ cat now.txt
              </div>
              <ul className="list-none m-0 p-3 space-y-1">
                {nowItems.map((n) => (
                  <li key={n.verb} className="m-0 p-0 flex gap-2">
                    <span className={`${n.color} w-[9ch] shrink-0`}>{n.verb}</span>
                    <span className="text-mono-text">{n.what}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t-2 border-mono-text pt-4">
              <table className="w-full text-sm mb-0">
                <tbody>
                  <tr>
                    <td className="text-mono-text-alt py-1 border-0">Name:</td>
                    <td className="text-mono-text py-1 border-0">Ayan Sheikh</td>
                  </tr>
                  <tr>
                    <td className="text-mono-text-alt py-1 border-0">Stack:</td>
                    <td className="text-mono-text py-1 border-0">Go · Rust · TS · Py</td>
                  </tr>
                  <tr>
                    <td className="text-mono-text-alt py-1 border-0">Status:</td>
                    <td className="text-accent py-1 border-0">● Available</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-10 grid grid-cols-2 md:grid-cols-4 border-2 border-mono-text bg-mono-bg-alt"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`p-4 border-mono-text ${i % 2 === 0 ? "border-r-2" : ""} ${
              i < 2 ? "border-b-2 md:border-b-0" : ""
            } ${i === 1 ? "md:border-r-2" : ""} ${i === 3 ? "border-r-0" : ""}`}
          >
            <div className="text-accent text-2xl font-bold">{s.value}</div>
            <div className="text-mono-text-alt text-xs uppercase tracking-wide">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroSection;
