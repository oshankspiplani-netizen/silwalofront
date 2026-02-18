"use client";
import { useState } from "react";
import { Design, Measurements, CustomerDetails } from "@/types";
import { ArrowLeft, CheckCircle, Package, Truck, Scissors, Clock, CreditCard, Wallet, AlertCircle } from "lucide-react";

interface OrderWindowProps {
  design: Design;
  measurements: Partial<Measurements>;
  fabric: string;
  color: string;
  onBack: () => void;
  onOrderPlaced: (orderId: string) => void;
}

const measurementLabels: Record<string, string> = {
  chest: "Chest", bust: "Bust", waist: "Waist", hip: "Hip",
  shoulder: "Shoulder", sleeveLength: "Sleeve Length", neck: "Neck",
  shirtLength: "Length", inseam: "Inseam", thigh: "Thigh",
  knee: "Knee", ankle: "Ankle", backLength: "Back Length",
  bicep: "Bicep", wrist: "Wrist", armhole: "Armhole",
  neckDepth: "Neck Depth", frontLength: "Front Length",
  outseam: "Outseam", crotch: "Crotch", height: "Height", weight: "Weight",
};

const DELIVERY_OPTIONS = [
  { id: "standard", label: "Standard Delivery", days: "10-14 Business Days", price: 0, icon: "📦" },
  { id: "express", label: "Express Delivery", days: "5-7 Business Days", price: 500, icon: "⚡" },
  { id: "premium", label: "Premium Rush", days: "3-5 Business Days", price: 1200, icon: "🚀" },
];

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: <CreditCard className="w-5 h-5" /> },
  { id: "upi", label: "UPI / Net Banking", icon: <Wallet className="w-5 h-5" /> },
  { id: "cod", label: "Cash on Delivery", icon: <Package className="w-5 h-5" /> },
];

function generateOrderId(): string {
  return "SLW" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
}

