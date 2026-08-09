"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Check, Loader2, Mail, Phone, Send } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ContactStrip() {
  const [form, setForm] = useState({ company: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.company.trim()) errs.company = "Company name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.message.trim().length < 10)
      errs.message = "Tell us a little more (at least 10 characters)";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("sending");
    // Sample build: simulate API round-trip
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section
      id="wholesale"
      className="border-t border-line-soft bg-night-soft py-16 sm:py-20"
      aria-labelledby="wholesale-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Copy */}
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <Building2 size={18} className="text-gold" strokeWidth={1.5} />
              <p className="eyebrow !mb-0">For Businesses</p>
            </div>
            <h2
              id="wholesale-heading"
              className="font-display text-3xl sm:text-4xl font-medium mb-4"
            >
              Wholesale &amp; bulk orders
            </h2>
            <p className="text-ivory-muted leading-relaxed max-w-md mb-7">
              Boutiques, barbershops, hotels and event planners — we supply
              authentic fragrance at trade pricing with fast Texas turnaround.
              Tell us what you need and we&apos;ll quote within one business day.
            </p>
            <ul className="space-y-3 text-sm text-ivory-muted">
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-gold shrink-0" />
                <a
                  href="mailto:wholesale@dubaigalleryhouston.com"
                  className="hover:text-gold transition-colors"
                >
                  wholesale@dubaigalleryhouston.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold shrink-0" />
                <a href="tel:+17135550199" className="hover:text-gold transition-colors">
                  (713) 555-0199 — ask for the trade desk
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Compact form */}
          <Reveal delay={0.12}>
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-gold/10">
                  <Check size={24} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl mb-2">Request received</h3>
                <p className="text-sm text-ivory-muted">
                  Our trade desk will reply within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="glass-card p-7 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ws-company" className="label-lux">
                      Company <span className="text-gold" aria-hidden>*</span>
                    </label>
                    <input
                      id="ws-company"
                      value={form.company}
                      onChange={(e) => {
                        setForm({ ...form, company: e.target.value });
                        setErrors((p) => ({ ...p, company: "" }));
                      }}
                      className={`input-lux ${errors.company ? "input-error" : ""}`}
                      autoComplete="organization"
                      aria-invalid={!!errors.company}
                    />
                    {errors.company && (
                      <p role="alert" className="mt-2 text-xs text-red-500">
                        {errors.company}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="ws-email" className="label-lux">
                      Work email <span className="text-gold" aria-hidden>*</span>
                    </label>
                    <input
                      id="ws-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        setErrors((p) => ({ ...p, email: "" }));
                      }}
                      className={`input-lux ${errors.email ? "input-error" : ""}`}
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-2 text-xs text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="ws-message" className="label-lux">
                    What do you need? <span className="text-gold" aria-hidden>*</span>
                  </label>
                  <textarea
                    id="ws-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      setErrors((p) => ({ ...p, message: "" }));
                    }}
                    className={`input-lux resize-none ${errors.message ? "input-error" : ""}`}
                    placeholder="Brands, quantities, timeline…"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-2 text-xs text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-gold w-full sm:w-auto !py-3.5"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Request a Quote
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
