"use client";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Github, Linkedin } from "./Brand";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { confetti } from "@/lib/fx";
import { Reveal, SectionTitle } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Delivered straight to the inbox: no login, no mail app on the visitor's side.
  // Uses Web3Forms when profile.web3formsKey is set, otherwise falls back to FormSubmit.
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("_honey")) return; // bots fill the hidden field
    setStatus("sending");

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000); // never spin forever
    try {
      const key = profile.web3formsKey;
      const fields = { name: f.get("name"), email: f.get("email"), subject: f.get("subject"), message: f.get("message") };
      const res = key
        ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: key, ...fields, from_name: "Portfolio contact form", subject: `Portfolio: ${fields.subject}` }),
            signal: ctrl.signal,
          })
        : await fetch(`https://formsubmit.co/ajax/${profile.formSubmitId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ ...fields, _subject: `Portfolio: ${fields.subject}`, _replyto: fields.email, _template: "table", _captcha: "false" }),
            signal: ctrl.signal,
          });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error("send failed");
      setStatus("sent");
      form.reset();
      confetti();
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  };

  const field = "w-full rounded-xl glass px-4 py-3 outline-none transition placeholder:text-muted focus:border-a1 focus:ring-2 focus:ring-a1/30";
  const info = [
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: "Based in", value: `${profile.location} (from Prayagraj)` },
    { icon: Github, label: "GitHub", value: "Animesh-2", href: profile.github },
    { icon: Linkedin, label: "LinkedIn", value: "animesh-singh97", href: profile.linkedin },
  ];

  return (
    <section id="contact" className="py-28 lg:py-40">
      <div className="wrap">
        <SectionTitle num="05" eyebrow="contact" title="Let's build something together" />
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-lg text-muted">
              I&apos;m available for any discussion, opportunity or just a friendly chat about tech. Your message would
              be much appreciated.
            </p>
            <button onClick={copy} className="group mt-6 flex w-full items-center gap-4 rounded-2xl glass p-4 text-left transition hover:border-a1">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-a2 text-on"><Mail size={18} /></span>
              <span className="flex-1">
                <span className="block text-xs text-muted">Email (click to copy)</span>
                <span className="font-medium">{profile.email}</span>
              </span>
              {copied ? <Check className="text-green-400" size={18} /> : <Copy size={18} className="text-muted group-hover:text-fg" />}
            </button>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {info.map(({ icon: I, label, value, href }) => {
                const inner = (
                  <>
                    <I size={18} className="text-a2" />
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">{label}</span>
                      <span className="block truncate text-sm">{value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-2xl glass p-4 transition hover:-translate-y-1";
                return href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{inner}</a>
                ) : (
                  <div key={label} className={cls}>{inner}</div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="space-y-4 rounded-3xl glass p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
                <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
              </div>
              <input name="subject" required placeholder="Subject" aria-label="Subject" className={field} />
              <textarea name="message" required rows={5} placeholder="Say hello 👋" aria-label="Message" className={field} />
              <button
                type="submit"
                disabled={status === "sending"}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-a2 px-6 py-3 font-semibold text-on transition-all hover:brightness-110 disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>Sending <Loader2 size={16} className="animate-spin" /></>
                ) : (
                  <>Send message <Send size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></>
                )}
              </button>
              <div aria-live="polite" className="min-h-5 text-center text-sm">
                {status === "sent" && (
                  <p className="flex items-center justify-center gap-2 text-green-400"><CheckCircle2 size={16} /> Message sent! I&apos;ll get back to you soon.</p>
                )}
                {status === "error" && (
                  <p className="flex flex-wrap items-center justify-center gap-x-2 text-red-400">
                    <AlertCircle size={16} /> Couldn&apos;t send. Please try again or email
                    <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>
                  </p>
                )}
                {(status === "idle" || status === "sending") && <p className="text-xs text-muted">No login needed. Your message comes straight to my inbox.</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-4 text-sm text-muted sm:flex-row">
          <span>Designed &amp; built by <span className="gradient-text font-semibold">Animesh Singh</span> with Next.js</span>
          <span className="font-mono text-xs opacity-70">Hint: ↑ ↑ ↓ ↓ ← → ← → B A</span>
        </div>
      </div>
      <div aria-hidden className="select-none whitespace-nowrap text-center text-[clamp(4rem,17.5vw,20rem)] font-black leading-[0.85] tracking-tighter">
        <span className="text-outline opacity-25 transition-all duration-500 hover:opacity-100 hover:[-webkit-text-stroke:2px_var(--a2)]">ANIMESH</span>
      </div>
    </footer>
  );
}
