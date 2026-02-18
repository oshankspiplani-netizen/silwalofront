"use client";
import { useState } from "react";
import { Sparkles, ChevronRight, Info, Loader2, CheckCircle } from "lucide-react";
import { AIEstimationInput, Measurements, Gender } from "@/types";

interface AISizeEstimatorProps {
  gender: Gender;
  onEstimationComplete: (measurements: Partial<Measurements>) => void;
  onClose: () => void;
}

// AI estimation logic based on height, weight, and body type
function estimateMeasurements(input: AIEstimationInput): Partial<Measurements> {
  const heightCm = parseFloat(input.height);
  const weightKg = parseFloat(input.weight);
  const age = parseInt(input.age);

  if (!heightCm || !weightKg) return {};

  const bmi = weightKg / Math.pow(heightCm / 100, 2);

  // Base multipliers from body type
  const bodyMultipliers = {
    slim: 0.92,
    athletic: 0.98,
    average: 1.0,
    heavy: 1.12,
  };
  const bm = bodyMultipliers[input.bodyType];

  // Fit preference adjustments (in cm)
  const fitAdjust = {
    slim: -2,
    regular: 0,
    loose: 3,
  };
  const fa = fitAdjust[input.fitPreference];

  // Age adjustment factor (children are proportionally different)
  const isChild = age < 14;

  // Gender-specific proportions
  const isMen = input.gender === "men";
  const isWomen = input.gender === "women";

  // Core calculations
  const chest = Math.round(heightCm * (isMen ? 0.53 : 0.54) * bm + fa);
  const bust = Math.round(heightCm * 0.54 * bm + fa);
  const waist = Math.round(heightCm * (isMen ? 0.44 : 0.42) * bm + fa);
  const hip = Math.round(heightCm * (isWomen ? 0.55 : 0.52) * bm + fa);
  const shoulder = Math.round(heightCm * (isMen ? 0.245 : 0.228) * bm);
  const neck = Math.round(heightCm * (isMen ? 0.205 : 0.188) * bm);
  const sleeveLength = Math.round(heightCm * (isMen ? 0.345 : 0.318) * bm);
  const bicep = Math.round(heightCm * 0.175 * bm);
  const wrist = Math.round(heightCm * 0.1 * bm);
  const backLength = Math.round(heightCm * (isMen ? 0.25 : 0.235) * bm);
  const shirtLength = Math.round(heightCm * (isMen ? 0.415 : 0.385) * bm);
  const frontLength = Math.round(heightCm * 0.37 * bm);
  const inseam = Math.round(heightCm * (isChild ? 0.38 : 0.46) * bm);
  const outseam = Math.round(heightCm * (isChild ? 0.55 : 0.62) * bm);
  const thigh = Math.round(heightCm * 0.32 * bm);
  const knee = Math.round(heightCm * 0.21 * bm);
  const ankle = Math.round(heightCm * 0.12 * bm);
  const crotch = Math.round(heightCm * 0.155 * bm);
  const armhole = Math.round(heightCm * 0.22 * bm);
  const neckDepth = Math.round(heightCm * 0.055 * bm);

  return {
    height: input.height,
    weight: input.weight,
    chest: chest.toString(),
    bust: bust.toString(),
    waist: waist.toString(),
    hip: hip.toString(),
    shoulder: shoulder.toString(),
    neck: neck.toString(),
    sleeveLength: sleeveLength.toString(),
    bicep: bicep.toString(),
    wrist: wrist.toString(),
    backLength: backLength.toString(),
    shirtLength: shirtLength.toString(),
    frontLength: frontLength.toString(),
    inseam: inseam.toString(),
    outseam: outseam.toString(),
    thigh: thigh.toString(),
    knee: knee.toString(),
    ankle: ankle.toString(),
    crotch: crotch.toString(),
    armhole: armhole.toString(),
    neckDepth: neckDepth.toString(),
    fitPreference: input.fitPreference,
    unit: "cm",
  };
}

const steps = ["Basic Info", "Body Type", "Fit Preference", "Results"];

