import { InvitationContent } from "@/data/invitation-content";

type Props = {
  content: InvitationContent;
};

export function CoupleIntro({ content }: Props) {
  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-white/90 p-6 shadow-sm md:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#a4715b] md:text-sm">
          Welcome
        </p>
        <h2 className="mt-3 font-serif text-3xl text-[#5a3426] md:text-5xl">
          {content.couple.bride} & {content.couple.groom}
        </h2>
        <p className="mt-5 text-sm leading-7 text-[#6f5144] md:text-base md:leading-8">
          We’re so happy to share this beautiful moment with the people who mean the
          most to us. Your presence will make our celebration even more special.
        </p>
      </div>
    </section>
  );
}