import { Section, SectionHeader } from "./Section";
const capabilities = [
["Business applications","Operational and customer-facing systems."],
["Systems integration","Connect interfaces, APIs and data services around capabilities."],
["Applied intelligence","AI integration and workflow automation."],
["Digital infrastructure","Cloud, databases and deployment."],
["Engineering delivery","Architecture, implementation and testing."],
["Technical consultation","System assessment and technical direction."]
];
export function Capabilities() { return <Section id="capabilities" reveal="left"><SectionHeader eyebrow="Engineering capabilities" title={<>Engineering <span className="text-gradient-neon">capabilities.</span></>} description="Applications, integration and infrastructure."/><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{capabilities.map(([name,detail])=><article key={name} className="glass rounded-2xl p-7"><h3 className="font-display text-xl font-semibold">{name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p></article>)}</div></Section>; }
