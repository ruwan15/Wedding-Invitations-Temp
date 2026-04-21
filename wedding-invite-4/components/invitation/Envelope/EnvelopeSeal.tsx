type Props = {
  onClick?: () => void;
};

export function EnvelopeSeal({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-[180px] w-[280px] bg-transparent md:h-[220px] md:w-[340px]"
    >
      {/* dried flower */}
      <div className="absolute left-[78px] top-[8px] h-[86px] w-[42px] rotate-[-12deg] opacity-90 md:left-[95px] md:top-[8px] md:h-[104px] md:w-[52px]">
        <div className="absolute bottom-0 left-1/2 h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,#ece7df_38%,#e4ddd4_100%)]" />

        <div className="absolute left-[42%] top-[8%] h-[16px] w-px rotate-[-28deg] bg-[#ece7df]" />
        <div className="absolute left-[54%] top-[15%] h-[16px] w-px rotate-[24deg] bg-[#ece7df]" />
        <div className="absolute left-[36%] top-[24%] h-[14px] w-px rotate-[-38deg] bg-[#ece7df]" />
        <div className="absolute left-[58%] top-[28%] h-[14px] w-px rotate-[36deg] bg-[#ece7df]" />
        <div className="absolute left-[34%] top-[38%] h-[14px] w-px rotate-[-30deg] bg-[#ece7df]" />
        <div className="absolute left-[60%] top-[44%] h-[14px] w-px rotate-[28deg] bg-[#ece7df]" />
        <div className="absolute left-[36%] top-[54%] h-[12px] w-px rotate-[-32deg] bg-[#ece7df]" />
        <div className="absolute left-[60%] top-[60%] h-[12px] w-px rotate-[24deg] bg-[#ece7df]" />
      </div>

      {/* silver threads */}
      <div className="absolute left-[14px] top-[100px] h-px w-[250px] rotate-[-10deg] bg-[#dfe4e7] shadow-[0_0_3px_rgba(255,255,255,0.85)] md:left-[18px] md:top-[122px] md:w-[305px]" />
      <div className="absolute left-[18px] top-[118px] h-px w-[250px] bg-[#dfe4e7] shadow-[0_0_3px_rgba(255,255,255,0.85)] md:left-[22px] md:top-[143px] md:w-[305px]" />
      <div className="absolute left-[14px] top-[136px] h-px w-[250px] rotate-[10deg] bg-[#dfe4e7] shadow-[0_0_3px_rgba(255,255,255,0.85)] md:left-[18px] md:top-[164px] md:w-[305px]" />

      {/* monogram */}
      <div className="absolute left-[48px] top-[88px] flex h-[62px] w-[62px] items-center justify-center rounded-full border-[4px] border-[#f1ece6] text-[#f3efe9] shadow-[0_10px_24px_rgba(0,0,0,0.10)] transition-transform duration-300 group-hover:scale-105 md:left-[58px] md:top-[107px] md:h-[76px] md:w-[76px]">
        <div className="relative flex h-[48px] w-[48px] items-center justify-center rounded-full border-[2px] border-[#f1ece6] md:h-[58px] md:w-[58px]">
          <span className="absolute left-[22%] top-[12%] font-serif text-[26px] italic md:text-[32px]">
            D
          </span>
          <span className="absolute right-[18%] bottom-[10%] font-serif text-[26px] italic md:text-[32px]">
            S
          </span>
        </div>
      </div>
    </button>
  );
}