"use client";

export default function InvitationSection() {
  return (
    <section className="relative bg-[var(--bg-main)] px-6 py-14 md:px-12 md:py-20 xl:px-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Left content */}
        <div className="relative flex flex-col justify-center overflow-hidden">
          <div className="pointer-events-none absolute left-[-20px] top-[120px] text-[180px] leading-none text-[#c7baa5] opacity-22 md:left-[-10px] md:text-[260px]">
            05
          </div>

          <div className="relative z-10 max-w-[640px]">
            <h2 className="font-serif text-[56px] leading-[0.92] text-[var(--text-main)] md:text-[86px]">
              The
            </h2>

            <div className="mt-2 font-serif text-[58px] italic leading-[0.95] text-[var(--gold)] md:text-[92px]">
              Invitation
            </div>

            <p className="mt-10 max-w-[560px] font-serif text-[24px] italic leading-[1.8] text-[var(--text-muted)] md:text-[32px]">
              "In all the world, there is no heart for me like yours.
              <br />
              In all the world, there is no love for you like mine."
            </p>

            <p className="mt-10 max-w-[620px] font-serif text-[22px] italic leading-[1.9] text-[var(--text-muted)] md:text-[30px]">
              We request the honor of your presence as we exchange our vows and
              begin our new life together.
            </p>
          </div>
        </div>

        {/* Right image block */}
        <div className="relative">
          <div className="mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="relative overflow-visible rounded-t-[220px] border border-[rgba(169,134,74,0.24)] bg-transparent p-4 md:rounded-t-[280px]">
              <div className="overflow-hidden rounded-t-[200px] md:rounded-t-[250px]">
                <img
                  src="/images/couple.jpg"
                  alt="Invitation decor"
                  className="h-[420px] w-full object-cover md:h-[640px]"
                />
              </div>

              <div className="absolute bottom-[24px] right-[-18px] flex h-[118px] w-[118px] rotate-[8deg] items-center justify-center rounded-full bg-[#a07b3f] shadow-[0_18px_35px_rgba(72,51,19,0.24)] md:bottom-[20px] md:right-[-30px] md:h-[150px] md:w-[150px]">
                <span className="text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-white md:text-[14px]">
                  You Are
                  <br />
                  Invited
                </span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute right-[calc(100%+24px)] top-0 hidden h-full w-px bg-[rgba(169,134,74,0.16)] lg:block" />
        </div>
      </div>
    </section>
  );
}