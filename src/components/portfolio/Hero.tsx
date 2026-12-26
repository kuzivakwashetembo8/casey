import { useState } from "react";
import { X } from "lucide-react";

export function Hero() {
  const [showInfo, setShowInfo] = useState(false);
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-[oklch(0.55_0.27_305/0.25)] blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-[oklch(0.65_0.22_220/0.2)] blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-mono">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-[oklch(0.75_0.2_150)]" />
            <span className="text-muted-foreground">Software engineering · Corporate solutions</span>
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Engineering digital
            <br />
            <span className="text-gradient-neon">solutions for</span>
            <br />
            real-world business.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground sm:text-lg">
            Casey. Software engineer for corporate environments.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-xl bg-gradient-neon px-6 py-3.5 text-sm font-semibold text-background shadow-neon transition hover:-translate-y-0.5">
              Discuss an engagement →
            </a>
            <a href="#projects" className="glass rounded-xl px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-[oklch(0.3_0.1_285/0.4)]">
              Selected work
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[{ k: "Full-stack", v: "Applications" }, { k: "AI", v: "Integration" }, { k: "Cloud", v: "Infrastructure" }].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-bold text-gradient-neon sm:text-3xl">{s.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden glass-strong rounded-3xl p-1 shadow-neon">
            <button type="button" aria-label={flipped ? "Show original certificate" : "Show Office Administration certificate"} aria-pressed={flipped} onClick={() => setFlipped(v => !v)} className="relative block h-full w-full rounded-[1.4rem] focus-visible:outline focus-visible:outline-2" style={{ perspective: "1200px" }}>
              <span className="relative block h-full w-full transition-transform duration-700 motion-reduce:transition-none" style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                <img src="/Certificate.jpg" alt="K.C.T. certification" aria-hidden={flipped} draggable={false} className="absolute inset-0 h-full w-full rounded-[1.4rem] object-contain select-none" style={{ backfaceVisibility: "hidden" }} />
                <img src="/office-administration.png" alt="Office Administration certificate representation" aria-hidden={!flipped} draggable={false} className="absolute inset-0 h-full w-full rounded-[1.4rem] object-contain select-none" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }} />
              </span>
            </button>
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>Tap certificate to flip</span><button type="button" onClick={() => setShowInfo(true)} className="underline">Information</button></div>
        </div>
      </div>
      {showInfo && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-background/80 p-4 backdrop-blur-xl" onClick={() => setShowInfo(false)}>
          <div className="relative w-full max-w-sm rounded-3xl glass-strong p-7 shadow-neon" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setShowInfo(false)} aria-label="Close" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full glass"><X className="h-4 w-4" /></button>
            <h2 className="font-display text-2xl font-semibold">Casey · Software engineer</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Known as Kuzi in the developer community.</p>
          </div>
        </div>
      )}
    </section>
  );
}
