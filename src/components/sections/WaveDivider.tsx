'use client';

export function WaveDivider() {
  return (
    <div className="max-w-[1080px] mx-auto px-7 my-2 opacity-55">
      <svg className="w-full h-9" viewBox="0 0 1080 36" preserveAspectRatio="none">
        <path
          d="M0,18 L60,18 L75,4 L95,32 L115,18 L180,18 L195,26 L210,10 L225,18 L1080,18"
          fill="none"
          stroke="#B98F2C"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
