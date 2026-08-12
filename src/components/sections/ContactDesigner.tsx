'use client';

import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Copy, Check, ChevronRight } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function ContactDesigner() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] relative font-['Plus_Jakarta_Sans']">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-bold">
            Connect
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight apple-headline-gradient">
            Let&apos;s talk.
          </h2>
          <p className="text-base text-[var(--text-apple-sub)] font-normal">
            Open for design system consulting, UI/UX commissions, and engineering internships.
          </p>
        </div>

        {/* Contact Links Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="p-6 bento-card border border-[var(--border-bento)] bg-[var(--card-bento)] flex items-center justify-between group hover:border-[var(--border-bento-strong)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-apple-sub)] uppercase tracking-widest block">EMAIL ADDRESS</span>
                <a
                  href={`mailto:${DESIGNER_DATA.email}`}
                  className="text-base font-bold text-[var(--text-apple-main)] group-hover:text-[var(--accent-primary)] transition-colors block"
                >
                  {DESIGNER_DATA.email}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(DESIGNER_DATA.email, 'email')}
              className="p-3 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-colors"
              title="Copy email"
            >
              {copiedField === 'email' ? <Check className="w-4 h-4 text-[#30D158]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Phone */}
          <div className="p-6 bento-card border border-[var(--border-bento)] bg-[var(--card-bento)] flex items-center justify-between group hover:border-[var(--border-bento-strong)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-apple-sub)] uppercase tracking-widest block">PHONE / WHATSAPP</span>
                <a
                  href={`tel:${DESIGNER_DATA.phone.replace(/\s+/g, '')}`}
                  className="text-base font-bold text-[var(--text-apple-main)] group-hover:text-[var(--accent-primary)] transition-colors block"
                >
                  {DESIGNER_DATA.phone}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(DESIGNER_DATA.phone, 'phone')}
              className="p-3 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-colors"
              title="Copy phone"
            >
              {copiedField === 'phone' ? <Check className="w-4 h-4 text-[#30D158]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* GitHub */}
          <div className="p-6 bento-card border border-[var(--border-bento)] bg-[var(--card-bento)] flex items-center justify-between group hover:border-[var(--border-bento-strong)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-apple-sub)] uppercase tracking-widest block">GITHUB CODE REPOS</span>
                <a
                  href={DESIGNER_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-[var(--text-apple-main)] group-hover:text-[var(--accent-primary)] transition-colors block"
                >
                  github.com/johnkurian261
                </a>
              </div>
            </div>
            <a
              href={DESIGNER_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-[var(--accent-primary)]" />
            </a>
          </div>

          {/* LinkedIn */}
          <div className="p-6 bento-card border border-[var(--border-bento)] bg-[var(--card-bento)] flex items-center justify-between group hover:border-[var(--border-bento-strong)] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-apple-sub)] uppercase tracking-widest block">LINKEDIN PROFILE</span>
                <a
                  href={DESIGNER_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-[var(--text-apple-main)] group-hover:text-[var(--accent-primary)] transition-colors block"
                >
                  linkedin.com/in/john-kurian-4475903a0
                </a>
              </div>
            </div>
            <a
              href={DESIGNER_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-[var(--accent-primary)]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
