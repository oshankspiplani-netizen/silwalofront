"use client";
import { useState } from "react";
import { Scissors, ShoppingBag, Menu, X, Phone } from "lucide-react";

interface NavbarProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export default function Navbar({ cartCount = 0, onCartClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 p-2 rounded-lg">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">
                Sil<span className="text-amber-500">walo</span>
              </span>
              <p className="text-xs text-gray-500 leading-none -mt-1">Custom Tailoring</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#men" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">Men</a>
            <a href="#women" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">Women</a>
            <a href="#children" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">Children</a>
            <a href="#about" className="text-gray-600 hover:text-amber-600 font-medium transition-colors">About</a>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+1234567890"
              className="hidden md:flex items-center gap-2 text-sm text-gray-600 hover:text-amber-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+1 234 567 890</span>
            </a>
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-fade-in">
            <div className="flex flex-col gap-3">
              {["Men", "Women", "Children", "About"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-amber-600 font-medium py-1 px-2 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
