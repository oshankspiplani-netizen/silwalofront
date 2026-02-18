"use client";
import { useState, useRef } from "react";
import { Gender, ClothingCategory, Design, Measurements, AppStep } from "@/types";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GenderSection from "@/components/GenderSection";
import CategoryNav from "@/components/CategoryNav";
import DesignGallery from "@/components/DesignGallery";
import MeasurementForm from "@/components/MeasurementForm";
import OrderWindow from "@/components/OrderWindow";
import OrderConfirmation from "@/components/OrderConfirmation";

export default function Home() {
  const [step, setStep] = useState<AppStep>("home");
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ClothingCategory | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);
  const [measurements, setMeasurements] = useState<Partial<Measurements>>({});
  const [selectedFabric, setSelectedFabric] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [orderId, setOrderId] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const categorySectionRef = useRef<HTMLDivElement>(null);

  const scrollToCategories = () => {
    categorySectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectGender = (gender: Gender) => {
    setSelectedGender(gender);
    setSelectedCategory(null);
    setSelectedDesign(null);
    setStep("category");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategory = (category: ClothingCategory) => {
    setSelectedCategory(category);
    setSelectedDesign(null);
    setStep("design");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectDesign = (design: Design) => {
    setSelectedDesign(design);
    setStep("measurements");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMeasurementsComplete = (m: Partial<Measurements>, fabric: string, color: string) => {
    setMeasurements(m);
    setSelectedFabric(fabric);
    setSelectedColor(color);
    setStep("order");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOrderPlaced = (id: string) => {
    setOrderId(id);
    setCartCount((c) => c + 1);
    setStep("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartNew = () => {
    setStep("home");
    setSelectedGender(null);
    setSelectedCategory(null);
    setSelectedDesign(null);
    setMeasurements({});
    setSelectedFabric("");
    setSelectedColor("");
    setOrderId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="pt-16">
        {step === "home" && (
          <>
            <HeroSection onExplore={scrollToCategories} />
            <div ref={categorySectionRef}>
              <GenderSection onSelectGender={handleSelectGender} />
            </div>
            <Footer />
          </>
        )}

        {step === "category" && selectedGender && (
          <CategoryNav
            gender={selectedGender}
            onSelectCategory={handleSelectCategory}
            onBack={() => setStep("home")}
          />
        )}

        {step === "design" && selectedGender && selectedCategory && (
          <DesignGallery
            gender={selectedGender}
            category={selectedCategory}
            onSelectDesign={handleSelectDesign}
            onBack={() => setStep("category")}
          />
        )}

        {step === "measurements" && selectedDesign && (
          <MeasurementForm
            design={selectedDesign}
            onComplete={handleMeasurementsComplete}
            onBack={() => setStep("design")}
          />
        )}

        {step === "order" && selectedDesign && (
          <OrderWindow
            design={selectedDesign}
            measurements={measurements}
            fabric={selectedFabric}
            color={selectedColor}
            onBack={() => setStep("measurements")}
            onOrderPlaced={handleOrderPlaced}
          />
        )}

        {step === "confirmation" && selectedDesign && (
          <OrderConfirmation
            orderId={orderId}
            designName={selectedDesign.name}
            totalPrice={selectedDesign.price}
            onStartNew={handleStartNew}
          />
        )}
      </main>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-white">
                Sil<span className="text-amber-400">walo</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed max-w-sm">
              Premium custom tailoring for Men, Women & Children. Every garment is handcrafted with precision to give you the perfect fit.
            </p>
            <div className="flex gap-4 mt-4">
              {["Facebook", "Instagram", "Twitter", "Pinterest"].map((s) => (
                <button key={s} className="text-gray-500 hover:text-amber-400 text-sm transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Collections</h4>
            <ul className="space-y-2 text-sm">
              {["Men's Wear", "Women's Wear", "Children's Wear", "Wedding Collection", "Festive Wear"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-amber-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              {["How to Measure", "Size Guide", "Fabric Guide", "Track Order", "Returns Policy", "Contact Us"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-amber-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm">© 2024 Silwalo. All rights reserved. Crafted with ❤️</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
