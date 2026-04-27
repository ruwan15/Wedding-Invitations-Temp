export default function Timeline() {
  return (
    <section className="py-24 px-5 text-center">

      <p className="text-xs tracking-[0.4em] text-[#2f6b3b]">
        THE BIG DAY
      </p>

      <h2 className="text-5xl sm:text-7xl font-serif mt-5">
        Engagement Timeline
      </h2>

      <div className="mt-20 space-y-16 max-w-[800px] mx-auto">

        <div className="bg-white p-8 rounded-xl shadow-lg text-left">
          <p className="text-xs tracking-wider text-green-700">04:00 PM</p>
          <h3 className="text-2xl font-serif mt-2">The Ceremony</h3>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg text-left">
          <p className="text-xs tracking-wider text-green-700">05:30 PM</p>
          <h3 className="text-2xl font-serif mt-2">Cocktail Hour</h3>
        </div>

      </div>
    </section>
  );
}