"use client";

import Image from "next/image";
import { useState } from "react";

const categories = ["All", "Landing Page", "App Design", "Saas Product", "Dashboard"];

const portfolioItems = [
  {
    id: 1,
    title: "Saas Landing Page",
    category: "Landing Page",
    image: "https://placehold.co/400x300",
  },
  {
    id: 2,
    title: "Education Platform",
    category: "Dashboard Design",
    image: "https://placehold.co/400x300",
  },
  {
    id: 3,
    title: "Litigation Mobile App",
    category: "Mobile App",
    image: "https://placehold.co/400x300",
  },
  {
    id: 4,
    title: "Discover The Perfect Design And Comfort",
    category: "Landing Page",
    image: "https://placehold.co/400x300",
  },
  {
    id: 5,
    title: "Scout",
    category: "App Design",
    image: "https://placehold.co/400x300",
  },
  {
    id: 6,
    title: "Wake Up to the Perfect Cup of Coffee",
    category: "Saas Product",
    image: "https://placehold.co/400x300",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl"></div>

      {/* Decorative squiggly line */}
      <svg
        className="absolute top-10 right-20 w-24 h-24 text-gray-200"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M10,50 Q30,20 50,50 T90,50"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            PORTFOLIO
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold text-gray-800">
            Digital Product Showcases.
          </h3>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-colors ${
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white border-2 border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
              </div>
              <div className="p-6">
                <div className="text-sm text-primary font-semibold mb-2">
                  {item.category}
                </div>
                <h4 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
