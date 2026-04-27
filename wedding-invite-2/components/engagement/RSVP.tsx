export default function RSVP() {
  return (
    <section id="reply" className="py-24 px-5">

      <div className="max-w-[700px] mx-auto border border-[#dfe7df] p-10">

        <h2 className="text-4xl font-serif text-center">
          Please Confirm
        </h2>

        <form className="mt-10 space-y-6">

          <input className="w-full border p-4" placeholder="Full Name" />
          <input className="w-full border p-4" placeholder="Phone Number" />
          <textarea className="w-full border p-4 h-28" placeholder="Message" />

          <button className="w-full bg-green-800 text-white py-4">
            CONFIRM VIA WHATSAPP
          </button>

        </form>

      </div>

    </section>
  );
}