import { Section, SectionHeader } from "./Section";
type Domain = { name: string; desc: string; glow: "cyan" | "violet" | "magenta"; logo: string };

const domains: Domain[] = [
  { logo: "/brands/windows11.svg", name: "Windows CMD", desc: "System administration.", glow: "cyan" },
  { logo: "/brands/vscode.svg", name: "Visual Studio Code", desc: "Development environment.", glow: "violet" },
  { logo: "/brands/html5.svg", name: "HTML", desc: "Semantic markup.", glow: "magenta" },
  { logo: "/brands/css3.svg", name: "CSS", desc: "Responsive interfaces.", glow: "cyan" },
  { logo: "/brands/javascript.svg", name: "JavaScript", desc: "Application logic.", glow: "magenta" },
  { logo: "/brands/linux.svg", name: "Linux", desc: "Server environments.", glow: "violet" },
  { logo: "/brands/supabase.svg", name: "Supabase", desc: "Database, authentication and storage.", glow: "cyan" },
  { logo: "/brands/vercel.svg", name: "Vercel", desc: "Cloud deployment.", glow: "violet" },
  { logo: "/brands/lovable.svg", name: "Lovable", desc: "Application development.", glow: "magenta" },
];

const glowClass: Record<string, string> = {
  cyan: "from-[oklch(0.78_0.18_220/0.4)] to-transparent text-[oklch(0.78_0.18_220)]",
  violet: "from-[oklch(0.66_0.27_305/0.4)] to-transparent text-[oklch(0.66_0.27_305)]",
  magenta: "from-[oklch(0.70_0.32_340/0.4)] to-transparent text-[oklch(0.70_0.32_340)]",
};

export function Expertise() {
  return (
    <Section id="expertise" reveal="up">
      <SectionHeader eyebrow="Technical expertise" title={<>Engineering across <span className="text-gradient-neon">the full stack.</span></>} description="Development and infrastructure." />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {domains.map(({ logo, name, desc, glow }, i) => (
          <div key={name} className="card-elevated group relative overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1 hover:border-[oklch(0.66_0.27_305/0.5)]">
            <div className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${glowClass[glow]} opacity-0 blur-2xl transition group-hover:opacity-100`} />
            <div className={`relative mb-5 inline-grid h-14 w-14 place-items-center rounded-xl glass-strong ${glowClass[glow]}`}><img src={logo} alt={`${name} logo`} className="h-9 w-9 object-contain" loading="lazy" decoding="async" /></div>
            <h3 className="font-display text-lg font-semibold">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">0{i + 1} / {domains.length}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
