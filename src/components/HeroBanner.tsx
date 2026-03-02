export default function HeroBanner() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-stone-900">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=900&fit=crop')",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#D4A843]">
            Spring / Summer 2026
          </p>
          <h1 className="mb-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Timeless Elegance,{" "}
            <span className="font-semibold">Redefined</span>
          </h1>
          <p className="mb-8 max-w-md text-lg leading-relaxed text-stone-300">
            Discover our curated collection of contemporary pieces crafted for
            the modern connoisseur.
          </p>
          <a
            href="#featured"
            className="inline-block border border-[#B8860B] bg-[#B8860B] px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-[#D4A843]"
          >
            Explore Collection
          </a>
        </div>
      </div>
    </section>
  );
}
