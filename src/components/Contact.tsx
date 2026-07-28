"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend, FiCheck } from "react-icons/fi";
import { profile } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate() {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please share your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setStatus("sending");

    try {
      if (serviceId && templateId && publicKey) {
        const emailjs = (await import("@emailjs/browser")).default;
        await emailjs.send(
          serviceId,
          templateId,
          { from_name: form.name, from_email: form.email, message: form.message },
          { publicKey }
        );
      } else {
        // No EmailJS keys configured — fall back to opening a pre-filled mail client.
        const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Contact" title="Let's build something" />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="max-w-sm text-[var(--text-muted)]">
            Open to full-stack and SAP BTP internship or fresher opportunities.
            Reach out directly or send a message here.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text)]">
              <FiMail /> {profile.email}
            </a>
            <p className="flex items-center gap-3 text-[var(--text-muted)]">
              <FiMapPin /> {profile.location}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              aria-label="GitHub"
              className="glass btn-magnetic rounded-full p-3 hover:scale-105"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              aria-label="LinkedIn"
              className="glass btn-magnetic rounded-full p-3 hover:scale-105"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} noValidate className="glass space-y-5 rounded-2xl p-6 sm:p-8">
            <div>
              <label className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-[var(--text-muted)]">
                Name
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                suppressHydrationWarning
                className="w-full rounded-xl border border-[var(--surface-border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-[var(--text-muted)]">
                Email
              </label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                suppressHydrationWarning
                className="w-full rounded-xl border border-[var(--surface-border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-[var(--text-muted)]">
                Message
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full resize-none rounded-xl border border-[var(--surface-border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                placeholder="What are you working on?"
              />
              {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileTap={{ scale: 0.97 }}
              suppressHydrationWarning
              className="btn-magnetic flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white disabled:opacity-70"
              style={{ background: "linear-gradient(120deg, var(--primary), var(--secondary))" }}
            >
              {status === "sent" ? (
                <>
                  <FiCheck /> Message sent
                </>
              ) : status === "sending" ? (
                "Sending…"
              ) : (
                <>
                  <FiSend /> Send message
                </>
              )}
            </motion.button>

            {status === "error" && (
              <p className="text-center text-xs text-red-400">
                Something went wrong. Please try emailing directly instead.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
