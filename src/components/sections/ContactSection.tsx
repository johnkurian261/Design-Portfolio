'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Github, Linkedin, Instagram, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const directEmail = "alex.vance@design.io";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#4F8CFF', '#60A5FA', '#FFFFFF'],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative overflow-hidden">
      {/* Glow aura */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#4F8CFF]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
            <Sparkles className="w-4 h-4" />
            <span>06 // Let's Connect</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            START A <span className="text-gradient">PROJECT</span>
          </h2>
          <p className="text-sm text-gray-400">
            Have a design inquiry, freelance opportunity, or full-time role? Send a message below or email directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Direct info & Social links */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-white">Direct Contact</h3>

              {/* Email Copy Card */}
              <div className="p-6 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-3">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-mono">Email Address</span>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-lg font-bold font-mono text-white">{directEmail}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F8CFF]/20 hover:bg-[#4F8CFF] text-[#4F8CFF] hover:text-white border border-[#4F8CFF]/40 text-xs font-semibold transition-all"
                  >
                    {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
                  </button>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-mono">Social Networks</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl glass-card bg-white/5 border border-white/10 flex items-center gap-3 text-white hover:text-[#4F8CFF] transition-colors"
                  >
                    <Github className="w-5 h-5 text-[#4F8CFF]" />
                    <span className="text-xs font-semibold">GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl glass-card bg-white/5 border border-white/10 flex items-center gap-3 text-white hover:text-[#4F8CFF] transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-[#4F8CFF]" />
                    <span className="text-xs font-semibold">LinkedIn</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl glass-card bg-white/5 border border-white/10 flex items-center gap-3 text-white hover:text-[#4F8CFF] transition-colors"
                  >
                    <Instagram className="w-5 h-5 text-[#4F8CFF]" />
                    <span className="text-xs font-semibold">Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-xs text-[#4F8CFF] font-mono">
              ⚡ Typical response time: Within 12-24 hours.
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="p-8 sm:p-10 rounded-3xl glass-card bg-white/5 border border-white/10 relative">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#4F8CFF]/20 text-[#4F8CFF] flex items-center justify-center mx-auto border border-[#4F8CFF]/40">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-display text-white">Message Transmitted!</h3>
                <p className="text-sm text-gray-300 max-w-sm mx-auto">
                  Thank you for reaching out. I'll review your project details and respond shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8CFF] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8CFF] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    Subject / Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Branding Project or Internship Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8CFF] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your timeline, scope, or idea..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8CFF] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#4F8CFF] hover:bg-[#3B72E6] text-white font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(79,140,255,0.5)] transition-all duration-300 hover:scale-[1.02]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
