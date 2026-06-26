import { PageLayout } from "@/components/layout/PageLayout";
import { useCart } from "@/context/CartContext";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { ArrowLeft, CreditCard, Smartphone, Building2, Wallet, X, Lock, CheckCircle, Loader } from "lucide-react";
import { Link } from "wouter";
import { BRAND_NAME, PHONE } from "@/lib/constants";

type DeliveryForm = {
  name: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  landmark: string;
};

type PaymentTab = "upi" | "card" | "netbanking" | "wallet";

const DELIVERY_FEE = 40;

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [form, setForm] = useState<DeliveryForm>({ name: "", phone: "", email: "", address: "", pincode: "", landmark: "" });
  const [errors, setErrors] = useState<Partial<DeliveryForm>>({});
  const [showPayModal, setShowPayModal] = useState(false);
  const [payTab, setPayTab] = useState<PaymentTab>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    document.title = "Checkout — Chechi Puttu Kadai";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (items.length === 0 && !paying) setLocation("/menu");
  }, [items.length, paying, setLocation]);

  const grandTotal = total + DELIVERY_FEE;
  const orderId = `CPK${Date.now().toString().slice(-8)}`;

  function validate() {
    const e: Partial<DeliveryForm> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.address.trim() || form.address.trim().length < 10) e.address = "Enter your complete delivery address";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter a valid 6-digit pincode";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleProceed(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setShowPayModal(true);
  }

  function handlePay() {
    setPaying(true);
    setTimeout(() => {
      clearCart();
      setShowPayModal(false);
      setLocation(`/order-success?orderId=${orderId}&amount=${grandTotal}`);
    }, 2200);
  }

  const field = (label: string, key: keyof DeliveryForm, type = "text", placeholder = "") => (
    <div>
      <label className="block text-sm font-semibold text-foreground mb-1.5">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${errors[key] ? "border-red-400" : "border-border"}`}
        data-testid={`input-${key}`}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  if (items.length === 0) return null;

  return (
    <PageLayout title="Checkout">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        {/* Back */}
        <Link href="/menu" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Menu
        </Link>

        <h1 className="text-3xl font-serif font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Delivery Form */}
          <form onSubmit={handleProceed} className="lg:col-span-3 space-y-5">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-bold text-lg text-foreground mb-5">Delivery Details</h2>
              <div className="space-y-4">
                {field("Full Name *", "name", "text", "Your name")}
                {field("Mobile Number *", "phone", "tel", "10-digit mobile number")}
                {field("Email (optional)", "email", "email", "your@email.com")}
                {field("Delivery Address *", "address", "text", "House/flat no., street, area")}
                <div className="grid grid-cols-2 gap-4">
                  {field("Pincode *", "pincode", "text", "6-digit pincode")}
                  {field("Landmark (optional)", "landmark", "text", "Near...")}
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-800">
              <strong>Note:</strong> Delivery available within Coimbatore and surrounding areas.
              Estimated time: 35–50 minutes. For party/bulk orders call {PHONE}.
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-colors shadow-lg"
              data-testid="button-proceed-payment"
            >
              <Lock size={18} />
              Proceed to Secure Payment — ₹{grandTotal.toLocaleString("en-IN")}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h2 className="font-bold text-lg text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-bold text-foreground shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{total.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium">₹{DELIVERY_FEE}</span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-background w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-primary text-white px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-xs opacity-80 uppercase tracking-wider font-medium">{BRAND_NAME}</p>
                <p className="text-2xl font-bold">₹{grandTotal.toLocaleString("en-IN")}</p>
              </div>
              <button onClick={() => setShowPayModal(false)} className="p-2 rounded-full hover:bg-white/20 transition-colors" disabled={paying}>
                <X size={20} />
              </button>
            </div>

            {/* Payment Tabs */}
            <div className="flex border-b border-border">
              {([
                { key: "upi", icon: Smartphone, label: "UPI" },
                { key: "card", icon: CreditCard, label: "Card" },
                { key: "netbanking", icon: Building2, label: "Net Banking" },
                { key: "wallet", icon: Wallet, label: "Wallet" },
              ] as const).map(({ key, icon: Icon, label }) => (
                <button
                  key={key}
                  onClick={() => setPayTab(key)}
                  className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors border-b-2 ${payTab === key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6 space-y-4">
              {payTab === "upi" && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Enter UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Supports all UPI apps — Google Pay, PhonePe, Paytm, BHIM</p>
                </>
              )}

              {payTab === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Card Number</label>
                    <input value={cardNum} onChange={e => setCardNum(e.target.value)} type="text" placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">Name on Card</label>
                    <input value={cardName} onChange={e => setCardName(e.target.value)} type="text" placeholder="As on card"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Expiry</label>
                      <input value={cardExp} onChange={e => setCardExp(e.target.value)} type="text" placeholder="MM / YY"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">CVV</label>
                      <input value={cardCvv} onChange={e => setCardCvv(e.target.value)} type="password" placeholder="•••"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
                    </div>
                  </div>
                </div>
              )}

              {payTab === "netbanking" && (
                <div className="grid grid-cols-2 gap-3">
                  {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "Bank of Baroda"].map(bank => (
                    <button key={bank} className="py-3 px-4 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors text-sm font-medium text-foreground">
                      {bank}
                    </button>
                  ))}
                </div>
              )}

              {payTab === "wallet" && (
                <div className="grid grid-cols-2 gap-3">
                  {["Paytm", "PhonePe", "Amazon Pay", "Mobikwik"].map(w => (
                    <button key={w} className="py-3 px-4 rounded-xl border border-border hover:border-primary hover:text-primary transition-colors text-sm font-medium text-foreground">
                      {w}
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={handlePay}
                disabled={paying}
                className="w-full bg-primary hover:bg-primary/90 disabled:opacity-70 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg mt-2"
                data-testid="button-pay-now"
              >
                {paying ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    Pay ₹{grandTotal.toLocaleString("en-IN")}
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <Lock size={12} />
                Secured by 256-bit SSL encryption
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
