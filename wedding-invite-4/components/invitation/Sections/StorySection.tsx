type Props = {
  content: {
    title: string;
    description: string;
  };
};

export function StorySection({ content }: Props) {
  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-[#fffaf6] p-6 md:p-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#a4715b] md:text-sm">
          Our Story
        </p>
        <h3 className="mt-3 font-serif text-2xl text-[#5a3426] md:text-4xl">
          {content.title}
        </h3>
        <p className="mt-5 text-sm leading-7 text-[#6f5144] md:text-base md:leading-8">
          {content.description}
        </p>
      </div>
    </section>
  );
}