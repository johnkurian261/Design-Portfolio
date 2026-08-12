'use client';

export function HeaderNav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#10120F]/80 border-b border-[#2A2E24]">
      <nav className="max-w-[1080px] mx-auto px-7 py-4 flex items-center justify-between flex-wrap gap-3">
        <a
          href="#"
          className="font-mono font-semibold text-[0.95rem] text-[#E8B33D] border border-[#B98F2C] px-2 py-1 rounded tracking-wide hover:bg-[#E8B33D]/10 transition-colors"
        >
          JK_
        </a>
        <div className="flex items-center gap-6 flex-wrap font-mono text-[0.82rem] text-[#95917E]">
          <a href="#about" className="hover:text-[#E8B33D] transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-[#E8B33D] transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-[#E8B33D] transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-[#E8B33D] transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-[#E8B33D] transition-colors">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
