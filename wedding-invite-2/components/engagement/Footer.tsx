import { kaushan } from "@/app/fonts";

export default function Footer() {
  return (
    <footer className="bg-[#0f1f17] text-center py-20 text-[#a7b79c]">
      
      <div className={`${kaushan.className} text-3xl`}>
        kasun & Hiruni
      </div>

      <p className="mt-5 text-xs tracking-[0.4em]">
        MAY 09, 2026
      </p>

      <p className="mt-8 text-xs tracking-[0.4em]">
        HANDCRAFTED WITH LOVE
      </p>

    </footer>
  );
}