export default function Countdown() {
  return (
    <section className="bg-[#0f1f17] py-24 text-center text-[#c5d4b0]">
      
      <p className="text-xs tracking-[0.4em] mb-10">
        COUNTING DOWN TO THE BIG DAY
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {["12","16","05","38"].map((num, i) => (
          <div key={i} className="bg-white/5 border border-white/10 px-10 py-8 rounded-xl shadow-lg">
            <div className="text-5xl font-bold">{num}</div>
          </div>
        ))}
      </div>
    </section>
  );
}