"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle, PhoneCall, PlayCircle, Radio, Bot, Rocket,
  Code, Server, Briefcase,
} from "lucide-react";

// Flagship course: "Voice AI Engineering — From SIP Telephony to Production Voice Agents".
// Videos and posters live in /public/trainings/voice-ai/ (rendered from the course marketing kit).
// Change the offer here: price, regular price, and where the enroll button goes.
const OFFER = {
  price: "$249",
  regular: "$399",
  enrollHref: "/contact?course=voice-ai-engineering",
};
const V = "/trainings/voice-ai";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

const stats = [
  { n: "18", label: "modules" },
  { n: "115", label: "video lessons" },
  { n: "~20 h", label: "of video" },
  { n: "17", label: "hands-on labs" },
  { n: "1", label: "capstone you deploy" },
];

const parts = [
  {
    part: "Part 1",
    title: "Telephony Foundations",
    icon: PhoneCall,
    color: "text-green-400",
    border: "border-green-400/30",
    modules: [
      "Welcome & Lab Setup",
      "How Phone Calls Work",
      "Digital Audio for Telephony",
      "SIP Fundamentals",
      "SIP Advanced: SDP, RTP, NAT & Security",
      "SIP Trunking & Carriers",
      "Asterisk, FreeSWITCH & Kamailio",
      "Programmable Voice / CPaaS",
    ],
  },
  {
    part: "Part 2",
    title: "Building Voice Agents",
    icon: Bot,
    color: "text-purple-400",
    border: "border-purple-400/30",
    modules: [
      "Real-Time Audio Streaming to AI",
      "Speech-to-Text",
      "LLMs for Voice Conversations",
      "Text-to-Speech",
      "Voice Agent Architecture",
      "Capstone: Production AI Receptionist",
    ],
  },
  {
    part: "Part 3",
    title: "Production & Business",
    icon: Rocket,
    color: "text-primary",
    border: "border-primary/30",
    modules: [
      "Advanced Telephony for Agents",
      "Testing, Evals & Observability",
      "Production: Scale, Security, Compliance, Cost",
      "The Business of Voice AI",
    ],
  },
];

const build = [
  "Answers a real phone number over a SIP trunk",
  "Replies in under a second, with streaming STT → LLM → TTS",
  "Lets callers interrupt (barge-in) and handles turn-taking",
  "Checks availability and books appointments with tool calls",
  "Warm-transfers to a human with context in SIP headers",
  "Ships with evals, call recordings, dashboards and a cost model",
];

const personas = [
  { icon: Code, color: "text-purple-400", title: "Backend & AI engineers", body: "You can build agents. Learn the phone network underneath them, so they survive real calls." },
  { icon: Server, color: "text-green-400", title: "VoIP & telecom engineers", body: "You know SIP cold. Own the AI layer: streaming STT, LLMs, TTS and turn-taking." },
  { icon: Briefcase, color: "text-primary", title: "Technical founders", body: "Build or buy? What does a minute really cost? What does the law require? Decide with confidence." },
];

const shorts = [
  { file: "01-demo-breaks-on-phone-line", title: "Your demo breaks on a real phone line", sub: "Five production failures. None of them are AI problems." },
  { file: "02-the-latency-budget", title: "The latency budget", sub: "Where the time goes before a voice bot can reply." },
  { file: "03-one-way-audio", title: "One-way audio, explained", sub: "One SIP ladder shows exactly why it happens." },
  { file: "04-anatomy-of-an-ai-phone-call", title: "Anatomy of an AI phone call", sub: "Eight systems between the caller and the AI." },
  { file: "05-who-this-course-is-for", title: "Who this course is for", sub: "Three personas, one outcome." },
];

