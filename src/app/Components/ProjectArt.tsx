import type { CSSProperties, ReactNode } from "react";

// Small, theme-aware illustrations for projects that don't have a screenshot.
// Each one hints at what the project actually does.

const tint = (pct: number, color = "var(--text-color)"): CSSProperties => ({
  background: `color-mix(in srgb, ${color} ${pct}%, transparent)`,
});

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="h-full p-3 text-[11px] leading-[1.45] text-mono-text-alt overflow-hidden">
    {children}
  </div>
);

const Prompt = ({ children }: { children: ReactNode }) => (
  <div className="truncate">
    <span className="text-accent">$</span> {children}
  </div>
);

const Symphony = () => {
  const cols: { name: string; color: string; items: string[] }[] = [
    { name: "TODO", color: "text-mono-text-alt", items: ["#52 docs", "#53 lint"] },
    { name: "AGENT", color: "text-accent-yellow", items: ["#49 auth", "#51 cache"] },
    { name: "DONE", color: "text-accent", items: ["#47 ci", "#48 api"] },
  ];
  return (
    <Frame>
      <div className="flex items-center justify-between mb-2">
        <span className="text-mono-text">symphony console</span>
        <span className="text-accent">● 2 agents live</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {cols.map((c) => (
          <div key={c.name}>
            <div className={`${c.color} mb-1`}>{c.name}</div>
            {c.items.map((it) => (
              <div
                key={it}
                className="border border-mono-text-alt px-1 mb-1 truncate text-mono-text"
                style={c.name === "AGENT" ? tint(12, "var(--accent-yellow)") : undefined}
              >
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-1 truncate">
        <span className="text-accent-cyan">codex</span> #49 → PR #54 <span className="text-accent">✓</span>
      </div>
      <div className="truncate">
        <span className="text-accent-purple">opencode</span> #51 → running…
      </div>
    </Frame>
  );
};

const MiniLLM = () => {
  const pts = [
    [0, 8], [8, 40], [16, 62], [26, 76], [38, 86], [52, 93], [68, 98], [84, 101], [100, 103],
  ];
  const path = pts.map(([x, y]) => `${x * 2.2 + 26},${y * 0.9 + 8}`).join(" ");
  return (
    <Frame>
      <div className="flex justify-between">
        <span className="text-mono-text">train/loss</span>
        <span>123M · 16L · d768</span>
      </div>
      <svg viewBox="0 0 250 112" className="w-full h-[96px]" aria-hidden>
        <line x1="26" y1="6" x2="26" y2="102" stroke="var(--text-color-alt)" strokeWidth="1" />
        <line x1="26" y1="102" x2="248" y2="102" stroke="var(--text-color-alt)" strokeWidth="1" />
        {[30, 54, 78].map((y) => (
          <line key={y} x1="26" y1={y} x2="248" y2={y} stroke="var(--text-color-alt)" strokeOpacity="0.25" strokeDasharray="2 4" />
        ))}
        <text x="2" y="14" fill="var(--text-color-alt)" fontSize="9">10.4</text>
        <text x="2" y="100" fill="var(--text-color-alt)" fontSize="9">3.1</text>
        <polyline points={path} fill="none" stroke="var(--accent-color)" strokeWidth="2" />
        <circle cx={100 * 2.2 + 26} cy={103 * 0.9 + 8} r="3" fill="var(--accent-color)" />
      </svg>
      <div className="truncate">
        step <span className="text-mono-text">24k</span> · lr <span className="text-mono-text">WSD</span> ·{" "}
        <span className="text-accent">bf16 ✓</span>
      </div>
    </Frame>
  );
};

const ChessReview = () => {
  // Rank 8 → 1, "." = empty
  const board = [
    "r...k..r",
    "pp..bppp",
    "..n.pn..",
    "...p....",
    "...P.B..",
    "..N.PN..",
    "PP...PPP",
    "R..QKB.R",
  ];
  const glyph: Record<string, string> = {
    k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
    K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  };
  const best = new Set(["2,5", "1,5"]); // f6 → f7 style highlight
  return (
    <Frame>
      <div className="flex gap-3 h-full">
        <div className="flex gap-1 shrink-0">
          <div className="w-1.5 h-[128px] relative border border-mono-text-alt">
            <div className="absolute bottom-0 left-0 right-0 h-[64%] bg-mono-text" />
          </div>
          <div className="grid grid-cols-8 w-[128px] h-[128px] border border-mono-text-alt">
            {board.flatMap((row, r) =>
              row.split("").map((ch, c) => {
                const key = `${r},${c}`;
                const dark = (r + c) % 2 === 1;
                const style = best.has(key)
                  ? tint(45, "var(--accent-color)")
                  : dark
                    ? tint(22)
                    : tint(6);
                return (
                  <div key={key} className="flex items-center justify-center text-[12px] leading-none text-mono-text" style={style}>
                    {glyph[ch] ?? ""}
                  </div>
                );
              }),
            )}
          </div>
        </div>
        <div className="flex flex-col justify-center gap-1 min-w-0 whitespace-nowrap">
          <div className="text-mono-text">eval +1.2</div>
          <div><span className="text-accent">★</span> best 14</div>
          <div><span className="text-accent-yellow">?!</span> inacc. 3</div>
          <div><span className="text-accent-alt">??</span> blunder 1</div>
          <div className="text-mono-text">acc 87.4%</div>
        </div>
      </div>
    </Frame>
  );
};

const Termx = () => (
  <Frame>
    <div className="text-mono-text truncate">
      <span className="text-accent-purple">❯</span> add retries to the http client
    </div>
    <div className="truncate"><span className="text-accent-cyan">●</span> read_file src/client.rs</div>
    <div className="truncate"><span className="text-accent-cyan">●</span> search &quot;reqwest::Client&quot; (4 hits)</div>
    <div className="truncate">
      <span className="text-accent-cyan">●</span> edit_file src/client.rs{" "}
      <span className="text-accent">+18</span> <span className="text-accent-alt">−3</span>
    </div>
    <div className="truncate text-accent-yellow">? run_shell `cargo test` [y/N] y</div>
    <div className="truncate"><span className="text-accent">✓</span> 42 passed; 0 failed</div>
    <div className="truncate text-mono-text">Done. Added exponential backoff.</div>
  </Frame>
);

const Kueue = () => {
  const queues = [
    { name: "orders", ready: 6, inflight: 2 },
    { name: "emails", ready: 3, inflight: 1 },
    { name: "orders.dlq", ready: 1, inflight: 0, dlq: true },
  ];
  return (
    <Frame>
      <Prompt>curl :8080/stats</Prompt>
      <div className="mt-1 space-y-1">
        {queues.map((q) => (
          <div key={q.name} className="flex items-center gap-2">
            <span className={`w-[72px] truncate ${q.dlq ? "text-accent-alt" : "text-mono-text"}`}>{q.name}</span>
            <div className="flex gap-[2px]">
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[9px] h-[10px] border border-mono-text-alt"
                  style={
                    i < q.inflight
                      ? tint(70, "var(--accent-yellow)")
                      : i < q.inflight + q.ready
                        ? tint(70, q.dlq ? "var(--accent-color-alt)" : "var(--accent-color)")
                        : undefined
                  }
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3">
        <span><span className="text-accent">■</span> ready</span>
        <span><span className="text-accent-yellow">■</span> in-flight</span>
      </div>
      <div className="truncate">ack ✓ · nack → retry 2/5</div>
    </Frame>
  );
};

const Gavel = () => (
  <Frame>
    <div className="flex justify-between">
      <span className="text-mono-text truncate">LOT #2041 · Leica M6</span>
      <span className="text-accent-alt shrink-0">● LIVE</span>
    </div>
    <div className="text-mono-text text-[18px] leading-tight my-1">$1,420</div>
    <div className="truncate"><span className="text-accent">▲</span> $1,420 bidder_77 <span className="opacity-60">· 0.4s</span></div>
    <div className="truncate"><span className="text-accent">▲</span> $1,395 bidder_12 <span className="opacity-60">· 2.1s</span></div>
    <div className="truncate"><span className="text-accent">▲</span> $1,350 bidder_77 <span className="opacity-60">· 6.8s</span></div>
    <div className="truncate text-accent-yellow">⏱ 00:28 · anti-snipe +30s</div>
  </Frame>
);

const AgentPay = () => {
  const steps = [
    { label: "agent", color: "var(--accent-cyan)" },
    { label: "JWT", color: "var(--accent-purple)" },
    { label: "OPA", color: "var(--accent-yellow)" },
    { label: "pay", color: "var(--accent-color)" },
  ];
  return (
    <Frame>
      <div className="flex items-center gap-1 mb-2">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center gap-1">
            <span className="border border-mono-text-alt px-1.5 text-mono-text" style={tint(14, s.color)}>
              {s.label}
            </span>
            {i < steps.length - 1 && <span>→</span>}
          </div>
        ))}
      </div>
      <div className="truncate">POST /v1/purchases</div>
      <div className="truncate">{"{ sku: \"credits\", amt: 12 }"}</div>
      <div className="truncate"><span className="text-accent">allow</span> spend 12.00 ≤ daily 50.00</div>
      <div className="truncate"><span className="text-accent-alt">deny</span> category &quot;physical&quot;</div>
      <div className="truncate text-mono-text">audit tx_9f2c… 201 Created</div>
    </Frame>
  );
};

const SlopScan = () => (
  <Frame>
    <Prompt>slop-scan ./...</Prompt>
    <div className="truncate"><span className="text-accent-yellow">warn</span> user.go:42 restated comment</div>
    <div className="truncate"><span className="text-accent-yellow">warn</span> sync.go:18 needless wrapper</div>
    <div className="truncate"><span className="text-accent-alt">high</span> repo.go:97 swallowed error</div>
    <div className="truncate"><span className="text-accent-yellow">warn</span> main.go:7 leftover TODO</div>
    <div className="mt-1 flex items-center gap-2">
      <span className="text-mono-text">score</span>
      <div className="flex-1 h-[8px] border border-mono-text-alt">
        <div className="h-full w-[23%]" style={tint(80, "var(--accent-yellow)")} />
      </div>
      <span className="text-mono-text">23</span>
    </div>
    <div className="truncate">4 findings · 128 files</div>
  </Frame>
);

const ART: Record<string, () => ReactNode> = {
  symphony: Symphony,
  "mini-llm": MiniLLM,
  "chess-review": ChessReview,
  termx: Termx,
  kueue: Kueue,
  gavel: Gavel,
  agentpay: AgentPay,
  "slop-scan-go": SlopScan,
};

export const hasProjectArt = (slug: string) => slug in ART;

const ProjectArt = ({ slug }: { slug: string }) => {
  const Art = ART[slug];
  return Art ? <Art /> : null;
};

export default ProjectArt;
