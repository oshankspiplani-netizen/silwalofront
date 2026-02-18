"use client";
import { ChevronDown, Star, Award, Scissors } from "lucide-react";

interface HeroSectionProps {
  onExplore: () => void;
}

export default function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen hero-gradient flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full border-2 border-amber-400 animate-spin" style={{ animationDuration: "30s" }} />
        <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full border border-amber-400 animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-amber-400/30" />
      </div>

      {/* Decorative scissors */}
      <div className="absolute top-32 right-10 md:right-32 opacity-20 rotate-45">
        <Scissors className="w-24 h-24 text-amber-400" />
      </div>
      <div className="absolute bottom-32 left-10 md:left-32 opacity-20 -rotate-12">
        <Scissors className="w-16 h-16 text-amber-400" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          Premium Custom Tailoring Since 2010
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Sil<span className="text-amber-400">walo</span>
        </h1>
        <p className="text-xl md:text-2xl text-blue-200 mb-3 font-light">
          Crafted to Fit. Made for You.
        </p>
        <p className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Experience the art of custom tailoring with AI-powered measurements.
          Perfect fit guaranteed for Men, Women, and Children.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <button
            onClick={onExplore}
            className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-1 text-lg"
          >
            Start Customizing
          </button>
          <button className="border-2 border-white/30 hover:border-amber-400 text-white hover:text-amber-400 font-semibold px-8 py-4 rounded-xl transition-all duration-300 text-lg">
            View Gallery
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "10,000+", label: "Happy Customers" },
            { value: "500+", label: "Designs Available" },
            { value: "99%", label: "Satisfaction Rate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
              <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs">Scroll to explore</span>
        <ChevronDown className="w-5 h-5" />
      </div>

      {/* Trust badges */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-sm py-3">
        <div className="flex items-center justify-center gap-8 text-white/60 text-xs flex-wrap px-4">
          <span className="flex items-center gap-1"><Award className="w-4 h-4 text-amber-400" /> Award Winning Tailors</span>
          <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-400" /> 4.9/5 Rating</span>
          <span className="flex items-center gap-1"><Scissors className="w-4 h-4 text-amber-400" /> Hand-crafted Quality</span>
        </div>
      </div>
    </section>
  );
}