export default function VoiceAiCourse() {
  return (
    <>
      {/* ── Flagship course ──────────────────────────────────────────────── */}
      <section id="voice-ai-course" className="w-full scroll-mt-24 relative overflow-hidden py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[520px] h-[520px] bg-purple-500/8 blur-[140px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-primary/6 blur-[140px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <span className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-primary text-black text-xs font-bold tracking-widest uppercase mb-6">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-black/60 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-black" />
                </span>
                <span><span className="hidden sm:inline">Flagship course · </span>Enrollment now open</span>
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-5">
                Voice AI Engineering
                <span className="block text-2xl md:text-3xl font-bold mt-3 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-primary to-purple-400">
                  From SIP Telephony to Production Voice Agents
                </span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-4 max-w-2xl">
                Go from &ldquo;what actually happens when a phone rings?&rdquo; to shipping an AI voice agent that answers
                real phone calls over SIP, books appointments, transfers to humans, and scales — and understand every layer in between.
              </p>
              <p className="text-gray-400 mb-8 max-w-2xl">
                Telecom courses stop at Asterisk. AI courses start at &ldquo;call this API&rdquo;.{" "}
                <span className="text-white font-semibold">This course covers both.</span>
              </p>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-8 max-w-2xl">
                {stats.map((s) => (
                  <div key={s.label} className="bg-dark-nav/70 border border-white/8 rounded-xl px-3 py-3">
                    <div className="text-2xl font-extrabold text-primary leading-none">{s.n}</div>
                    <div className="text-xs text-gray-400 mt-1.5 leading-snug">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-5 bg-dark-nav/70 border border-primary/30 rounded-2xl p-5 max-w-2xl">
                <div className="flex-1">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Founding price</div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-extrabold">{OFFER.price}</span>
                    <span className="text-lg text-gray-500 line-through decoration-red-400/80">{OFFER.regular}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">All 18 modules, labs, capstone, certificate and lifetime updates</div>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  <Link
                    href={OFFER.enrollHref}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-black px-6 py-3 rounded-full font-bold hover:bg-primary/90 transition transform hover:scale-105 shadow-[0_0_20px_rgba(220,231,53,0.25)]"
                  >
                    Join the founding cohort <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href="#voice-ai-curriculum" className="text-sm text-gray-400 hover:text-white transition text-center">
                    See the 18 modules ↓
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.55, delay: 0.15 }} className="mx-auto w-full max-w-[340px]">
              <div className="rounded-[2rem] border border-white/12 bg-black p-2 shadow-[0_0_60px_rgba(183,140,255,0.18)]">
                <video
                  className="w-full aspect-[9/16] rounded-[1.6rem] bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster={`${V}/07-launch-ad-9x16-cover.png`}
                  aria-label="Launch video: an AI receptionist answers a phone call, then the course is introduced"
                >
                  <source src={`${V}/07-launch-ad-9x16.mp4`} type="video/mp4" />
                  <track kind="captions" srcLang="en" label="English" src={`${V}/07-launch-ad.en.vtt`} />
                </video>
              </div>
              <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center gap-1.5">
                <PlayCircle className="w-3.5 h-3.5" /> Launch video · 56 s · sound on
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── What you build + who it's for ────────────────────────────────── */}
      <section className="w-full bg-dark-nav/40 border-y border-white/6 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div {...fadeUp} className="bg-dark-bg border border-purple-400/30 rounded-3xl p-8">
            <span className="text-xs font-bold text-purple-400 tracking-widest uppercase">The capstone</span>
            <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-2">You build &ldquo;Ava&rdquo;, an AI receptionist</h3>
            <p className="text-gray-400 text-sm mb-6">
              One running project from the first lab to the last: a receptionist for a dental clinic. Every lab adds a layer,
              from a softphone call to Asterisk, a SIP trunk, live audio streaming, STT, LLM, TTS, tools, transfer, evals and deployment.
            </p>
            <ul className="space-y-3">
              {build.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-400" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.55, delay: 0.1 }} className="flex flex-col gap-4">
            <span className="text-xs font-bold text-primary tracking-widest uppercase">Who it&apos;s for</span>
            {personas.map((p) => (
              <div key={p.title} className="bg-dark-bg border border-white/8 rounded-2xl p-6 flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <p.icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <div>
                  <div className={`font-bold mb-1 ${p.color}`}>{p.title}</div>
                  <p className="text-sm text-gray-400 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-500">
              Prerequisites: comfortable with Python, a terminal, Docker basics and HTTP/JSON. No telephony or audio knowledge needed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Curriculum ───────────────────────────────────────────────────── */}
      <section id="voice-ai-curriculum" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-24">
        <motion.div {...fadeUp} className="text-center mb-12">
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Curriculum</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            18 Modules in <span className="text-primary">Three Parts</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Every module: videos, a lab that produces something that runs, a quiz and resources.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {parts.map((p, pi) => {
            const offset = parts.slice(0, pi).reduce((n, x) => n + x.modules.length, 0);
            return (
              <motion.div key={p.part} {...fadeUp} transition={{ duration: 0.55, delay: pi * 0.08 }}
                className={`bg-dark-bg border rounded-2xl p-7 ${p.border}`}>
                <div className="flex items-center gap-3 mb-5">
                  <p.icon className={`w-6 h-6 ${p.color}`} />
                  <div>
                    <div className={`text-xs font-bold uppercase tracking-widest ${p.color}`}>{p.part}</div>
                    <div className="text-lg font-bold">{p.title}</div>
                  </div>
                </div>
                <ol className="space-y-2.5">
                  {p.modules.map((m, mi) => (
                    <li key={m} className="flex items-start gap-3 text-sm text-gray-300">
                      <span className={`font-mono text-xs mt-0.5 ${p.color}`}>M{String(offset + mi).padStart(2, "0")}</span>
                      {m}
                    </li>
                  ))}
                </ol>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Videos ───────────────────────────────────────────────────────── */}
      <section className="w-full bg-dark-nav/40 border-y border-white/6 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <span className="text-xs font-bold text-primary tracking-widest uppercase">Watch</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
              Why Voice AI Needs <span className="text-primary">Telephony Skills</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Voice agents rarely fail at the AI. They fail at the phone line. These short videos show where, and why.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="bg-dark-bg border border-white/8 rounded-3xl overflow-hidden mb-8">
            <video
              className="w-full aspect-video bg-black"
              controls
              playsInline
              preload="none"
              poster={`${V}/06-course-trailer-16x9-cover.png`}
              aria-label="Course trailer"
            >
              <source src={`${V}/06-course-trailer-16x9.mp4`} type="video/mp4" />
            </video>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold">Course trailer</div>
                <div className="text-sm text-gray-400">The problem, the stack, Ava and the curriculum, in under a minute.</div>
              </div>
              <Link href={OFFER.enrollHref} className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:opacity-80 transition">
                Enroll now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {shorts.map((s, i) => (
              <motion.div key={s.file} {...fadeUp} transition={{ duration: 0.55, delay: i * 0.06 }}
                className="bg-dark-bg border border-white/8 rounded-2xl overflow-hidden flex flex-col">
                <video
                  className="w-full aspect-[9/16] bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster={`${V}/${s.file}-cover.png`}
                  aria-label={s.title}
                >
                  <source src={`${V}/${s.file}.mp4`} type="video/mp4" />
                </video>
                <div className="p-4">
                  <div className="font-bold text-sm mb-1">{s.title}</div>
                  <div className="text-xs text-gray-500 leading-relaxed">{s.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6 flex items-center justify-center gap-1.5">
            <Radio className="w-3.5 h-3.5" /> Every word is on screen, so they work with the sound off.
          </p>
        </div>
      </section>
    </>
  );
}
