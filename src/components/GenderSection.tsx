"use client";
import { Gender } from "@/types";
import { ArrowRight } from "lucide-react";

interface GenderSectionProps {
  onSelectGender: (gender: Gender) => void;
}

const genderCards = [
  {
    id: "men" as Gender,
    label: "Men",
    subtitle: "Shirts, Suits, Kurtas & More",
    emoji: "👔",
    bg: "from-slate-800 to-slate-900",
    accent: "amber",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=face",
    tag: "40+ Designs",
  },
  {
    id: "women" as Gender,
    label: "Women",
    subtitle: "Dresses, Lehengas, Sarees & More",
    emoji: "👗",
    bg: "from-rose-900 to-rose-950",
    accent: "rose",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop&crop=face",
    tag: "60+ Designs",
  },
  {
    id: "children" as Gender,
    label: "Children",
    subtitle: "Shirts, Frocks, Kurtas & More",
    emoji: "🧒",
    bg: "from-blue-800 to-blue-900",
    accent: "blue",
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&h=800&fit=crop&crop=face",
    tag: "25+ Designs",
  },
];

export default function GenderSection({ onSelectGender }: GenderSectionProps) {
  return (
    <section id="categories" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-widest">Choose Your Category</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Tailored for <span className="text-amber-500">Everyone</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Select your category to explore our curated collection of designs, crafted with precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {genderCards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => onSelectGender(card.id)}
              className="group relative overflow-hidden rounded-3xl shadow-xl section-card cursor-pointer border-0 text-left w-full"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background image */}
              <div className="relative h-96 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.co/600x800/1e293b/ffffff?text=${card.label}`;
                  }}
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${card.bg} opacity-60 group-hover:opacity-70 transition-opacity duration-300`} />

                {/* Tag */}
                <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {card.tag}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-4xl mb-2">{card.emoji}</div>
                  <h3 className="text-3xl font-bold mb-1 group-hover:text-amber-400 transition-colors duration-300">
                    {card.label}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">{card.subtitle}</p>
                  <div className="flex items-center gap-2 text-amber-400 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Features row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t border-gray-200">
          {[
            { icon: "🎯", title: "Perfect Fit", desc: "AI-powered measurements" },
            { icon: "🧵", title: "Premium Fabrics", desc: "Sourced from top mills" },
            { icon: "⚡", title: "Fast Delivery", desc: "7-14 business days" },
            { icon: "♻️", title: "Alterations", desc: "Free first alteration" },
          ].map((f) => (
            <div key={f.title} className="text-center">
              <div className="text-3xl mb-2">{f.icon}</div>
              <h4 className="font-semibold text-gray-800">{f.title}</h4>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
