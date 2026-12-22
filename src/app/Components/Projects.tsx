"use client";
import { useRef } from "react";
import ProjectCard from "./ProjectCard";
import { Variants, motion, useInView } from "framer-motion";

type Project = {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  gitUrl: string;
  prevUrl?: string;
  tags: string[];
};

const projectsData: Project[] = [
  {
    id: 1,
    title: "nucage",
    description:
      "Sandboxed in-process Nushell engine in Rust that bridges MCP servers, OpenAPI specs, and REST APIs into two LLM tools — cutting prompt tokens by ~80%.",
    gitUrl: "https://github.com/Ayan-sh03/nucage",
    tags: ["Rust", "MCP", "Nushell"],
  },
  {
    id: 2,
    title: "Ticker",
    description:
      "Concurrent-safe event seat reservation system where a seat is never sold twice: all-or-nothing 1–6 seat holds, organizer tools, and an invariant audit.",
    imageUrl: "/projects/ticker.png",
    gitUrl: "https://github.com/Ayan-sh03/ticker",
    prevUrl: "https://ticker-neon.vercel.app",
    tags: ["Go", "PostgreSQL", "React"],
  },
  {
    id: 3,
    title: "termx",
    description:
      "Terminal-native AI coding agent in Rust supporting OpenAI & Anthropic APIs, subagents, MCP tools, context compaction, permissions, and headless CI mode.",
    gitUrl: "https://github.com/Ayan-sh03/termx",
    tags: ["Rust", "MCP", "AI Agents"],
  },
  {
    id: 4,
    title: "Symphony",
    description:
      "Turns issue trackers into queues for autonomous coding agents: isolated workspace per issue, runs Codex/OpenCode, reports back, with a live web console.",
    gitUrl: "https://github.com/Ayan-sh03/symphony",
    tags: ["TypeScript", "Node.js", "AI Agents"],
  },
  {
    id: 5,
    title: "Mini LLM",
    description:
      "A 123M-parameter GPT trained from scratch: custom BPE tokenizer, token shards, WSD schedule and a single-GPU PyTorch training loop on cloud GPUs.",
    gitUrl: "https://github.com/Ayan-sh03/mini-llm",
    tags: ["Python", "PyTorch", "LLM"],
  },
  {
    id: 6,
    title: "Lanternfall",
    description:
      "Top-down action dungeon crawler for Windows & Android: seven procedural depths, lamp-oil economy, parries, kindling builds, and permadeath Descent mode.",
    imageUrl: "/projects/lanternfall.png",
    gitUrl: "https://github.com/Ayan-sh03/lanternfall",
    tags: ["Godot", "GDScript", "Game Dev"],
  },
  {
    id: 7,
    title: "Kueue",
    description:
      "Persistent message queue server: ack/nack with at-least-once delivery, visibility timeouts, dead letter queues and long polling.",
    gitUrl: "https://github.com/Ayan-sh03/kueue",
    tags: ["Go", "Pebble", "Distributed Systems"],
  },
  {
    id: 8,
    title: "Gavel",
    description:
      "Concurrent-safe auction backend with anti-sniping, row-level locking for bids, real-time SSE streams and rate limiting.",
    gitUrl: "https://github.com/Ayan-sh03/gavel",
    tags: ["Go", "PostgreSQL", "SSE"],
  },
  {
    id: 9,
    title: "Anoq",
    description:
      "No-BS anonymous feedback form builder with AI form generation, live event QR display, response analytics, and CSV export.",
    imageUrl: "/projects/anoq.png",
    gitUrl: "https://github.com/Ayan-sh03/anoq",
    prevUrl: "https://anoq.vercel.app",
    tags: ["Next.js", "Go", "PostgreSQL"],
  },
];

const cardVariants: Variants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="projects" className="mono-section">
      <h2>
        <span className="text-accent">#</span> My Projects
      </h2>

      <div className="mt-4 mb-8 text-mono-text-alt">
        <pre className="text-sm">
{`┌─────────────────────────────────────────────────────────────┐
│ ls -la ~/projects                                           │
│ ${`total ${projectsData.length} projects`.padEnd(60)}│
└─────────────────────────────────────────────────────────────┘`}
        </pre>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0">
        {projectsData.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="list-none"
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
              gitUrl={project.gitUrl}
              prevUrl={project.prevUrl}
              tags={project.tags}
              index={index}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
