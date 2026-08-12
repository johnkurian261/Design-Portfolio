'use client';

export function FooterJK() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2A2E24] py-7 mt-5">
      <div className="max-w-[1080px] mx-auto px-7 flex flex-wrap justify-between items-center gap-2 font-mono text-[0.75rem] text-[#5E5B4D]">
        <p>Built by John Kurian.</p>
        <p>© {currentYear}</p>
      </div>
    </footer>
  );
}
