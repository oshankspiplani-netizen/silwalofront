"use client";
import { useEffect, useState } from "react";
import { CheckCircle, Package, Scissors, Truck, Home, Download } from "lucide-react";

interface OrderConfirmationProps {
  orderId: string;
  designName: string;
  totalPrice: number;
  onStartNew: () => void;
}

const steps = [
  { icon: <CheckCircle className="w-5 h-5" />, label: "Order Confirmed", desc: "We've received your order" },
  { icon: <Scissors className="w-5 h-5" />, label: "Tailoring Begins", desc: "Our master tailors start work" },
  { icon: <Package className="w-5 h-5" />, label: "Quality Check", desc: "Inspected for perfect fit" },
  { icon: <Truck className="w-5 h-5" />, label: "Out for Delivery", desc: "On its way to you" },
];

export default function OrderConfirmation({ orderId, designName, totalPrice, onStartNew }: OrderConfirmationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [confettiActive, setConfettiActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setConfettiActive(false), 4000);
    const stepTimer = setInterval(() => {
      setCurrentStep((s) => {
        if (s < 1) return s + 1;
        clearInterval(stepTimer);
        return s;
      });
    }, 800);
    return () => {
      clearTimeout(timer);
      clearInterval(stepTimer);
    };
  }, []);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 12);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Confetti particles */}
      {confettiActive && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ["#c5a028", "#4ade80", "#60a5fa", "#f472b6", "#a78bfa"][i % 5],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.5 + Math.random() * 1}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-2xl w-full">
        {/* Success header */}
        <div className="text-center mb-8 animate-scale-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gold">
            <CheckCircle className="w-14 h-14 text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Placed! 🎉</h1>
          <p className="text-gray-600 text-lg">Your custom garment is now in expert hands.</p>
        </div>

        {/* Order card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-6">
          {/* Order details header */}
          <div className="bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-5 text-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-amber-100 text-sm font-medium">Order Reference</p>
                <p className="text-2xl font-bold tracking-wider font-mono">{orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-amber-100 text-sm">Total Paid</p>
                <p className="text-2xl font-bold">₹{totalPrice.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Order info */}
            <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
              <div>
                <p className="text-gray-500 text-sm">Item</p>
                <p className="font-semibold text-gray-900">{designName}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Estimated Delivery</p>
                <p className="font-semibold text-gray-900">
                  {estimatedDelivery.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Order Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date().toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Status</p>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-sm font-semibold px-2 py-0.5 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Confirmed
                </span>
              </div>
            </div>

            {/* Progress tracker */}
            <h4 className="font-bold text-gray-800 mb-4">Order Progress</h4>
            <div className="space-y-3">
              {steps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                      i <= currentStep
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div
                      className={`font-semibold text-sm ${
                        i <= currentStep ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </div>
                    <div className="text-gray-500 text-xs">{step.desc}</div>
                  </div>
                  {i <= currentStep && (
                    <span className="text-green-500 text-sm font-medium">
                      {i === 0 ? "✓ Done" : i === currentStep ? "In Progress" : ""}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What's next */}
        <div className="bg-blue-50 rounded-2xl p-5 mb-6 border border-blue-100">
          <h4 className="font-bold text-blue-800 mb-3">What happens next?</h4>
          <ul className="space-y-2 text-sm text-blue-700">
            <li className="flex items-start gap-2">
              <span className="font-bold">1.</span>
              You'll receive an email confirmation with your order details.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">2.</span>
              Our tailoring team will begin crafting your garment with care.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">3.</span>
              You'll get SMS/email updates at each stage.
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">4.</span>
              Your order will be delivered to your doorstep by{" "}
              {estimatedDelivery.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}.
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => window.print()}
            className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:border-amber-400 hover:text-amber-600 transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Receipt
          </button>
          <button
            onClick={onStartNew}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Order Another Garment
          </button>
        </div>

        {/* Support */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Need help? Contact us at{" "}
          <a href="mailto:support@silwalo.com" className="text-amber-600 hover:underline">
            support@silwalo.com
          </a>{" "}
          or call{" "}
          <a href="tel:+1234567890" className="text-amber-600 hover:underline">
            +1 234 567 890
          </a>
        </p>
      </div>
    </div>
  );
}
