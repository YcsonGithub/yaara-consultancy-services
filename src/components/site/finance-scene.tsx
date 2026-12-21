"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useScroll } from "framer-motion";
import { ArrowUpRight, BookOpen, Check, Pause, Play, RotateCw, ShieldCheck } from "lucide-react";

export type SceneKind = "growth" | "books" | "setup" | "people" | "calendar";
const sceneCopy: Record<SceneKind, { label: string; title: string; caption: string }> = {
  growth: { label: "THE BIG PICTURE", title: "Room to grow.", caption: "PLAN / UNDERSTAND / BUILD" },
  books: { label: "THE BALANCED BUSINESS", title: "Every detail counts.", caption: "RECORD / RECONCILE / REVIEW" },
  setup: { label: "A SOUND FOUNDATION", title: "Built to begin.", caption: "STRUCTURE / REGISTER / START" },
  people: { label: "YOUR BUSINESS PARTNER", title: "Better, together.", caption: "LISTEN / PLAN / SUPPORT" },
  calendar: { label: "ONE STEP AHEAD", title: "Make space for clarity.", caption: "ORGANISE / PREPARE / FOLLOW THROUGH" },
};

export function TiltSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 110, damping: 22 });
  const rotateY = useSpring(y, { stiffness: 110, damping: 22 });
  return <motion.div className={`tilt-surface ${className}`} style={{ rotateX, rotateY, transformPerspective: 1100 }} onPointerMove={(event) => {
    if (reduced || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(-(event.clientY - rect.top - rect.height / 2) / rect.height * 10);
    y.set((event.clientX - rect.left - rect.width / 2) / rect.width * 12);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

export function FinanceScene({ kind = "growth" }: { kind?: SceneKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "60px" });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(0);
  const copy = sceneCopy[kind];
  const heights = kind === "books" ? [62, 96, 96, 136] : kind === "setup" ? [60, 90, 120, 150] : kind === "calendar" ? [95, 95, 95, 95] : [48, 84, 122, 164];
  return <div ref={ref} className={`finance-scene scene-${kind} ${paused || reduced || !inView ? "scene-paused" : ""}`}>
    <div className="scene-meta"><span>{copy.label}</span><span>YAARA / Y</span></div>
    <TiltSurface className="scene-perspective"><div className="sculpture-shadow" /><div className="sculpture-float"><div className="sculpture-orientation" style={{ "--scene-turn": `${rotation}deg` } as CSSProperties}><div className="sculpture" aria-hidden="true">
      <div className="sculpture-platform"><span>Y A A R A</span></div>
      {heights.map((height, i) => <div key={i} className={`solid-column column-${i}`} style={{ "--column-height": `${height}px`, "--column-x": `${i * 62 - 112}px` } as CSSProperties}><span className="solid-front">{kind === "calendar" ? ["GST", "ITR", "TDS", "PF"][i] : `0${i + 1}`}</span><span className="solid-right" /><span className="solid-top">{i === 3 ? <ArrowUpRight size={24} /> : <Check size={18} />}</span></div>)}
      <div className="floating-document"><BookOpen size={20} /><span>THE BUSINESS LEDGER</span><i /><i /><i /><strong>In good order.</strong></div>
      <div className="orbit-token"><ShieldCheck size={27} /></div>
    </div></div></div></TiltSurface>
    <div className="scene-title"><p>{copy.title}</p><span>{copy.caption}</span></div>
    <div className="scene-controls"><span>Interactive 3D illustration</span><button type="button" onClick={() => setRotation((r) => r + 45)} aria-label="Rotate 3D illustration"><RotateCw size={15} /></button><button type="button" onClick={() => setPaused((p) => !p)} disabled={!!reduced} aria-label={paused ? "Play 3D animation" : "Pause 3D animation"} aria-pressed={paused}>{paused || reduced ? <Play size={15} /> : <Pause size={15} />}</button></div>
  </div>;
}

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX: scrollYProgress }} />;
}
