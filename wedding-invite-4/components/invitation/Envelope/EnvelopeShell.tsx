export function EnvelopeShell() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 rounded-[20px] bg-[#efe8f4]/70 shadow-[0_25px_45px_rgba(60,20,90,0.12)]" />

      <div className="absolute right-[1.5%] top-0 h-full w-[14%] rounded-r-[8px] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.18))]" />

      <div className="absolute left-0 top-0 h-full w-[66%] rounded-l-[14px] rounded-r-[18px] bg-[linear-gradient(180deg,#7e3da0_0%,#552579_55%,#4a1f6d_100%)] shadow-[0_18px_40px_rgba(64,22,91,0.28)]" />

      <div className="absolute left-[4%] top-[3%] h-[94%] w-[58%] rounded-l-[12px] rounded-r-[16px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))]" />

      <div className="absolute left-[35%] top-0 h-full w-[56%] overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-full rounded-r-[999px] bg-[linear-gradient(180deg,#8d52af_0%,#6f3894_50%,#5a287f_100%)] shadow-[inset_0_0_20px_rgba(255,255,255,0.08)]" />
        <div className="absolute inset-y-[3%] left-[6%] w-[86%] rounded-r-[999px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))]" />
        <div className="absolute right-[10%] top-0 h-full w-[10%] bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))]" />
      </div>
    </div>
  );
}