import { Section, SectionHeader } from "./Section";
const capabilities = [
["Business applications","Full-stack applications supporting operational workflows and customer-facing services."],
["Systems integration","Connect interfaces, APIs and data services around business requirements."],
["Applied intelligence","Integrate AI and automation into practical workflows with appropriate human oversight."],
["Digital infrastructure","Deployment, database integration and maintainable application architecture."],
["Engineering delivery","Requirements analysis, implementation and verification aligned with the engagement."],
["Technical consultation","Evaluate existing systems and define practical next steps."]
];
export function Capabilities() { return <Section id="capabilities" reveal="left"><SectionHeader eyebrow="Engineering capabilities" title={<>Technology aligned with <span className="text-gradient-neon">business requirements.</span></>} description="Scope-led digital engineering for corporate environments."/><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{capabilities.map(([name,detail])=><article key={name} className="glass rounded-2xl p-7"><h3 className="font-display text-xl font-semibold">{name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p></article>)}</div></Section>; }
