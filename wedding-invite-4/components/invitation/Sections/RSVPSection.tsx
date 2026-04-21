type Props = {
  content: {
    phone: string;
    email: string;
    note: string;
  };
};

export function RSVPSection({ content }: Props) {
  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-[#5f3a2b] p-6 text-white md:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#f0d6c5] md:text-sm">
          RSVP
        </p>
        <h3 className="mt-3 font-serif text-2xl md:text-4xl">Join our celebration</h3>
        <p className="mt-5 text-sm leading-7 text-[#f5ebe3] md:text-base md:leading-8">
          {content.note}
        </p>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:justify-center md:gap-6">
          <a
            href={`tel:${content.phone}`}
            className="rounded-full border border-white/20 bg-white/10 px-5 py-3"
          >
            {content.phone}
          </a>
          <a
            href={`mailto:${content.email}`}
            className="rounded-full border border-white/20 bg-white/10 px-5 py-3"
          >
            {content.email}
          </a>
        </div>
      </div>
    </section>
  );
}