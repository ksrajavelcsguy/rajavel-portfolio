"use client";

import { useEffect, useMemo, useState } from "react";

type VoiceInfo = { name: string; lang: string; voice: SpeechSynthesisVoice };

export default function Home() {
  const [voices, setVoices] = useState<VoiceInfo[]>([]);
  const [voiceIdx, setVoiceIdx] = useState<number>(0);
  const [rate, setRate] = useState<number>(1.0);
  const [copied, setCopied] = useState<boolean>(false);

  const intro = useMemo(
    () =>
      `Hi, I’m Rajavel KS. I build production-grade analytics and AI systems—covering data engineering, machine learning, and GenAI patterns like RAG, evaluation, and monitoring. My focus is reliability: models that work beyond notebooks, in real products.`,
    []
  );

  useEffect(() => {
    const synth = window.speechSynthesis;

    const load = () => {
      const list = synth
        .getVoices()
        .map((v) => ({ name: v.name, lang: v.lang, voice: v }))
        .sort((a, b) => (a.lang || "").localeCompare(b.lang || ""));

      setVoices(list);

      // Prefer English (India) if available, else any English
      const enIn = list.findIndex((v) =>
        (v.lang || "").toLowerCase().includes("en-in")
      );
      const en = list.findIndex((v) =>
        (v.lang || "").toLowerCase().startsWith("en")
      );
      setVoiceIdx(enIn >= 0 ? enIn : en >= 0 ? en : 0);
    };

    load();
    synth.onvoiceschanged = load;

    return () => {
      synth.onvoiceschanged = null;
    };
  }, []);

  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = voices[voiceIdx]?.voice;
    if (v) u.voice = v;

    const safeRate = Number.isFinite(rate) ? rate : 1.0;
    u.rate = Math.min(1.4, Math.max(0.6, safeRate));
    u.pitch = 1.0;

    synth.speak(u);
  };

  const stop = () => window.speechSynthesis.cancel();

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">
            👋 Portfolio • Voice-enabled
          </span>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            <span className="rounded-full border border-slate-800 px-3 py-1">
              Data • ML • GenAI
            </span>
            <span className="rounded-full border border-slate-800 px-3 py-1">
              Python • Databricks • FastAPI
            </span>
          </div>
        </div>

        <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-lg backdrop-blur">
          <h1 className="text-4xl font-semibold tracking-tight">Rajavel KS</h1>
          <p className="mt-3 max-w-3xl text-slate-300 leading-relaxed">
            {intro}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select
              className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm"
              value={voiceIdx}
              onChange={(e) => setVoiceIdx(parseInt(e.target.value, 10))}
            >
              {voices.map((v, i) => (
                <option key={`${v.name}-${v.lang}-${i}`} value={i}>
                  {v.name} — {v.lang}
                </option>
              ))}
            </select>

            <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-300">
              Rate
              <input
                className="w-20 rounded-lg border border-slate-800 bg-slate-950 px-2 py-1"
                type="number"
                min={0.6}
                max={1.4}
                step={0.1}
                value={rate}
                onChange={(e) => {
                  const n = parseFloat(e.target.value);
                  setRate(Number.isFinite(n) ? n : 1.0);
                }}
              />
            </label>

            <button
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-semibold hover:-translate-y-0.5 transition"
              onClick={() => speak(intro)}
            >
              🔊 Play intro
            </button>
            <button
              className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm hover:-translate-y-0.5 transition"
              onClick={stop}
            >
              ⏹ Stop
            </button>

            <button
              className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm hover:-translate-y-0.5 transition"
              onClick={() => copy(intro)}
            >
              {copied ? "✅ Copied" : "📋 Copy bio"}
            </button>

            <a
              href="/rajavel-ks-resume.pdf"
              download="Rajavel_KS_Resume.pdf"
              aria-label="Download Rajavel KS resume (PDF)"
              className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm hover:-translate-y-0.5 transition inline-flex items-center gap-2"
            >
              ⬇️ Resume
            </a>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <Card title="What I’m good at">
            <ul className="list-disc pl-5">
              <li>
                End-to-end ML systems: data → training → deployment → monitoring
              </li>
              <li>RAG with evaluation + guardrails for reliability</li>
              <li>Lakehouse / Databricks patterns, governance, KPI ownership</li>
              <li>FastAPI services with auth + observability</li>
            </ul>
            <button
              className="mt-4 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm hover:-translate-y-0.5 transition"
              onClick={() =>
                speak(
                  "What I’m good at. End-to-end ML systems. RAG with evaluation and guardrails. Lakehouse patterns and governance. FastAPI services with authentication and observability."
                )
              }
            >
              🔊 Speak this
            </button>
          </Card>

          <Card title="Experience snapshot">
            <p className="text-slate-300 leading-relaxed">
              Senior Data Scientist since April 2025: building scalable analytics
              tooling, KPI governance, and AI enablement patterns for enterprise
              teams.
            </p>
            <button
              className="mt-4 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm hover:-translate-y-0.5 transition"
              onClick={() =>
                speak(
                  "Experience snapshot. Senior Data Scientist since April 2025. Building scalable analytics tooling, KPI governance, and AI enablement patterns for enterprise teams."
                )
              }
            >
              🔊 Speak this
            </button>
          </Card>

          <Card title="Projects (add your top 2–3)">
            <ul className="list-disc pl-5">
              <li>
                Flagship RAG: hardened against hallucinations with eval + monitoring
              </li>
              <li>ML deployment: registry, CI/CD, rollback and incident playbooks</li>
              <li>Analytics platform: curated datasets + dashboards as SSOT</li>
            </ul>
          </Card>

          <Card title="Contact">
            <p className="text-slate-300 leading-relaxed">
              Email:{" "}
              <a className="underline" href="mailto:ksrajavel.cs.guy@gmail.com">
                ksrajavel.cs.guy@gmail.com
              </a>
              <br />
              LinkedIn: <span className="text-slate-400">(add link)</span>
              <br />
              GitHub: <span className="text-slate-400">(add link)</span>
            </p>
          </Card>
        </section>

        <p className="mt-8 text-xs text-slate-400">
          Hosted on Vercel. Add a normal domain later for zero-friction access.
        </p>
      </div>
    </main>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg backdrop-blur">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 text-slate-300">{children}</div>
    </div>
  );
}
