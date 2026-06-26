import { PageLayout } from "@/components/layout/PageLayout";
import { Link, useLocation } from "wouter";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";
import { useEffect } from "react";
import { PHONE, WHATSAPP_ORDER_URL } from "@/lib/constants";

export default function OrderSuccess() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  const orderId = params.get("orderId") || `CPK${Date.now().toString().slice(-8)}`;
  const amount = params.get("amount") || "0";

  useEffect(() => {
    document.title = "Order Confirmed — Chechi Puttu Kadai";
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full text-center">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="text-green-600" size={52} />
          </div>

          <h1 className="text-4xl font-serif font-bold text-foreground mb-3">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for ordering from Chechi Puttu Kadai. Your food is being freshly prepared!
          </p>

          <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-left space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">Order ID</span>
              <span className="font-bold font-mono text-foreground">{orderId}</span>
            </div>
            {amount !== "0" && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Amount Paid</span>
                <span className="font-bold text-primary">₹{Number(amount).toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">Estimated Delivery</span>
              <span className="font-bold text-foreground">35–50 minutes</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">Status</span>
              <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                Preparing
              </span>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8 flex items-start gap-3">
            <Phone size={20} className="text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-foreground text-left">
              Our team will call you at your provided number to confirm the order.
              For any changes, call us at <strong>{PHONE}</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors"
            >
              Order More <ArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] transition-colors"
            >
              Track on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
