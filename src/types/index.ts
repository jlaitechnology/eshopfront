export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: "New" | "Sale";
  rating: number;
};

export type Promotion = {
  id: number;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  bgColor: string;
};
