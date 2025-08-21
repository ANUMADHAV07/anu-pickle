"use client";

import Header from "../components/Header";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import ProductCard from "../components/ProductCard";

const featuredProducts = [
  {
    id: "1",
    name: "Classic Masala Chips",
    price: 299,
    originalPrice: 349,
    rating: 4.5,
    reviews: 120,
    image: "🥔",
    badge: "Bestseller",
  },
  {
    id: "2",
    name: "Chocolate Cookies",
    price: 199,
    rating: 4.8,
    reviews: 89,
    image: "🍪",
  },
  {
    id: "3",
    name: "Spicy Namkeen Mix",
    price: 249,
    originalPrice: 299,
    rating: 4.6,
    reviews: 156,
    image: "🥨",
    badge: "20% Off",
  },
  {
    id: "4",
    name: "Premium Dark Chocolate",
    price: 399,
    rating: 4.9,
    reviews: 203,
    image: "🍫",
  },
];

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <CategorySection />

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display font-semibold text-h2-mobile lg:text-h2-desktop text-text-primary mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-text-secondary">
              Handpicked favorites that our customers absolutely love
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
