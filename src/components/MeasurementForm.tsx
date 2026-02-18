"use client";
import { useState } from "react";
import { Design, Measurements, Gender, ClothingCategory } from "@/types";
import { measurementFieldsByCategory } from "@/data/designs";
import { ArrowLeft, Sparkles, Info, Ruler, ChevronRight } from "lucide-react";
import AISizeEstimator from "./AISizeEstimator";

interface MeasurementFormProps {
  design: Design;
  onComplete: (measurements: Partial<Measurements>, fabric: string, color: string) => void;
  onBack: () => void;
}

const fabricColors = [
  { name: "Navy Blue", hex: "#1e3a5f" },
  { name: "Charcoal Grey", hex: "#4a4a4a" },
  { name: "Jet Black", hex: "#1a1a1a" },
  { name: "Ivory White", hex: "#fffff0" },
  { name: "Royal Blue", hex: "#1a44a8" },
  { name: "Maroon", hex: "#800020" },
  { name: "Olive Green", hex: "#556b2f" },
  { name: "Beige", hex: "#f5f5dc" },
  { name: "Burgundy", hex: "#800020" },
  { name: "Teal", hex: "#008080" },
  { name: "Mustard", hex: "#ffdb58" },
  { name: "Dusty Rose", hex: "#dcae96" },
];

const measurementMeta: Record<string, { label: string; placeholder: string; help: string; icon?: string }> = {
  chest: { label: "Chest", placeholder: "e.g. 96", help: "Measure around the fullest part of your chest", icon: "📏" },
  bust: { label: "Bust", placeholder: "e.g. 90", help: "Measure around the fullest part of your bust", icon: "📏" },
  waist: { label: "Waist", placeholder: "e.g. 76", help: "Measure around your natural waistline", icon: "📏" },
  hip: { label: "Hip", placeholder: "e.g. 98", help: "Measure around the widest part of your hips", icon: "📏" },
  shoulder: { label: "Shoulder Width", placeholder: "e.g. 44", help: "Measure from shoulder tip to shoulder tip", icon: "📐" },
  sleeveLength: { label: "Sleeve Length", placeholder: "e.g. 60", help: "From shoulder tip to wrist", icon: "📏" },
  neck: { label: "Neck", placeholder: "e.g. 38", help: "Measure around the base of your neck", icon: "📏" },
  neckDepth: { label: "Neck Depth", placeholder: "e.g. 8", help: "Depth of the neckline", icon: "📐" },
  shirtLength: { label: "Shirt/Top Length", placeholder: "e.g. 72", help: "From shoulder to desired hem length", icon: "📏" },
  backLength: { label: "Back Length", placeholder: "e.g. 42", help: "From back of neck to natural waist", icon: "📏" },
  frontLength: { label: "Front Length", placeholder: "e.g. 40", help: "From shoulder to hem at front", icon: "📏" },
  bicep: { label: "Bicep", placeholder: "e.g. 34", help: "Around the fullest part of your upper arm", icon: "📏" },
  wrist: { label: "Wrist", placeholder: "e.g. 17", help: "Around your wrist", icon: "📏" },
  armhole: { label: "Armhole", placeholder: "e.g. 42", help: "Around the armhole opening", icon: "📐" },
  inseam: { label: "Inseam", placeholder: "e.g. 78", help: "From crotch to ankle (inner leg)", icon: "📏" },
  outseam: { label: "Outseam", placeholder: "e.g. 102", help: "From waist to ankle (outer leg)", icon: "📏" },
  thigh: { label: "Thigh", placeholder: "e.g. 58", help: "Around the fullest part of your thigh", icon: "📏" },
  knee: { label: "Knee", placeholder: "e.g. 38", help: "Around the knee", icon: "📏" },
  ankle: { label: "Ankle", placeholder: "e.g. 26", help: "Around the ankle", icon: "📏" },
  crotch: { label: "Crotch Depth", placeholder: "e.g. 28", help: "From waist to crotch while seated", icon: "📐" },
};

