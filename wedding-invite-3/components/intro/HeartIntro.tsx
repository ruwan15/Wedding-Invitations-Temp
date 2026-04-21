"use client";

export default function HeartIntro() {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[var(--bg-main)] px-6">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[540px] w-[540px] rounded-full border border-[var(--line-soft)] opacity-60" />
      </div>

      <div className="absolute inset-0">
        <div className="absolute left-[12%] top-[14%] h-2.5 w-2.5 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[19%] top-[31%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[28%] top-[43%] h-2.5 w-2.5 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[36%] top-[59%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute right-[28%] top-[16%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute right-[22%] top-[45%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute right-[18%] bottom-[28%] h-2.5 w-2.5 rounded-full bg-[var(--dot-soft)]" />
      </div>

      <div className="relative flex h-[430px] w-[430px] items-center justify-center md:h-[470px] md:w-[470px]">
        <div className="heart-shadow absolute h-[86%] w-[86%]" />
        <div className="heart-pulse absolute h-[78%] w-[78%]">
          <div className="heart-outline relative flex h-full w-full items-center justify-center">
            <div className="flex flex-col items-center text-center">
              <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.45em] text-[var(--text-muted)] md:text-[13px]">
                Together Forever
              </p>

              <h1 className="font-serif text-[58px] leading-none text-[var(--text-main)] md:text-[74px]">
                Viraj
              </h1>

              <div className="my-5 text-[28px] italic text-[var(--gold)]">&amp;</div>

              <h2 className="font-serif text-[58px] leading-none text-[var(--text-main)] md:text-[74px]">
                Sandu
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}