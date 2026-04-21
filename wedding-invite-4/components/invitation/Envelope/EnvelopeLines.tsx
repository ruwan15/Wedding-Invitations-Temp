type Props = {
  isOpen?: boolean;
};

export function EnvelopeLines({ isOpen = false }: Props) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {/* top left lines */}
      <div className="absolute left-[8%] top-[24%] h-px w-[16%] bg-[#d9c6b7] md:left-[8%] md:top-[24%] md:w-[16%]" />
      <div className="absolute left-[8%] top-[28%] h-px w-[16%] bg-[#d9c6b7] md:left-[8%] md:top-[28.5%] md:w-[16%]" />

      {/* top right lines */}
      <div className="absolute right-[8%] top-[24%] h-px w-[16%] bg-[#d9c6b7] md:right-[8%] md:top-[24%] md:w-[16%]" />
      <div className="absolute right-[8%] top-[28%] h-px w-[16%] bg-[#d9c6b7] md:right-[8%] md:top-[28.5%] md:w-[16%]" />

      {/* background circles */}
      <div className="absolute left-[10%] top-[68%] h-[180px] w-[180px] rounded-full border border-[#ead8cb] md:left-[10%] md:top-[67%] md:h-[220px] md:w-[220px]" />
      <div className="absolute right-[11%] top-[22%] h-[160px] w-[160px] rounded-full border border-[#ead8cb] md:right-[11%] md:top-[21%] md:h-[200px] md:w-[200px]" />

      {/* hide visual clutter after open */}
      {isOpen && (
        <div className="absolute inset-0 bg-transparent" />
      )}
    </div>
  );
}