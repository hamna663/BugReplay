"use client";

import React, { useState } from "react";
import {
  AmbientBackdrop,
  Button,
  IconTile,
  InputField,
  LabelPill,
  SectionHeader,
  TextareaField,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

const FAQS = [
  {
    q: "Which languages does BugReplay support?",
    a: "Python and JavaScript repositories connected through GitHub.",
  },
  {
    q: "Are generated tests executed automatically?",
    a: "No. Every generated test must be reviewed and approved by a developer first.",
  },
  {
    q: "Where do tests run?",
    a: "In a controlled, isolated environment, separate from your production systems.",
  },
  {
    q: "Can I export bug reports?",
    a: "Yes. Bug reports and handover records export as PDF or Markdown.",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Contact Main */}
      <section className="relative overflow-hidden py-24">
        <AmbientBackdrop showOrbits={false} />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-[120px]">
          <div className="lg:col-span-6">
            <LabelPill>CONTACT / SUPPORT</LabelPill>
            <h1 className="mt-6 font-display text-[38px] font-bold leading-[1.12] text-[var(--text-primary)] sm:text-[46px]">
              We’re here to help you ship better software.
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] leading-relaxed text-[var(--text-secondary)]">
              Questions about BugReplay, GitHub integration or your analysis
              results? Send a message and our team will get back to you.
            </p>

            <div className="mt-8 space-y-5">
              <div className="glass-feature flex items-center gap-4 rounded-2xl p-5">
                <IconTile icon="mail" size="lg" />
                <div>
                  <div className="font-mono text-[12px] text-[var(--text-secondary)]">
                    Support email
                  </div>
                  <div className="mt-0.5 font-display text-[16px] font-bold text-[var(--text-primary)]">
                    support@bugreplay.dev
                  </div>
                </div>
              </div>

              <div className="glass-feature flex items-center gap-4 rounded-2xl p-5">
                <IconTile icon="clock" size="lg" />
                <div>
                  <div className="font-mono text-[12px] text-[var(--text-secondary)]">
                    Response time
                  </div>
                  <div className="mt-0.5 font-display text-[16px] font-bold text-[var(--text-primary)]">
                    We reply within one business day
                  </div>
                </div>
              </div>

              <a
                href="#faq"
                className="glass-feature flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-[#22d3ee]"
              >
                <IconTile icon="help" size="lg" />
                <div>
                  <div className="font-mono text-[12px] text-[var(--text-secondary)]">
                    Need quick answers?
                  </div>
                  <div className="mt-0.5 font-display text-[16px] font-bold text-[var(--text-primary)]">
                    See the FAQ below
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="glass-elevated rounded-3xl p-8 sm:p-10"
            >
              <h2 className="font-display text-[26px] font-bold text-[var(--text-primary)]">
                Send us a message
              </h2>

              <div className="mt-6 space-y-5">
                <InputField
                  label="Full Name"
                  icon="user"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <InputField
                  label="Email"
                  type="email"
                  icon="mail"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <InputField
                  label="Subject"
                  icon="doc"
                  placeholder="How can we help?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
                <TextareaField
                  label="Message"
                  placeholder="Tell us a little more…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {submitted && (
                <div className="mt-5 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[14px] text-[var(--text-primary)]">
                  Message received! Our support team will reply within one
                  business day.
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Button type="submit" variant="primary" size="md" iconRight="send">
                  Send Message
                </Button>
                <Button type="button" variant="ghost" size="md" onClick={handleClear}>
                  Clear Form
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="py-24"
        style={{ background: "var(--bg-band-alt)" }}
      >
        <div className="mx-auto max-w-[920px] px-6">
          <SectionHeader
            pill="FAQ"
            title="Frequently asked questions"
            subtitle="Quick answers to the things developers ask most."
          />

          <div className="mt-12 space-y-4">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="glass-feature w-full cursor-pointer rounded-2xl p-6 text-left transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                      {item.q}
                    </span>
                    <Icon
                      name={isOpen ? "check" : "arrow"}
                      size={18}
                      className="shrink-0 text-[var(--text-secondary)]"
                    />
                  </div>
                  {isOpen && (
                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
