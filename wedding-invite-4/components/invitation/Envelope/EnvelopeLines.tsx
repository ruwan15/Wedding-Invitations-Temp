export function EnvelopeLines() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute left-[7%] top-[21%] h-px w-[18%] bg-[#d7c5b7] md:left-[8%] md:top-[22%] md:w-[16%]" />
      <div className="absolute left-[7%] top-[25%] h-px w-[18%] bg-[#d7c5b7] md:left-[8%] md:top-[26%] md:w-[16%]" />

      <div className="absolute right-[7%] top-[21%] h-px w-[18%] bg-[#d7c5b7] md:right-[8%] md:top-[22%] md:w-[16%]" />
      <div className="absolute right-[7%] top-[25%] h-px w-[18%] bg-[#d7c5b7] md:right-[8%] md:top-[26%] md:w-[16%]" />

      <div className="absolute left-[9%] top-[64%] h-[140px] w-[140px] rounded-full border border-[#e5d8cf] md:left-[10%] md:top-[63%] md:h-[180px] md:w-[180px]" />
      <div className="absolute right-[10%] top-[20%] h-[120px] w-[120px] rounded-full border border-[#e5d8cf] md:right-[11%] md:top-[21%] md:h-[160px] md:w-[160px]" />

      <div className="absolute left-1/2 top-1/2 z-[25] -translate-x-[73%] -translate-y-[16%] rotate-[-8deg]">
        <div className="h-px w-[150px] bg-[#dfe2e5] shadow-[0_0_2px_rgba(255,255,255,0.9)] md:w-[210px]" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-[25] -translate-x-[73%] -translate-y-[-2%]">
        <div className="h-px w-[150px] bg-[#dfe2e5] shadow-[0_0_2px_rgba(255,255,255,0.9)] md:w-[210px]" />
      </div>

      <div className="absolute left-1/2 top-1/2 z-[25] -translate-x-[73%] translate-y-[12%] rotate-[8deg]">
        <div className="h-px w-[150px] bg-[#dfe2e5] shadow-[0_0_2px_rgba(255,255,255,0.9)] md:w-[210px]" />
      </div>
    </div>
  );
}