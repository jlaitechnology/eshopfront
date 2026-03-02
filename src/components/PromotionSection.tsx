import { promotions } from "@/data/mockData";
import PromotionCard from "./PromotionCard";

export default function PromotionSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-light tracking-wide text-stone-900 dark:text-stone-50 sm:text-3xl">
          Curated for You
        </h2>
        <div className="mx-auto mt-3 h-px w-12 bg-[#B8860B]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {promotions.map((promo) => (
          <PromotionCard key={promo.id} promotion={promo} />
        ))}
      </div>
    </section>
  );
}
