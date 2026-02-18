"use client";
import { Gender, ClothingCategory } from "@/types";
import { categoriesByGender } from "@/data/designs";
import { ArrowLeft } from "lucide-react";

interface CategoryNavProps {
  gender: Gender;
  onSelectCategory: (category: ClothingCategory) => void;
  onBack: () => void;
}

const genderLabels: Record<Gender, string> = {
  men: "Men's Collection",
  women: "Women's Collection",
  children: "Children's Collection",
};

const genderColors: Record<Gender, string> = {
  men: "from-slate-700 to-slate-900",
  women: "from-rose-700 to-rose-900",
  children: "from-blue-700 to-blue-900",
};

export default function CategoryNav({ gender, onSelectCategory, onBack }: CategoryNavProps) {
  const categories = categoriesByGender[gender];

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-r ${genderColors[gender]} py-16 px-4`}>
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Categories
          </button>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {genderLabels[gender]}
          </h2>
          <p className="text-white/70 text-lg">
            Select a clothing type to view our designs
          </p>
        </div>
      </div>

      {/* Category Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id as ClothingCategory)}
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl card-hover border border-gray-100 cursor-pointer text-center"
              style={{
                animationDelay: `${index * 80}ms`,
                animation: "fadeIn 0.5s ease-out forwards",
                opacity: 0,
              }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
                {cat.label}
              </h3>
              <p className="text-gray-500 text-sm">{cat.description}</p>
              <div className="mt-4 h-1 bg-amber-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          ))}
        </div>

        {/* Why custom tailoring */}
        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-widest">Why Silwalo?</span>
              <h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                Every Stitch, Perfectly Placed
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our master tailors work with the finest fabrics to craft garments that fit your unique body shape.
                With our AI-powered measurement system, getting the perfect fit has never been easier.
              </p>
              <ul className="space-y-3">
                {[
                  "Measurements guided by AI for precision",
                  "500+ premium fabric options",
                  "Hand-stitched by expert tailors",
                  "Alterations included",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center text-white text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
                alt="Tailoring"
                className="rounded-2xl w-full h-64 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.co/600x400/c5a028/ffffff?text=Expert+Tailoring";
                }}
              />
              <div className="absolute -bottom-4 -left-4 bg-amber-500 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