export default function AISizeEstimator({ gender, onEstimationComplete, onClose }: AISizeEstimatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isEstimating, setIsEstimating] = useState(false);
  const [estimated, setEstimated] = useState<Partial<Measurements> | null>(null);

  const [input, setInput] = useState<AIEstimationInput>({
    height: "",
    weight: "",
    gender,
    age: "",
    bodyType: "average",
    fitPreference: "regular",
  });

  const handleNext = async () => {
    if (currentStep === 2) {
      setIsEstimating(true);
      // Simulate AI processing delay
      await new Promise((r) => setTimeout(r, 2000));
      const result = estimateMeasurements(input);
      setEstimated(result);
      setIsEstimating(false);
      setCurrentStep(3);
    } else {
      setCurrentStep((s) => s + 1);
    }
  };

  const isStepValid = () => {
    if (currentStep === 0) return input.height && input.weight && input.age;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-1">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <h2 className="text-xl font-bold">AI Size Estimator</h2>
          </div>
          <p className="text-purple-200 text-sm">
            Get accurate measurements in seconds using AI-powered estimation
          </p>

          {/* Progress steps */}
          <div className="flex items-center gap-2 mt-4">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < currentStep
                      ? "bg-green-400 text-white"
                      : i === currentStep
                      ? "bg-yellow-400 text-gray-900"
                      : "bg-white/20 text-white/60"
                  }`}
                >
                  {i < currentStep ? "✓" : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 ${i < currentStep ? "bg-green-400" : "bg-white/20"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Step 0 - Basic Info */}
          {currentStep === 0 && (
            <div className="animate-fade-in space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg">Tell us about yourself</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Height (cm)</label>
                  <input
                    type="number"
                    placeholder="e.g. 175"
                    value={input.height}
                    onChange={(e) => setInput((p) => ({ ...p, height: e.target.value }))}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Weight (kg)</label>
                  <input
                    type="number"
                    placeholder="e.g. 70"
                    value={input.weight}
                    onChange={(e) => setInput((p) => ({ ...p, weight: e.target.value }))}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Age</label>
                <input
                  type="number"
                  placeholder="Your age"
                  value={input.age}
                  onChange={(e) => setInput((p) => ({ ...p, age: e.target.value }))}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />
              </div>
              <div className="flex items-start gap-2 bg-blue-50 rounded-xl p-3">
                <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <p className="text-blue-700 text-xs">
                  This information is used only to estimate your measurements and is not stored anywhere.
                </p>
              </div>
            </div>
          )}

          {/* Step 1 - Body Type */}
          {currentStep === 1 && (
            <div className="animate-fade-in space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg">What is your body type?</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "slim", label: "Slim", icon: "🏃", desc: "Lean and slender build" },
                  { value: "athletic", label: "Athletic", icon: "💪", desc: "Toned and muscular" },
                  { value: "average", label: "Average", icon: "🧍", desc: "Proportional build" },
                  { value: "heavy", label: "Heavy Set", icon: "🏋️", desc: "Larger, fuller build" },
                ].map((bt) => (
                  <button
                    key={bt.value}
                    onClick={() => setInput((p) => ({ ...p, bodyType: bt.value as AIEstimationInput["bodyType"] }))}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      input.bodyType === bt.value
                        ? "border-amber-500 bg-amber-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="text-2xl mb-1">{bt.icon}</div>
                    <div className="font-semibold text-gray-900 text-sm">{bt.label}</div>
                    <div className="text-gray-500 text-xs">{bt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 - Fit Preference */}
          {currentStep === 2 && (
            <div className="animate-fade-in space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg">How do you prefer your clothes to fit?</h3>
              <div className="space-y-3">
                {[
                  {
                    value: "slim",
                    label: "Slim Fit",
                    icon: "👔",
                    desc: "Close to the body, sharp and modern look",
                  },
                  {
                    value: "regular",
                    label: "Regular Fit",
                    icon: "🧥",
                    desc: "Classic fit — not too tight, not too loose",
                  },
                  {
                    value: "loose",
                    label: "Loose / Relaxed Fit",
                    icon: "👕",
                    desc: "Comfortable, easy movement, casual style",
                  },
                ].map((fit) => (
                  <button
                    key={fit.value}
                    onClick={() =>
                      setInput((p) => ({ ...p, fitPreference: fit.value as AIEstimationInput["fitPreference"] }))
                    }
                    className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-4 ${
                      input.fitPreference === fit.value
                        ? "border-amber-500 bg-amber-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-3xl">{fit.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-900">{fit.label}</div>
                      <div className="text-gray-500 text-sm">{fit.desc}</div>
                    </div>
                    {input.fitPreference === fit.value && (
                      <CheckCircle className="w-5 h-5 text-amber-500 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3 - Results */}
          {currentStep === 3 && estimated && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="font-semibold text-gray-800 text-lg">AI Estimation Complete!</h3>
              </div>
              <p className="text-gray-500 text-sm mb-4">
                Review your estimated measurements below. You can adjust these in the form.
              </p>
              <div className="grid grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
                {Object.entries(estimated)
                  .filter(([k, v]) => v && !["fitPreference", "unit"].includes(k))
                  .map(([key, value]) => (
                    <div key={key} className="bg-gray-50 rounded-xl p-2 text-center">
                      <div className="text-xs text-gray-500 capitalize mb-0.5">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                      <div className="font-bold text-gray-900 text-sm">{value} cm</div>
                    </div>
                  ))}
              </div>
              <div className="mt-4 bg-amber-50 rounded-xl p-3 text-amber-700 text-xs flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
                <p>
                  These are AI-estimated values. For best results, verify measurements with a tape. You can adjust all values in the next step.
                </p>
              </div>
            </div>
          )}

          {/* Loading state */}
          {isEstimating && (
            <div className="flex flex-col items-center justify-center py-10 gap-4">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-purple-600 animate-spin" />
                <Sparkles className="w-5 h-5 text-yellow-400 absolute -top-1 -right-1" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-800">AI is calculating your measurements...</p>
                <p className="text-gray-500 text-sm mt-1">Analyzing body proportions</p>
              </div>
            </div>
          )}

          {/* Actions */}
          {!isEstimating && (
            <div className="flex gap-3 mt-6">
              {currentStep > 0 && currentStep < 3 && (
                <button
                  onClick={() => setCurrentStep((s) => s - 1)}
                  className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
              )}
              {currentStep < 3 ? (
                <button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentStep === 2 ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Estimate Now
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              ) : (
                <div className="flex gap-3 w-full">
                  <button
                    onClick={onClose}
                    className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (estimated) onEstimationComplete(estimated);
                    }}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors"
                  >
                    Use These Measurements
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Close button for step 0 */}
          {currentStep === 0 && (
            <button
              onClick={onClose}
              className="w-full mt-2 text-gray-400 hover:text-gray-600 text-sm transition-colors py-1"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