export default function MeasurementForm({ design, onComplete, onBack }: MeasurementFormProps) {
  const [measurements, setMeasurements] = useState<Partial<Measurements>>({
    unit: "cm",
    fitPreference: "regular",
  });
  const [selectedFabric, setSelectedFabric] = useState(design.fabric[0]);
  const [selectedColor, setSelectedColor] = useState(fabricColors[0].name);
  const [showAI, setShowAI] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [aiUsed, setAiUsed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const requiredFields = measurementFieldsByCategory[design.category] || [];

  const handleChange = (field: keyof Measurements, value: string) => {
    setMeasurements((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleAIComplete = (aiMeasurements: Partial<Measurements>) => {
    setMeasurements((prev) => ({ ...prev, ...aiMeasurements }));
    setAiUsed(true);
    setShowAI(false);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    requiredFields.forEach((field) => {
      const val = measurements[field as keyof Measurements];
      if (!val || val === "") {
        newErrors[field] = "Required";
      } else if (isNaN(parseFloat(val as string)) || parseFloat(val as string) <= 0) {
        newErrors[field] = "Enter a valid measurement";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onComplete(measurements, selectedFabric, selectedColor);
    } else {
      // Scroll to first error
      const firstErrorEl = document.querySelector(".field-error");
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showAI && (
        <AISizeEstimator
          gender={design.gender}
          onEstimationComplete={handleAIComplete}
          onClose={() => setShowAI(false)}
        />
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4 px-4 sticky top-16 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back to designs</span>
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900">Take Measurements</h2>
            <p className="text-gray-500 text-xs">For: {design.name}</p>
          </div>
          {/* Design thumbnail */}
          <img
            src={design.image}
            alt={design.name}
            className="w-12 h-16 object-cover rounded-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* AI Banner */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 mb-8 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <h3 className="font-bold text-lg">AI-Powered Size Estimation</h3>
                </div>
                <p className="text-purple-200 text-sm leading-relaxed">
                  {aiUsed
                    ? "✅ AI measurements applied! Review and adjust below if needed."
                    : "Skip manual measurements! Our AI estimates your perfect fit using just your height, weight, and body type."}
                </p>
              </div>
              <button
                onClick={() => setShowAI(true)}
                className="flex-shrink-0 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-4 py-2 rounded-xl text-sm transition-colors whitespace-nowrap"
              >
                {aiUsed ? "Re-estimate" : "Try AI"}
              </button>
            </div>
          </div>
        </div>

        {/* Unit selector */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ruler className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-gray-800">Measurement Unit</h3>
            </div>
            <div className="flex rounded-xl overflow-hidden border border-gray-200">
              {["cm", "inches"].map((unit) => (
                <button
                  key={unit}
                  onClick={() => handleChange("unit", unit as "cm" | "inches")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    measurements.unit === unit
                      ? "bg-amber-500 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-2">
            All measurements below are in {measurements.unit === "cm" ? "centimeters" : "inches"}.
          </p>
        </div>

        {/* Measurement grid */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg mb-1">Body Measurements</h3>
          <p className="text-gray-500 text-sm mb-6">
            Fields marked with <span className="text-red-500">*</span> are required.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {requiredFields.map((field) => {
              const meta = measurementMeta[field];
              if (!meta) return null;
              const val = measurements[field as keyof Measurements] as string || "";
              const err = errors[field];

              return (
                <div key={field} className={err ? "field-error" : ""}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {meta.label}
                    <span className="text-red-500 ml-1">*</span>
                    <span className="text-gray-400 font-normal ml-2 text-xs">({measurements.unit})</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={val}
                      onChange={(e) => handleChange(field as keyof Measurements, e.target.value)}
                      placeholder={meta.placeholder}
                      className={`w-full border rounded-xl px-4 py-3 text-sm pr-10 transition-all ${
                        err
                          ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                          : "border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                      }`}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3.5 text-gray-400 hover:text-amber-500 transition-colors"
                      onMouseEnter={() => setActiveTooltip(field)}
                      onMouseLeave={() => setActiveTooltip(null)}
                    >
                      <Info className="w-4 h-4" />
                    </button>
                    {activeTooltip === field && (
                      <div className="absolute right-0 top-full mt-2 z-10 bg-gray-900 text-white text-xs rounded-xl p-3 w-52 shadow-lg">
                        <div className="font-medium mb-1">{meta.label}</div>
                        {meta.help}
                        <div className="absolute -top-1.5 right-4 w-3 h-3 bg-gray-900 rotate-45" />
                      </div>
                    )}
                  </div>
                  {err && <p className="text-red-500 text-xs mt-1">{err}</p>}
                  {!err && val && (
                    <p className="text-green-600 text-xs mt-1">✓ {meta.help}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional measurements */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg mb-4">Additional Measurements (Optional)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Height ({measurements.unit})</label>
              <input
                type="number"
                value={measurements.height || ""}
                onChange={(e) => handleChange("height", e.target.value)}
                placeholder="e.g. 175"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Weight (kg)</label>
              <input
                type="number"
                value={measurements.weight || ""}
                onChange={(e) => handleChange("weight", e.target.value)}
                placeholder="e.g. 65"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>
          </div>

          {/* Fit preference */}
          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700 mb-3">Fit Preference</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "slim", label: "Slim Fit", desc: "Close fitted" },
                { value: "regular", label: "Regular Fit", desc: "Classic fit" },
                { value: "loose", label: "Loose Fit", desc: "Relaxed & comfy" },
              ].map((fit) => (
                <button
                  key={fit.value}
                  onClick={() => handleChange("fitPreference", fit.value as "slim" | "regular" | "loose")}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${
                    measurements.fitPreference === fit.value
                      ? "border-amber-500 bg-amber-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold text-sm text-gray-800">{fit.label}</div>
                  <div className="text-xs text-gray-500">{fit.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fabric & Color */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg mb-4">Fabric & Color</h3>

          {/* Fabric type */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Fabric</label>
            <div className="flex flex-wrap gap-2">
              {design.fabric.map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFabric(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    selectedFabric === f
                      ? "bg-amber-500 border-amber-500 text-white"
                      : "border-gray-300 text-gray-700 hover:border-amber-300"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Color selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Color: <span className="text-amber-600 font-semibold">{selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {fabricColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  className={`w-10 h-10 rounded-full border-4 transition-all hover:scale-110 ${
                    selectedColor === color.name
                      ? "border-amber-500 scale-110 shadow-lg"
                      : "border-transparent shadow-md"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* How to measure guide */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-blue-800">How to Take Measurements</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-700">
            {[
              "Use a soft measuring tape",
              "Keep tape snug but not tight",
              "Measure in your undergarments",
              "Stand straight and relaxed",
              "Have someone help for accuracy",
              "Add 2-3 cm for comfort if needed",
            ].map((tip) => (
              <div key={tip} className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-xs flex-shrink-0">✓</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-2xl text-lg transition-all hover:shadow-xl hover:shadow-amber-500/30 flex items-center justify-center gap-3"
        >
          Proceed to Order
          <ChevronRight className="w-5 h-5" />
        </button>
        <p className="text-center text-gray-500 text-sm mt-3">
          You can review your order before confirming
        </p>
      </div>
    </div>
  );
}
