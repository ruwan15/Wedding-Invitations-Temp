import { InvitationContent } from "@/data/invitation-content";

type Props = {
  content: InvitationContent;
};

export function InviteCardFront({ content }: Props) {
  return (
    <div className="relative flex h-full min-h-[400px] flex-col items-center justify-between px-4 py-5 text-center text-[#6d3b8f] md:min-h-[540px] md:px-6 md:py-7">
      <div className="absolute left-2 top-2 text-[24px] leading-none text-[#6d3b8f] md:text-[30px]">
        ❦
      </div>
      <div className="absolute bottom-2 right-2 rotate-180 text-[24px] leading-none text-[#6d3b8f] md:text-[30px]">
        ❦
      </div>

      <div>
        <p className="text-[9px] uppercase tracking-[0.35em] md:text-[11px]">
          Promise of Love
        </p>

        <h1 className="mt-4 font-serif text-[34px] italic leading-[1.15] md:text-[58px]">
          {content.couple.bride}
          <br />
          <span className="inline-block py-1">&</span>
          <br />
          {content.couple.groom}
        </h1>

        <p className="mx-auto mt-5 max-w-[240px] text-[11px] leading-6 text-[#8b69a4] md:max-w-[280px] md:text-[13px]">
          Request the honour of your presence as they unite in marriage and share in a day of love and togetherness.
        </p>
      </div>

      <div className="w-full">
        <div className="mx-auto mb-5 h-px w-16 bg-[#dccde8]" />

        <p className="text-[11px] italic text-[#8b69a4] md:text-[14px]">
          Thursday Morning
        </p>

        <p className="mt-4 text-[18px] font-semibold uppercase tracking-[0.14em] md:text-[20px]">
          MAY 07, 2026
        </p>

        <p className="mt-3 text-[12px] text-[#8b69a4] md:text-[14px]">
          At 9:00 AM
        </p>

        <p className="mx-auto mt-5 max-w-[250px] text-[12px] uppercase tracking-[0.16em] text-[#8b69a4] md:max-w-[280px] md:text-[13px]">
          Seven Say Banquet Hall
          <br />
          Magalegoda, Veyangoda
        </p>
      </div>
    </div>
  );
}