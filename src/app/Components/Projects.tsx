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
    title: "Symphony",
    description:
      "Turns issue trackers into queues for autonomous coding agents: isolated workspace per issue, runs Codex/OpenCode, reports back, with a live web console.",
    gitUrl: "https://github.com/Ayan-sh03/symphony",
    tags: ["TypeScript", "Node.js", "AI Agents"],
  },
  {
    id: 2,
    title: "Mini LLM",
    description:
      "A 123M-parameter GPT trained from scratch: custom BPE tokenizer, token shards, WSD schedule and a single-GPU PyTorch training loop on cloud GPUs.",
    gitUrl: "https://github.com/Ayan-sh03/mini-llm",
    tags: ["Python", "PyTorch", "LLM"],
  },
  {
    id: 3,
    title: "Chess Review",
    description:
      "100% client-side chess game review. Two-pass Stockfish 16 NNUE analysis in a Web Worker, move classification and accuracy reports.",
    gitUrl: "https://github.com/Ayan-sh03/chess-review",
    tags: ["TypeScript", "WASM", "Stockfish"],
  },
  {
    id: 4,
    title: "termx",
    description:
      "Terminal-native AI coding agent with file, shell and search tools, streaming responses and an approval flow for destructive actions.",
    gitUrl: "https://github.com/Ayan-sh03/termx",
    tags: ["Rust", "Tokio", "LLM"],
  },
  {
    id: 5,
    title: "Kueue",
    description:
      "Persistent message queue server: ack/nack with at-least-once delivery, visibility timeouts, dead letter queues and long polling.",
    gitUrl: "https://github.com/Ayan-sh03/kueue",
    tags: ["Go", "Pebble", "Distributed Systems"],
  },
  {
    id: 6,
    title: "Gavel",
    description:
      "Concurrent-safe auction backend with anti-sniping, row-level locking for bids, real-time SSE streams and rate limiting.",
    gitUrl: "https://github.com/Ayan-sh03/gavel",
    tags: ["Go", "PostgreSQL", "SSE"],
  },
  {
    id: 7,
    title: "AgentPay",
    description:
      "Payment gateway for AI agents with JWT auth, OPA policy enforcement, spending limits and audit logging.",
    gitUrl: "https://github.com/Ayan-sh03/agentpay",
    tags: ["Java", "Spring WebFlux", "OPA"],
  },
  {
    id: 8,
    title: "slop-scan-go",
    description:
      "Deterministic CLI that finds AI-associated slop patterns in Go repositories.",
    gitUrl: "https://github.com/Ayan-sh03/slop-scan-go",
    tags: ["Go", "CLI", "Static Analysis"],
  },
  {
    id: 10,
    title: "Anoq",
    description: "No-BS feedback form creator with AI form generation.",
    imageUrl: "/projects/anoq.png",
    gitUrl: "https://github.com/Ayan-sh03/anoq",
    prevUrl: "https://anoq.vercel.app",
    tags: ["Next.js", "TypeScript", "AI"],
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
