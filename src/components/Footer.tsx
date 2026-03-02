export default function Footer() {
  const links = {
    Shop: ["New Arrivals", "Women", "Men", "Accessories", "Sale"],
    Help: ["Contact Us", "Shipping & Returns", "Size Guide", "FAQ"],
    About: ["Our Story", "Careers", "Sustainability", "Press"],
  };

  return (
    <footer className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold tracking-widest text-stone-900 dark:text-stone-50">
              MAISON
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
              Contemporary elegance for the modern individual. Crafted with care, designed to last.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-900 dark:text-stone-50">
                {heading}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-stone-500 transition-colors hover:text-[#B8860B] dark:text-stone-400 dark:hover:text-[#D4A843]"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-200 pt-8 dark:border-stone-800 sm:flex-row">
          <p className="text-xs text-stone-400">
            &copy; {new Date().getFullYear()} Maison. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Instagram", "Pinterest", "Twitter"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-stone-400 transition-colors hover:text-[#B8860B] dark:hover:text-[#D4A843]"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
