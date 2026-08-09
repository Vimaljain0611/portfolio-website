"use client";
// src/components/sections/ContactForm.tsx
// Requires "use client" for form state management.

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { profile } from "@/data/profile";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error ?? "Something went wrong.");
      }

      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputClass =
    "w-full bg-ink-soft border border-ink-soft/80 rounded px-4 py-3 text-sm text-paper placeholder:text-muted/60 font-sans focus:outline-none focus:border-signal/60 focus:ring-1 focus:ring-signal/40 transition-colors duration-200";

  return (
    <section id="contact" className="py-12 sm:py-16 border-t border-ink-soft/40">
      <Container>
        <RevealOnScroll>
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            {/* Sticky Section label + sidebar details */}
            <div className="md:sticky md:top-24 self-start">
              <span className="font-mono text-[11px] text-muted/60 tracking-widest uppercase block mb-2">
                Section.05
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-paper font-semibold leading-tight">
                Contact
              </h2>
              <p className="text-muted text-sm mt-3 leading-relaxed">
                Have a project, role, or idea? Reach out directly or send a message.
              </p>

              <div className="mt-5 space-y-2.5 font-mono text-xs">
                {profile.socials.email && (
                  <div>
                    <span className="text-muted/60 block text-[10px] uppercase tracking-wider mb-0.5">Email</span>
                    <a
                      href={`mailto:${profile.socials.email}`}
                      className="text-paper hover:text-signal transition-colors duration-200"
                    >
                      {profile.socials.email}
                    </a>
                  </div>
                )}
                {profile.socials.phone && (
                  <div>
                    <span className="text-muted/60 block text-[10px] uppercase tracking-wider mb-0.5">Phone</span>
                    <a
                      href={`tel:${profile.socials.phone.replace(/\s+/g, "")}`}
                      className="text-paper hover:text-signal transition-colors duration-200"
                    >
                      {profile.socials.phone}
                    </a>
                  </div>
                )}
                {profile.socials.whatsapp && (
                  <div>
                    <span className="text-muted/60 block text-[10px] uppercase tracking-wider mb-0.5">WhatsApp</span>
                    <a
                      href={profile.socials.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal hover:underline transition-colors duration-200"
                    >
                      {profile.socials.phone ?? "Chat on WhatsApp"} ↗
                    </a>
                  </div>
                )}
                {profile.socials.linkedin && (
                  <div>
                    <span className="text-muted/60 block text-[10px] uppercase tracking-wider mb-0.5">LinkedIn</span>
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-paper hover:text-signal transition-colors duration-200"
                    >
                      in/vimal-jain-dev ↗
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
              aria-label="Contact form"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    className={inputClass}
                    disabled={state === "loading"}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className={inputClass}
                    disabled={state === "loading"}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Your Message…"
                  className={`${inputClass} resize-none`}
                  disabled={state === "loading"}
                />
              </div>

              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  variant="solid"
                  isLoading={state === "loading"}
                  disabled={state === "success"}
                >
                  {state === "success" ? "Sent ✓" : "Send Message"}
                </Button>

                {state === "success" && (
                  <p
                    className="font-mono text-xs text-signal"
                    role="status"
                    aria-live="polite"
                  >
                    Thank you! Your message has been sent.
                  </p>
                )}

                {state === "error" && (
                  <p
                    className="font-mono text-xs text-red-400"
                    role="alert"
                    aria-live="assertive"
                  >
                    {errorMsg}
                  </p>
                )}
              </div>
            </form>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
