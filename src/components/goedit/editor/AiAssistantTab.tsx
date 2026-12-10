"use client";

import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface AiAssistantTabProps {
  onInsertText?: (text: string) => void;
}

export function AiAssistantTab({ onInsertText }: AiAssistantTabProps) {
  const [prompt, setPrompt] = useState("");
  const [task, setTask] = useState<
    "ideas" | "captions" | "verses" | "colors" | "fonts"
  >("ideas");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleAskAi(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    setResult(null);
    try {
      const res = await fetch("/api/goedit/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, prompt: prompt.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "AI service is not configured.");
      } else {
        setResult(data.output || "");
      }
    } catch {
      setErrorMsg("Failed to reach AI endpoint.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 text-xs">
      <div className="rounded-xl border border-go-border bg-go-bg p-3">
        <div className="flex items-center gap-1.5 font-bold text-go-charcoal mb-1">
          <Sparkles className="w-3.5 h-3.5 text-go-lime" />
          AI Design Assistant
        </div>
        <p className="text-[11px] text-go-muted">
          Connects to OpenAI or Gemini via <code className="font-mono">/api/goedit/ai</code>.
        </p>
      </div>

      <form onSubmit={handleAskAi} className="space-y-2.5">
        <div>
          <label className="block font-semibold mb-1">Assistance Type</label>
          <select
            value={task}
            onChange={(e) => setTask(e.target.value as typeof task)}
            className="w-full rounded-lg border border-go-border bg-white px-2.5 py-2"
          >
            <option value="ideas">Design Layout Ideas</option>
            <option value="verses">Suggest Bible Verses</option>
            <option value="captions">Social Media Captions</option>
            <option value="colors">Colour Palette Combinations</option>
            <option value="fonts">Font Pairings</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Describe Your Event</label>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Youth Revival Night with theme 'Arise & Shine'..."
            className="w-full rounded-lg border border-go-border px-2.5 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-go-charcoal py-2.5 text-xs font-bold text-white hover:bg-black disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-go-limeBright" />
              Generate Suggestions
            </>
          )}
        </button>
      </form>

      {errorMsg && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
          {errorMsg}
        </div>
      )}

      {result && (
        <div className="rounded-xl border border-go-border bg-white p-3 space-y-2">
          <pre className="whitespace-pre-wrap font-sans text-[11px] text-go-charcoal leading-relaxed">
            {result}
          </pre>
          {onInsertText && (
            <button
              type="button"
              onClick={() => onInsertText(result)}
              className="w-full rounded-lg bg-go-limeSoft py-1.5 text-[11px] font-bold text-go-charcoal hover:bg-go-limeBright"
            >
              Insert onto Canvas
            </button>
          )}
        </div>
      )}
    </div>
  );
}
