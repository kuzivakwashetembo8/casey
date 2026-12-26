import { useState } from "react";
import { Section } from "./Section";
import { Mail, Linkedin, Phone, Send, Loader2 } from "lucide-react";
import { sendContactEmail } from "@/lib/contact.functions";
import { toast } from "sonner";

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      await sendContactEmail({ data: { name: String(fd.get("name") ?? ""), email: String(fd.get("email") ?? ""), subject: String(fd.get("subject") ?? ""), message: `Organisation: ${String(fd.get("organisation") ?? "")}\n\n${String(fd.get("message") ?? "")}` } });
      toast.success("Enquiry submitted successfully.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again or email directly.");
    } finally { setSubmitting(false); }
  }

  return (
    <Section id="contact" className="pb-24" reveal="fade">
      <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 shadow-neon sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute -top-32 -right-20 h-[420px] w-[420px] rounded-full bg-[oklch(0.66_0.27_305/0.3)] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-[420px] w-[420px] rounded-full bg-[oklch(0.78_0.18_220/0.25)] blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[oklch(0.78_0.18_220)]"><span className="h-px w-8 bg-gradient-neon" /> Business engagement</div>
            <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Discuss your <span className="text-gradient-neon">next initiative.</span></h2>
            <p className="mt-5 max-w-md text-muted-foreground">For corporate projects, technical consultations, partnerships and engineering recruitment, outline your business requirements and preferred timeline.</p>
            <ul className="mt-8 space-y-3">
              <li><a href="mailto:kuzivakwashetembo8@gmail.com" className="group flex items-center gap-3 text-sm"><span className="grid h-9 w-9 place-items-center rounded-xl glass"><Mail className="h-4 w-4" /></span>kuzivakwashetembo8@gmail.com</a></li>
              <li><a href="tel:+27694893925" className="group flex items-center gap-3 text-sm"><span className="grid h-9 w-9 place-items-center rounded-xl glass"><Phone className="h-4 w-4" /></span>+27 69 489 3925</a></li>
              <li><a href="https://za.linkedin.com/in/kctcomputers" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-sm"><span className="grid h-9 w-9 place-items-center rounded-xl glass"><Linkedin className="h-4 w-4" /></span>linkedin.com/in/kctcomputers</a></li>
            </ul>
          </div>
          <form className="glass rounded-2xl p-6 sm:p-8" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Name</span><input required name="name" type="text" className="mt-1.5 w-full rounded-xl border border-border bg-[oklch(0.15_0.07_272/0.5)] px-3.5 py-2.5 text-sm outline-none focus:border-[oklch(0.66_0.27_305)] focus:ring-1 focus:ring-[oklch(0.66_0.27_305)]" /></label>
              <label className="block"><span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Email</span><input required name="email" type="email" className="mt-1.5 w-full rounded-xl border border-border bg-[oklch(0.15_0.07_272/0.5)] px-3.5 py-2.5 text-sm outline-none focus:border-[oklch(0.66_0.27_305)] focus:ring-1 focus:ring-[oklch(0.66_0.27_305)]" /></label>
            </div>
            <label className="mt-4 block text-sm">Organisation<input required name="organisation" maxLength={200} className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5" /></label><label className="mt-4 block"><span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Engagement type</span><select required name="subject" className="mt-1.5 w-full rounded-xl border border-border bg-[oklch(0.15_0.07_272/0.5)] px-3.5 py-2.5 text-sm outline-none focus:border-[oklch(0.66_0.27_305)] focus:ring-1 focus:ring-[oklch(0.66_0.27_305)]"><option>Corporate project</option><option>Integration / automation</option><option>Technical consultation</option><option>Recruitment</option><option>Partnership</option></select></label>
            <label className="mt-4 block"><span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Message</span><textarea required name="message" rows={5} placeholder="Business objective, requirements, constraints and timeline" className="mt-1.5 w-full resize-none rounded-xl border border-border bg-[oklch(0.15_0.07_272/0.5)] px-3.5 py-2.5 text-sm outline-none focus:border-[oklch(0.66_0.27_305)] focus:ring-1 focus:ring-[oklch(0.66_0.27_305)]" /></label>
            <p className="mt-4 text-xs text-muted-foreground">Your details are used to respond to this enquiry and transmitted through an email delivery provider. Do not include confidential information or credentials.</p><button type="submit" disabled={submitting} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-neon py-3.5 text-sm font-semibold text-background shadow-neon transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? <>Sending <Loader2 className="h-4 w-4 animate-spin" /></> : <>Submit business enquiry <Send className="h-4 w-4" /></>}</button>
          </form>
        </div>
      </div>
      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row"><div className="font-mono">© 2026 Casey</div><div className="font-mono">Software engineering · Corporate solutions</div></footer>
    </Section>
  );
}
