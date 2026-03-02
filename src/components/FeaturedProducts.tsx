import { featuredProducts } from "@/data/mockData";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-light tracking-wide text-stone-900 dark:text-stone-50 sm:text-3xl">
          Featured Products
        </h2>
        <div className="mx-auto mt-3 h-px w-12 bg-[#B8860B]" />
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-500 dark:text-stone-400">
          Handpicked pieces that define this season&apos;s aesthetic
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
