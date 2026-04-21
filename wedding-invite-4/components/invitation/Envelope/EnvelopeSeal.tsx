type Props = {
  onClick?: () => void;
};

export function EnvelopeSeal({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative bg-transparent"
    >
      <div className="absolute -left-1 top-[-74px] h-[82px] w-[46px] rotate-[-14deg] opacity-80 md:top-[-92px] md:h-[100px] md:w-[56px]">
        <div className="absolute bottom-0 left-1/2 h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,#d6d0cb_40%,#e8e1db_100%)]" />
        <div className="absolute left-[48%] top-[10%] h-[16px] w-px rotate-[-35deg] bg-[#ebe4dd]" />
        <div className="absolute left-[54%] top-[22%] h-[18px] w-px rotate-[28deg] bg-[#ebe4dd]" />
        <div className="absolute left-[38%] top-[36%] h-[16px] w-px rotate-[-38deg] bg-[#ebe4dd]" />
        <div className="absolute left-[58%] top-[46%] h-[16px] w-px rotate-[34deg] bg-[#ebe4dd]" />
        <div className="absolute left-[34%] top-[58%] h-[14px] w-px rotate-[-30deg] bg-[#ebe4dd]" />
        <div className="absolute left-[62%] top-[64%] h-[12px] w-px rotate-[26deg] bg-[#ebe4dd]" />
      </div>

      <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full border-[4px] border-[#f0ebe6] bg-transparent shadow-[0_8px_18px_rgba(0,0,0,0.10)] transition-transform duration-300 group-hover:scale-105 md:h-[78px] md:w-[78px]">
        <div className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full border-[2px] border-[#f0ebe6] text-[#f5f1eb] md:h-[60px] md:w-[60px]">
          <span className="absolute left-[26%] top-[18%] font-serif text-[24px] italic md:text-[30px]">
            D
          </span>
          <span className="absolute right-[22%] bottom-[12%] font-serif text-[24px] italic md:text-[30px]">
            S
          </span>
        </div>
      </div>
    </button>
  );
}