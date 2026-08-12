'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function ContactSwiss() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'UI/UX Design & Architecture',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 sm:px-12 border-t border-[var(--border-hairline)] relative select-none">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] font-mono text-[10px] sm:text-xs text-[var(--text-muted)] tracking-widest uppercase">
              DIRECT TRANSMISSION
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-['Bebas_Neue','Hanken_Grotesk',sans-serif] tracking-tight uppercase text-[var(--text-primary)]">
              INITIATE CONTACT
            </h2>
          </div>
          <div className="font-mono text-xs text-[var(--text-muted)] text-right space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>DIRECT SIGNAL PROTOCOL</span>
            </p>
            <p>RESPONSE TIME &lt; 24 HOURS</p>
          </div>
        </div>

        {/* 12-Column Grid: Form & Info with Rounded Geometry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Columns: Direct Coordinates with Large John Kurian Moniker */}
          <div className="lg:col-span-5 glass-chromatic p-8 sm:p-10 rounded-3xl space-y-8 shadow-xl bg-[var(--glass-bg)] border border-[var(--border-hairline)]">
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono font-bold text-[var(--text-muted)] tracking-widest uppercase">DIRECT CHANNELS</span>
              <h3 className="text-3xl sm:text-4xl font-black font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
                John Kurian
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] tracking-wide">
                Lead Visual Designer & Creative Technologist
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <a
                href={`mailto:${DESIGNER_DATA.email}`}
                className="flex items-center justify-between p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-container)] hover:border-[var(--text-primary)] group transition-all shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[var(--surface-container-high)] text-[var(--text-primary)]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--text-muted)] block">EMAIL INQUIRIES</span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {DESIGNER_DATA.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={`tel:${DESIGNER_DATA.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-container)] hover:border-[var(--text-primary)] group transition-all shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[var(--surface-container-high)] text-[var(--text-primary)]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--text-muted)] block">VOICE SIGNAL</span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {DESIGNER_DATA.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="flex items-center gap-3 p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-container)] shadow-sm">
                <div className="p-2 rounded-xl bg-[var(--surface-container-high)] text-[var(--text-primary)]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[var(--text-muted)] block">GEOGRAPHIC BASE</span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {DESIGNER_DATA.location} (09°58'N 76°17'E)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center gap-3">
              <a
                href={DESIGNER_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="swiss-button-outline px-4 py-2.5 text-xs flex items-center gap-2 flex-1 justify-center rounded-full"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB</span>
              </a>

              <a
                href={DESIGNER_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="swiss-button-outline px-4 py-2.5 text-xs flex items-center gap-2 flex-1 justify-center rounded-full"
              >
                <Linkedin className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Clean, Premium Minimalist Form (No numbers, No slashes) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-chromatic p-10 rounded-3xl space-y-6 text-center shadow-2xl bg-[var(--glass-bg)] border border-[var(--border-hairline)]"
              >
                <div className="w-16 h-16 rounded-full mx-auto bg-[var(--text-primary)] text-[var(--surface)] flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="px-3 py-1 glass-pill font-bold">TRANSMISSION RECEIVED</span>
                  <h3 className="text-2xl font-bold font-['SF_Pro_Display','Inter',sans-serif] text-[var(--text-primary)]">
                    Signal Logged Successfully.
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] font-mono max-w-md mx-auto">
                    Thank you, {formData.name}. John Kurian will review your project parameters and respond within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="swiss-button px-6 py-2.5 text-xs rounded-full"
                >
                  TRANSMIT ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7 glass-chromatic p-8 sm:p-10 rounded-3xl shadow-2xl bg-[var(--glass-bg)] border border-[var(--border-hairline)]">
                <div className="space-y-5">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-[var(--text-muted)] tracking-wider uppercase block">
                      YOUR FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Elena Rostova"
                      className="w-full py-3.5 px-4 rounded-xl bg-[var(--surface-container)] border border-[var(--border-hairline)] text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--text-primary)] transition-colors font-['Inter']"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-[var(--text-muted)] tracking-wider uppercase block">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. elena@designstudio.ch"
                      className="w-full py-3.5 px-4 rounded-xl bg-[var(--surface-container)] border border-[var(--border-hairline)] text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--text-primary)] transition-colors font-['Inter']"
                    />
                  </div>

                  {/* Project Domain */}
                  <div className="space-y-2.5">
                    <label className="text-[11px] font-mono font-semibold text-[var(--text-muted)] tracking-wider uppercase block">
                      ENGAGEMENT SCOPE
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                      {[
                        'UI/UX Design & Architecture',
                        'Brand Identity & Heraldry',
                        'Takshak / Event Visual Direction',
                        'Embedded IoT & Signal Tech',
                      ].map((type) => (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`p-3.5 rounded-xl text-left border transition-all text-xs ${
                            formData.projectType === type
                              ? 'bg-[var(--text-primary)] text-[var(--surface)] border-[var(--text-primary)] font-bold shadow-md'
                              : 'bg-[var(--surface-container)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-semibold text-[var(--text-muted)] tracking-wider uppercase block">
                      PROJECT OBJECTIVE & SPECIFICATIONS
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the scope, objectives, or timeline..."
                      className="w-full py-3.5 px-4 rounded-xl bg-[var(--surface-container)] border border-[var(--border-hairline)] text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--text-primary)] transition-colors font-['Inter'] resize-none"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full swiss-button py-4 text-xs flex items-center justify-center gap-2 rounded-full cursor-pointer shadow-xl font-mono font-bold"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT SPECIFICATION TO JOHN KURIAN</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSwiss;
