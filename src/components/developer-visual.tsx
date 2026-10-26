import { ArrowUpRight, Check, Code2, GitBranch, Layers3, Terminal } from "lucide-react";

export function DeveloperVisual() {
  return (
    <div className="developer-visual" aria-label="Decorative code editor illustrating a developer profile" role="img">
      <div className="visual-grid" aria-hidden="true" />
      <div className="editor-window" aria-hidden="true">
        <div className="editor-titlebar">
          <div className="flex gap-1.5"><span className="window-dot bg-[#ed8282]" /><span className="window-dot bg-[#e6bd70]" /><span className="window-dot bg-[#91cda0]" /></div>
          <span className="flex items-center gap-2"><Code2 size={13} /> developer.ts</span>
          <span className="text-[#717c87]">•••</span>
        </div>
        <div className="editor-code">
          <div><span className="line-number">01</span><span className="code-comment">// Good ideas deserve great execution.</span></div>
          <div><span className="line-number">02</span></div>
          <div><span className="line-number">03</span><span className="code-purple">const</span> developer <span className="code-purple">=</span> {"{"}</div>
          <div><span className="line-number">04</span>{"  "}name: <span className="code-mint">&apos;Aaron&apos;</span>,</div>
          <div><span className="line-number">05</span>{"  "}role: <span className="code-mint">&apos;Application Developer&apos;</span>,</div>
          <div><span className="line-number">06</span>{"  "}focus: [</div>
          <div><span className="line-number">07</span>{"    "}<span className="code-mint">&apos;Thoughtful interfaces&apos;</span>,</div>
          <div><span className="line-number">08</span>{"    "}<span className="code-mint">&apos;Reliable systems&apos;</span>,</div>
          <div><span className="line-number">09</span>{"    "}<span className="code-mint">&apos;The little details&apos;</span></div>
          <div><span className="line-number">10</span>{"  "}],</div>
          <div><span className="line-number">11</span>{"  "}alwaysLearning: <span className="code-peach">true</span></div>
          <div><span className="line-number">12</span>{"};"}</div>
          <div><span className="line-number">13</span></div>
          <div><span className="line-number">14</span>developer.<span className="code-blue">build</span>(<span className="code-mint">&apos;what’s next&apos;</span>);<span className="code-cursor" /></div>
        </div>
        <div className="editor-status"><span className="flex items-center gap-1.5"><GitBranch size={12} /> main</span><span className="flex items-center gap-1.5"><Check size={12} className="text-accent" /> Ready to build</span><span>TypeScript</span></div>
      </div>
      <div className="build-note" aria-hidden="true"><span className="build-note-icon"><Layers3 size={20} /></span><div><span className="block text-xs text-muted">From the first idea</span><span className="mt-1 block text-sm font-medium">to the last detail.</span></div><ArrowUpRight size={17} className="ml-4 text-accent" /></div>
      <div className="visual-caption" aria-hidden="true"><Terminal size={13} /><span>curiosity meets execution</span><span className="caption-line" /></div>
    </div>
  );
}
