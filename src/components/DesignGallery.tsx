"use client";
import { useState } from "react";
import { Design, Gender, ClothingCategory } from "@/types";
import { designs } from "@/data/designs";
import { ArrowLeft, Star, Heart, Sparkles } from "lucide-react";

interface DesignGalleryProps {
  gender: Gender;
  category: ClothingCategory;
  onSelectDesign: (design: Design) => void;
  onBack: () => void;
}

const categoryTitles: Partial<Record<ClothingCategory, string>> = {
  shirt: "Shirts",
  pant: "Pants & Trousers",
  suit: "Suits & Sherwanis",
  kurta: "Kurta Sets",
  dress: "Dresses",
  blouse: "Blouses",
  "salwar-kameez": "Salwar Kameez",
  lehenga: "Lehengas",
  jacket: "Jackets & Blazers",
  "kids-shirt": "Kids Shirts",
  "kids-frock": "Kids Frocks & Dresses",
  "kids-pant": "Kids Pants",
  "kids-kurta": "Kids Kurta",
};

const fabricColors = ["Navy Blue", "Charcoal Grey", "Black", "White", "Royal Blue", "Maroon", "Olive Green", "Beige", "Cream", "Burgundy", "Teal", "Mustard"];

export default function DesignGallery({ gender, category, onSelectDesign, onBack }: DesignGalleryProps) {
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredDesigns = designs.filter(
    (d) => d.gender === gender && d.category === category
  );

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6 px-4 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {categoryTitles[category] || category}
            </h2>
            <p className="text-gray-500 text-sm">{filteredDesigns.length} designs available</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filteredDesigns.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🧵</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No designs found</h3>
            <p className="text-gray-500">More designs coming soon!</p>
            <button onClick={onBack} className="mt-4 bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition-colors">
              Go Back
            </button>
          </div>
        ) : (
          <>
            {/* Popular badge notice */}
            <div className="flex items-center gap-2 mb-6 bg-amber-50 border border-amber-200 rounded-xl p-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <p className="text-amber-700 text-sm font-medium">
                Items with a star badge are our most popular designs this season
              </p>
            </div>

            {/* Design Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDesigns.map((design, index) => (
                <div
                  key={design.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md card-hover cursor-pointer"
                  style={{
                    animationDelay: `${index * 60}ms`,
                    animation: "scaleIn 0.4s ease-out forwards",
                    opacity: 0,
                  }}
                  onClick={() => onSelectDesign(design)}
                  onMouseEnter={() => setHoveredId(design.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-72">
                    <img
                      src={design.image}
                      alt={design.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://placehold.co/400x500/e8c547/1a1a1a?text=${encodeURIComponent(design.name)}`;
                      }}
                    />

                    {/* Popular badge */}
                    {design.popular && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        Popular
                      </div>
                    )}

                    {/* Like button */}
                    <button
                      onClick={(e) => toggleLike(design.id, e)}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          liked.has(design.id)
                            ? "fill-rose-500 text-rose-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>

                    {/* Hover overlay */}
                    {hoveredId === design.id && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center animate-fade-in">
                        <button
                          onClick={() => onSelectDesign(design)}
                          className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-lg"
                        >
                          Select Design
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
                      {design.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">{design.description}</p>

                    {/* Fabric options */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {design.fabric.slice(0, 3).map((f) => (
                        <span key={f} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {f}
                        </span>
                      ))}
                    </div>

                    {/* Color dots */}
                    <div className="flex items-center gap-1 mb-3">
                      {fabricColors.slice(0, 6).map((color, i) => (
                        <div
                          key={color}
                          className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer hover:scale-125 transition-transform"
                          style={{
                            backgroundColor: [
                              "#1e3a5f", "#4a4a4a", "#1a1a1a", "#ffffff",
                              "#1a44a8", "#800020", "#556b2f", "#f5f5dc",
                            ][i],
                          }}
                          title={color}
                        />
                      ))}
                      <span className="text-xs text-gray-400 ml-1">+{fabricColors.length - 6}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-gray-900">
                          ₹{design.price.toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-xs ml-1">onwards</span>
                      </div>
                      <button
                        onClick={() => onSelectDesign(design)}
                        className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
