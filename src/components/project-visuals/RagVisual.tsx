import { useState } from "react";
import { AudioLines, Clock, FileText, Search, Sparkles } from "lucide-react";

const SAMPLE_QA = [
  {
    q: "How does backprop update layer weights?",
    time: "14:22",
    chunk: "Module 04 • Gradient Flow",
    similarity: "0.94",
    answer:
      "Backpropagation computes ∂L/∂w via the chain rule from output to input, then subtracts learning rate × gradient from each parameter.",
  },
  {
    q: "Why do we normalize features before training?",
    time: "08:45",
    chunk: "Module 02 • Preprocessing",
    similarity: "0.91",
    answer:
      "Feature scaling keeps loss contours balanced so gradient descent converges smoothly instead of oscillating across unequal axes.",
  },
  {
    q: "Difference between L1 and L2 regularization?",
    time: "26:10",
    chunk: "Module 06 • Regularization",
    similarity: "0.89",
    answer:
      "L1 adds |w| penalties encouraging sparse zeroed weights, while L2 adds w² penalties shrinking weights smoothly toward zero.",
  },
];

export function RagVisual() {
  const [selected, setSelected] = useState(0);
  const current = SAMPLE_QA[selected];

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#080d16] p-5 sm:p-6">
      {/* Glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />

      {/* Pipeline breadcrumb */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300">
          <AudioLines className="h-3 w-3 text-indigo-300" />
          MP3 Chunks
        </span>
        <span className="text-slate-600">→</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300">
          <FileText className="h-3 w-3 text-teal-300" />
          Whisper
        </span>
        <span className="text-slate-600">→</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/35 bg-indigo-400/10 px-2.5 py-1 text-indigo-200">
          <Search className="h-3 w-3" />
          Embeddings
        </span>
      </div>

      {/* Interactive Query Selector */}
      <div className="relative z-10 my-4 space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
          Try a sample student query
        </p>
        <div className="flex flex-col gap-2">
          {SAMPLE_QA.map((item, idx) => (
            <button
              key={item.time}
              onClick={() => setSelected(idx)}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs transition-all ${
                selected === idx
                  ? "border-indigo-400/60 bg-indigo-400/12 text-slate-100"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
            >
              <span className="truncate">{item.q}</span>
              <span className="shrink-0 font-mono text-[10px] text-indigo-300">
                sim {item.similarity}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grounded Answer Output */}
      <div className="relative z-10 rounded-xl border border-teal-300/25 bg-black/45 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-teal-300">
            <Sparkles className="h-3 w-3" />
            Grounded LLM Answer
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/35 bg-indigo-400/15 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
            <Clock className="h-3 w-3" />
            {current.time}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-200">{current.answer}</p>
        <p className="mt-2 font-mono text-[10px] text-slate-500">
          Source: {current.chunk} • Pandas / Joblib Vector Index
        </p>
      </div>
    </div>
  );
}
