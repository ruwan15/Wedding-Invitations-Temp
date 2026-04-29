export default function RSVP() {
  return (
    <section id="reply" className="bg-white px-5 py-20 md:py-24">
      
      {/* CARD */}
{/* CARD */}
<div className="relative mx-auto max-w-[720px] overflow-hidden rounded-[20px] border border-[#a97818]/30 px-6 py-10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] md:p-14">

  {/* 🔥 RED BACKGROUND */}
  <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(120,45,10,0.4),transparent_45%),linear-gradient(to_bottom,#2a0608_0%,#120006_65%,#0b0004_100%)]" />

  {/* 🔥 INNER DOTTED BORDER */}
  <div className="pointer-events-none absolute inset-[10px] z-[1] rounded-[14px] border-[3px] border-dashed border-[#d4a324]/80" />

  {/* CONTENT */}
  <div className="relative z-10 text-center">

          {/* Tag */}
          <p className="mb-5 text-[11px] tracking-[0.45em] text-[#d4a324] uppercase">
            WE HOPE TO SEE YOU
          </p>

          {/* Title */}
          <h2 className="mb-4 font-serif text-[44px] leading-none text-[#f0dfc9] md:text-5xl">
            Please Confirm
          </h2>

          <div className="mb-6 text-[22px] text-[#d4a324]">
            ❧
          </div>

          <p className="mb-12 text-[15px] text-[#d7c8bc]">
            Kindly respond by{" "}
            <span className="font-semibold text-[#f0dfc9]">
              December 1, 2026
            </span>
          </p>

          {/* ATTENDING */}
          <div className="mb-12">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.25em] text-[#d4a324]">
              WILL YOU BE ATTENDING?
            </p>

            <div className="flex flex-col items-center gap-4 md:flex-row md:justify-center">
              
              {/* ACCEPT */}
              <button
                type="button"
                className="w-[200px] border border-[#d4a324] bg-transparent px-5 py-3 font-serif text-[18px] text-[#f0dfc9] transition hover:bg-[#d4a324] hover:text-[#2a0608]"
              >
                Joyfully Accept 🎉
              </button>

              {/* DECLINE */}
              <button
                type="button"
                className="w-[210px] border border-[#a97818]/60 bg-transparent px-5 py-3 font-serif text-[18px] text-[#d7c8bc] transition hover:bg-[#2a0608]"
              >
                Regretfully Decline
              </button>
            </div>
          </div>

          {/* FORM */}
          <form className="space-y-7 text-left">
            
            {/* NAME */}
            <div>
              <label className="mb-2 block text-[12px] font-semibold tracking-[0.25em] text-[#d4a324]">
                FULL NAME
              </label>
              <input
                className="w-full border border-[#a97818]/40 bg-[#2a120d]/40 px-5 py-4 font-serif text-[16px] text-[#f0dfc9] placeholder:text-[#bba98f] focus:outline-none focus:ring-2 focus:ring-[#d4a324]/30"
                placeholder="e.g. Kasun Perera"
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="mb-2 block text-[12px] font-semibold tracking-[0.25em] text-[#d4a324]">
                PHONE NUMBER
              </label>
              <input
                className="w-full border border-[#a97818]/40 bg-[#2a120d]/40 px-5 py-4 font-serif text-[16px] text-[#f0dfc9] placeholder:text-[#bba98f] focus:outline-none focus:ring-2 focus:ring-[#d4a324]/30"
                placeholder="e.g. 071 234 5678"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label className="mb-2 block text-[12px] font-semibold tracking-[0.25em] text-[#d4a324]">
                MESSAGE (OPTIONAL)
              </label>
              <textarea
                className="h-32 w-full border border-[#a97818]/40 bg-[#2a120d]/40 px-5 py-4 font-serif text-[16px] text-[#f0dfc9] placeholder:text-[#bba98f] focus:outline-none focus:ring-2 focus:ring-[#d4a324]/30"
                placeholder="Write your wishes here..."
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="mt-4 w-full bg-[#d4a324] py-4 text-[13px] font-semibold tracking-[0.2em] text-[#2a0608] transition hover:bg-[#e0b96b]"
            >
              CONFIRM VIA WHATSAPP
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}