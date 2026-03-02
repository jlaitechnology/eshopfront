import { Promotion } from "@/types";

export default function PromotionCard({ promotion }: { promotion: Promotion }) {
  return (
    <a
      href={promotion.ctaLink}
      className="group relative flex min-h-[280px] overflow-hidden rounded-sm sm:min-h-[320px]"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url('${promotion.image}')` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mt-auto p-6 sm:p-8">
        <h3 className="mb-1 text-xl font-semibold tracking-wide text-white sm:text-2xl">
          {promotion.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-stone-300">
          {promotion.subtitle}
        </p>
        <span className="inline-block border-b border-[#B8860B] pb-0.5 text-sm font-medium uppercase tracking-widest text-[#D4A843] transition-colors group-hover:text-white">
          {promotion.ctaText}
        </span>
      </div>
    </a>
  );
}
