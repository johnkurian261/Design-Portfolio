'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#10120F] text-[#F0EDE4] flex flex-col items-center justify-center p-6 text-center font-mono">
      <h1 className="text-6xl font-bold text-[#E8B33D] mb-4">404</h1>
      <p className="text-lg text-[#95917E] mb-6">Page not found</p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded bg-[#E8B33D] text-[#10120F] font-semibold hover:bg-[#f4c65a] transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
