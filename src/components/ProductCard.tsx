import { Product } from "@/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          xmlns="http://www.w3.org/2000/svg"
          className={`h-3.5 w-3.5 ${
            star <= Math.round(rating)
              ? "fill-[#B8860B] text-[#B8860B]"
              : "fill-stone-200 text-stone-200 dark:fill-stone-700 dark:text-stone-700"
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-stone-500 dark:text-stone-400">
        {rating}
      </span>
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href="#"
      className="group relative flex flex-col overflow-hidden rounded-sm bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg dark:bg-stone-900"
    >
      {/* Badge */}
      {product.badge && (
        <span
          className={`absolute left-3 top-3 z-10 rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
            product.badge === "Sale"
              ? "bg-[#B8860B] text-white"
              : "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
          }`}
        >
          {product.badge}
        </span>
      )}

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-sm font-medium leading-snug text-stone-900 dark:text-stone-100">
          {product.name}
        </h3>
        <StarRating rating={product.rating} />
        <div className="mt-auto flex items-center gap-2">
          <span className="text-base font-semibold text-stone-900 dark:text-stone-50">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