export default function OrderWindow({
  design,
  measurements,
  fabric,
  color,
  onBack,
  onOrderPlaced,
}: OrderWindowProps) {
  const [step, setStep] = useState<"review" | "customer" | "payment">("review");
  const [delivery, setDelivery] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isPlacing, setIsPlacing] = useState(false);

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "", email: "", phone: "", address: "", city: "", country: "India",
  });
  const [customerErrors, setCustomerErrors] = useState<Partial<CustomerDetails>>({});

  const deliveryOption = DELIVERY_OPTIONS.find((d) => d.id === delivery)!;
  const deliveryPrice = deliveryOption.price;
  const subtotal = design.price * quantity;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax + deliveryPrice;

  const measurementEntries = Object.entries(measurements).filter(
    ([k, v]) => v && !["fitPreference", "unit"].includes(k) && measurementLabels[k]
  );

  const validateCustomer = () => {
    const errs: Partial<CustomerDetails> = {};
    if (!customer.name.trim()) errs.name = "Required";
    if (!customer.email.trim() || !/\S+@\S+\.\S+/.test(customer.email)) errs.email = "Valid email required";
    if (!customer.phone.trim() || customer.phone.length < 10) errs.phone = "Valid phone required";
    if (!customer.address.trim()) errs.address = "Required";
    if (!customer.city.trim()) errs.city = "Required";
    setCustomerErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    setIsPlacing(true);
    await new Promise((r) => setTimeout(r, 2000)); // Simulate API call
    const orderId = generateOrderId();
    setIsPlacing(false);
    onOrderPlaced(orderId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4 px-4 sticky top-16 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <h2 className="text-lg font-bold text-gray-900">Place Your Order</h2>

          {/* Step indicator */}
          <div className="ml-auto flex items-center gap-2">
            {(["review", "customer", "payment"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === s ? "bg-amber-500 text-white" : i < ["review", "customer", "payment"].indexOf(step) ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {i < ["review", "customer", "payment"].indexOf(step) ? "✓" : i + 1}
                </div>
                {i < 2 && <div className={`w-8 h-0.5 ${i < ["review", "customer", "payment"].indexOf(step) ? "bg-green-400" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step: Review Order */}
            {step === "review" && (
              <>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
                  <div className="flex items-center gap-4 p-6 border-b border-gray-100">
                    <img
                      src={design.image}
                      alt={design.name}
                      className="w-20 h-24 object-cover rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/80x96/e8c547/1a1a1a?text=${encodeURIComponent(design.name)}`;
                      }}
                    />
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{design.name}</h3>
                      <p className="text-gray-500 text-sm mb-2">{design.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full font-medium">Fabric: {fabric}</span>
                        <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full font-medium">Color: {color}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <span className="font-medium text-gray-700">Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-amber-400 hover:text-amber-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="font-bold text-gray-900 w-6 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-amber-400 hover:text-amber-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Measurements summary */}
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-amber-500" />
                      Your Measurements ({measurements.unit || "cm"})
                    </h4>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {measurementEntries.map(([k, v]) => (
                        <div key={k} className="bg-gray-50 rounded-xl p-2 text-center">
                          <div className="text-xs text-gray-500">{measurementLabels[k] || k}</div>
                          <div className="font-bold text-gray-900 text-sm">{v as string}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Fit: <span className="text-gray-600 capitalize">{measurements.fitPreference || "regular"}</span>
                    </p>
                  </div>

                  {/* Special Instructions */}
                  <div className="px-6 py-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions (Optional)</label>
                    <textarea
                      rows={3}
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="e.g. Add a breast pocket, custom button style, embroidery details..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm resize-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Delivery Options */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-amber-500" />
                    Delivery Options
                  </h4>
                  <div className="space-y-3">
                    {DELIVERY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setDelivery(opt.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                          delivery === opt.id
                            ? "border-amber-500 bg-amber-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{opt.icon}</span>
                          <div className="text-left">
                            <div className="font-semibold text-gray-900">{opt.label}</div>
                            <div className="text-gray-500 text-sm flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {opt.days}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          {opt.price === 0 ? (
                            <span className="text-green-600 font-bold">FREE</span>
                          ) : (
                            <span className="font-bold text-gray-900">+₹{opt.price}</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setStep("customer")}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-2xl text-lg transition-all hover:shadow-xl hover:shadow-amber-500/30"
                >
                  Continue to Delivery Details →
                </button>
              </>
            )}

            {/* Step: Customer Details */}
            {step === "customer" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-fade-in">
                <h3 className="font-bold text-gray-900 text-xl mb-6">Delivery Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { field: "name", label: "Full Name", placeholder: "John Doe", type: "text" },
                    { field: "email", label: "Email Address", placeholder: "john@example.com", type: "email" },
                    { field: "phone", label: "Phone Number", placeholder: "+91 98765 43210", type: "tel" },
                    { field: "city", label: "City", placeholder: "Mumbai", type: "text" },
                  ].map(({ field, label, placeholder, type }) => (
                    <div key={field}>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {label} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type={type}
                        value={customer[field as keyof CustomerDetails]}
                        onChange={(e) => {
                          setCustomer((p) => ({ ...p, [field]: e.target.value }));
                          if (customerErrors[field as keyof CustomerDetails]) {
                            setCustomerErrors((p) => { const n = { ...p }; delete n[field as keyof CustomerDetails]; return n; });
                          }
                        }}
                        placeholder={placeholder}
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all ${
                          customerErrors[field as keyof CustomerDetails]
                            ? "border-red-400 bg-red-50 focus:border-red-400"
                            : "border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                        }`}
                      />
                      {customerErrors[field as keyof CustomerDetails] && (
                        <p className="text-red-500 text-xs mt-1">{customerErrors[field as keyof CustomerDetails]}</p>
                      )}
                    </div>
                  ))}

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={customer.address}
                      onChange={(e) => {
                        setCustomer((p) => ({ ...p, address: e.target.value }));
                        if (customerErrors.address) setCustomerErrors((p) => { const n = { ...p }; delete n.address; return n; });
                      }}
                      placeholder="House no., Street, Area..."
                      className={`w-full border rounded-xl px-4 py-3 text-sm resize-none focus:outline-none transition-all ${
                        customerErrors.address
                          ? "border-red-400 bg-red-50"
                          : "border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                      }`}
                    />
                    {customerErrors.address && <p className="text-red-500 text-xs mt-1">{customerErrors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                    <select
                      value={customer.country}
                      onChange={(e) => setCustomer((p) => ({ ...p, country: e.target.value }))}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none"
                    >
                      {["India", "Pakistan", "Bangladesh", "Sri Lanka", "Nepal", "UAE", "UK", "USA", "Other"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep("review")}
                    className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => { if (validateCustomer()) setStep("payment"); }}
                    className="flex-2 flex-grow bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl transition-colors"
                  >
                    Continue to Payment →
                  </button>
                </div>
              </div>
            )}

            {/* Step: Payment */}
            {step === "payment" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-fade-in">
                <h3 className="font-bold text-gray-900 text-xl mb-6">Payment Method</h3>
                <div className="space-y-3 mb-6">
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === pm.id
                          ? "border-amber-500 bg-amber-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${paymentMethod === pm.id ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                        {pm.icon}
                      </div>
                      <span className="font-semibold text-gray-900">{pm.label}</span>
                      {paymentMethod === pm.id && <CheckCircle className="w-5 h-5 text-amber-500 ml-auto" />}
                    </button>
                  ))}
                </div>

                {/* Card details (placeholder) */}
                {paymentMethod === "card" && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-xl mb-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">Card Number</label>
                      <input type="text" placeholder="1234 5678 9012 3456" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none" maxLength={19} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">CVV</label>
                        <input type="text" placeholder="123" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none" maxLength={4} />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="p-4 bg-gray-50 rounded-xl mb-4">
                    <label className="text-sm font-medium text-gray-700 block mb-1">UPI ID</label>
                    <input type="text" placeholder="yourname@upi" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none" />
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <div className="flex items-start gap-2 p-4 bg-yellow-50 rounded-xl mb-4 border border-yellow-200">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <p className="text-yellow-700 text-sm">
                      A ₹200 COD handling fee applies. Please keep exact change ready at delivery.
                    </p>
                  </div>
                )}

                {/* Security notice */}
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-6">
                  <span>🔒</span>
                  <span>Your payment information is secured with 256-bit SSL encryption</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("customer")}
                    className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isPlacing}
                    className="flex-grow-2 flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all hover:shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isPlacing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Place Order · ₹{total.toLocaleString()}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-36">
              <h4 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h4>

              <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
                <img
                  src={design.image}
                  alt={design.name}
                  className="w-14 h-16 object-cover rounded-xl"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/56x64/e8c547/1a1a1a?text=D"; }}
                />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{design.name}</p>
                  <p className="text-gray-500 text-xs">{fabric} · {color}</p>
                  <p className="text-gray-500 text-xs">Qty: {quantity}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({quantity}x)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>GST (5%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Delivery</span>
                  <span className={deliveryPrice === 0 ? "text-green-600 font-medium" : ""}>
                    {deliveryPrice === 0 ? "FREE" : `₹${deliveryPrice}`}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>

              {/* Delivery estimate */}
              <div className="mt-4 bg-amber-50 rounded-xl p-3 text-amber-700 text-xs">
                <div className="flex items-center gap-2 font-medium mb-1">
                  <Truck className="w-4 h-4" />
                  Estimated Delivery
                </div>
                <p>{deliveryOption.days}</p>
              </div>

              {/* Guarantees */}
              <div className="mt-4 space-y-2">
                {[
                  "✅ Free first alteration",
                  "✅ Quality guaranteed",
                  "✅ Easy returns within 7 days",
                ].map((g) => (
                  <p key={g} className="text-xs text-gray-500">{g}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
