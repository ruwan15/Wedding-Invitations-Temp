export function EnvelopeShell() {
  return (
    <div className="relative h-full w-full">
      {/* left rectangular panel */}
      <div className="absolute left-0 top-0 h-full w-[62%] rounded-[18px] bg-[linear-gradient(180deg,#8a49ab_0%,#6d3293_56%,#532174_100%)] shadow-[0_25px_55px_rgba(71,29,94,0.28)]" />

      {/* soft inner border on left panel */}
      <div className="absolute left-[4.5%] top-[3.2%] h-[93.6%] w-[53%] rounded-[14px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))]" />

      {/* right semicircle flap */}
      <div className="absolute left-[37%] top-0 h-full w-[56%] overflow-hidden">
        <div className="absolute inset-0 rounded-r-[999px] bg-[linear-gradient(180deg,#9a62ba_0%,#76409b_48%,#5b287e_100%)] shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]" />
        <div className="absolute left-[7%] top-[3%] h-[94%] w-[83%] rounded-r-[999px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
        <div className="absolute right-[9%] top-0 h-full w-[12%] bg-[linear-gradient(180deg,rgba(255,255,255,0.15),rgba(255,255,255,0.03))]" />
      </div>

      {/* pale vertical strip behind card edge */}
      <div className="absolute right-[2%] top-0 h-full w-[15%] bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.16))]" />
    </div>
  );
}