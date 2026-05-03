import sneaker from "@/assets/product-sneaker.png";
import wallet from "@/assets/product-wallet.png";
import watch from "@/assets/product-watch.png";
import bag from "@/assets/product-bag.png";
import headphones from "@/assets/product-headphones.png";
import boot from "@/assets/hero-boot.png";

export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  category: "Footwear" | "Fashion" | "Accessories" | "Tech";
  image: string;
  tagline: string;
};

export const PRODUCTS: Product[] = [
  { id: "boot-01", name: "Heritage Leather Boot", price: 4999, oldPrice: 6499, rating: 4.9, reviews: 218, category: "Footwear", image: boot, tagline: "Hand-stitched. Made for miles." },
  { id: "snk-02", name: "Cloudwalk Low Sneaker", price: 3299, oldPrice: 3999, rating: 4.7, reviews: 184, category: "Footwear", image: sneaker, tagline: "Featherlight everyday comfort." },
  { id: "wlt-03", name: "Bara Bifold Wallet", price: 1899, rating: 4.8, reviews: 96, category: "Accessories", image: wallet, tagline: "Full-grain leather, ages beautifully." },
  { id: "wch-04", name: "Aurum Classic Watch", price: 7499, oldPrice: 8999, rating: 4.9, reviews: 142, category: "Accessories", image: watch, tagline: "Timeless gold finish." },
  { id: "bag-05", name: "Onyx Tote Bag", price: 5499, rating: 4.6, reviews: 73, category: "Fashion", image: bag, tagline: "Studio to street, in one carry." },
  { id: "hph-06", name: "Sonic Wireless Pro", price: 6999, oldPrice: 8499, rating: 4.8, reviews: 311, category: "Tech", image: headphones, tagline: "Cinematic audio. Zero noise." },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
