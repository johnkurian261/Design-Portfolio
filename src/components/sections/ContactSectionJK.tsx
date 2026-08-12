'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';

export function ContactSectionJK() {
  const { contact } = JOHN_KURIAN_DATA;

  return (
    <section id="contact" className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-2.5">
        06 — Contact
      </div>
      <h2 className="font-['Space_Grotesk'] font-semibold text-2xl sm:text-4xl text-[#F0EDE4] mb-7">
        Let&apos;s talk
      </h2>

      <div className="flex flex-col gap-2.5 mt-5">
        <div className="flex items-center justify-between p-4 sm:px-5 border border-[#2A2E24] bg-[#171A15] rounded-md flex-wrap gap-2">
          <span className="font-mono text-[0.75rem] text-[#5E5B4D] uppercase tracking-[0.08em]">
            Email
          </span>
          <a
            href={`mailto:${contact.email}`}
            className="font-mono text-sm sm:text-base text-[#F0EDE4] hover:text-[#E8B33D] transition-colors"
          >
            {contact.email}
          </a>
        </div>

        <div className="flex items-center justify-between p-4 sm:px-5 border border-[#2A2E24] bg-[#171A15] rounded-md flex-wrap gap-2">
          <span className="font-mono text-[0.75rem] text-[#5E5B4D] uppercase tracking-[0.08em]">
            Phone
          </span>
          <a
            href={`tel:${contact.phone.replace(/\s+/g, '')}`}
            className="font-mono text-sm sm:text-base text-[#F0EDE4] hover:text-[#E8B33D] transition-colors"
          >
            {contact.phone}
          </a>
        </div>

        <div className="flex items-center justify-between p-4 sm:px-5 border border-[#2A2E24] bg-[#171A15] rounded-md flex-wrap gap-2">
          <span className="font-mono text-[0.75rem] text-[#5E5B4D] uppercase tracking-[0.08em]">
            GitHub
          </span>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm sm:text-base text-[#F0EDE4] hover:text-[#E8B33D] transition-colors"
          >
            github.com/johnkurian261
          </a>
        </div>

        <div className="flex items-center justify-between p-4 sm:px-5 border border-[#2A2E24] bg-[#171A15] rounded-md flex-wrap gap-2">
          <span className="font-mono text-[0.75rem] text-[#5E5B4D] uppercase tracking-[0.08em]">
            LinkedIn
          </span>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm sm:text-base text-[#F0EDE4] hover:text-[#E8B33D] transition-colors"
          >
            linkedin.com/in/john-kurian-4475903a0
          </a>
        </div>
      </div>
    </section>
  );
}
