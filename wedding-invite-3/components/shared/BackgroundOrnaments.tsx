export default function BackgroundOrnaments() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 top-[-6rem] h-[250px] w-[250px] rounded-full border border-[var(--line-soft)]" />
        <div className="absolute -left-20 top-[-3rem] h-[210px] w-[210px] rounded-full border border-dashed border-[var(--line-soft)]" />

        <div className="absolute -right-28 bottom-[-6rem] h-[250px] w-[250px] rounded-full border border-[var(--line-soft)]" />
        <div className="absolute -right-20 bottom-[-3rem] h-[210px] w-[210px] rounded-full border border-dashed border-[var(--line-soft)]" />

        <div className="absolute left-[12%] top-[14%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[19%] top-[30%] h-1.5 w-1.5 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[28%] top-[42%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute left-[36%] top-[59%] h-1.5 w-1.5 rounded-full bg-[var(--dot-soft)]" />
        <div className="absolute right-[16%] bottom-[22%] h-2 w-2 rounded-full bg-[var(--dot-soft)]" />
      </div>
    </>
  );
}