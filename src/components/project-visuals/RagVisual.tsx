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
      {/* Pipeline breadcrumb (tech tags -> IBM Plex Mono) */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 font-mono text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-slate-300">
          <AudioLines className="h-3 w-3 text-slate-400" />
          MP3 chunks
        </span>
        <span className="text-slate-600">→</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-slate-300">
          <FileText className="h-3 w-3 text-slate-400" />
          Whisper
        </span>
        <span className="text-slate-600">→</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-slate-200">
          <Search className="h-3 w-3 text-slate-400" />
          Embeddings
        </span>
      </div>

      {/* Interactive Query Selector */}
      <div className="relative z-10 my-4 space-y-2">
        <p className="text-xs text-slate-500">
          Try a sample student query
        </p>
        <div className="flex flex-col gap-2">
          {SAMPLE_QA.map((item, idx) => (
            <button
              key={item.time}
              onClick={() => setSelected(idx)}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors ${
                selected === idx
                  ? "border-teal-300/55 bg-teal-400/10 text-teal-100"
                  : "border-white/10 bg-white/[0.02] text-teal-300/80 hover:border-teal-300/40 hover:text-teal-200"
              }`}
            >
              <span className="truncate">{item.q}</span>
              <span className="shrink-0 font-mono text-[10px] opacity-80">
                sim {item.similarity}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grounded Answer Output */}
      <div className="relative z-10 rounded-xl border border-white/12 bg-black/45 p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
            <Sparkles className="h-3 w-3 text-slate-400" />
            Grounded LLM answer
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            <Clock className="h-3 w-3" />
            {current.time}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-200">{current.answer}</p>
        <p className="mt-2 text-[11px] text-slate-500">
          Source: {current.chunk} · Pandas / Joblib vector index
        </p>
      </div>
    </div>
  );
}
