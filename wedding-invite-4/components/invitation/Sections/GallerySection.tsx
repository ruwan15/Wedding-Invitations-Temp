type Props = {
  images: string[];
};

export function GallerySection({ images }: Props) {
  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-white/90 p-6 md:p-10">
      <div className="mb-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#a4715b] md:text-sm">
          Gallery
        </p>
        <h3 className="mt-3 font-serif text-2xl text-[#5a3426] md:text-4xl">
          Moments we love
        </h3>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={index}
            className="aspect-[4/5] overflow-hidden rounded-[24px] border border-[#ead8ca] bg-[#f3e4d8]"
          >
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
              style={{ backgroundImage: `url(${image})` }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}