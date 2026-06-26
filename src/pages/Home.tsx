import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Clock, Heart, Plus, Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import heroImage from "@assets/hero-puttu.png";
import ricePuttu from "@assets/rice-puttu.png";
import kadalaCurry from "@assets/kadala-curry.png";
import puttuKadalaCombo from "@assets/puttu-kadala-combo.png";
import adaPradhaman from "@assets/ada-pradhaman.png";

const popularItems = [
  { id: "rice-puttu", name: "Rice Puttu", price: 70, desc: "Soft rice & coconut layers", badge: "⭐ Bestseller", image: ricePuttu },
  { id: "kadala-curry", name: "Kadala Curry", price: 85, desc: "Black chickpeas in thick gravy", badge: "⭐ Classic", image: kadalaCurry },
  { id: "puttu-kadala-combo", name: "Puttu + Kadala", price: 140, desc: "The ultimate Kerala combo", badge: "⭐ Value", image: puttuKadalaCombo },
  { id: "ada-pradhaman", name: "Ada Pradhaman", price: 120, desc: "Rich jaggery & rice ada dessert", image: adaPradhaman },
];

function PopularCard({ item }: { item: typeof popularItems[0] }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      data-testid={`card-popular-${item.id}`}
      className="bg-background rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden group"
    >
      <div className="relative h-44 overflow-hidden bg-muted">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            {item.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-black/60 text-white text-sm font-bold px-3 py-1 rounded-full">
          ₹{item.price}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-xl text-foreground font-serif mb-1">{item.name}</h3>
        <p className="text-muted-foreground text-sm mb-5 flex-1">{item.desc}</p>
        <button
          onClick={handleAdd}
          data-testid={`button-add-to-cart-home-${item.id}`}
          className={`w-full py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 transition-all ${
            added
              ? "bg-secondary text-white"
              : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
          }`}
        >
          {added ? <><Check size={16} /> Added!</> : <><Plus size={16} /> Add to Cart</>}
        </button>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const { count, setIsOpen } = useCart();

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative w-full bg-[#201511] overflow-hidden min-h-[90svh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Steaming Kerala Puttu" className="w-full h-full object-cover object-center opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-bold tracking-wider mb-6">
                KOCHI'S FINEST CLOUD KITCHEN
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
                Authentic Kerala Puttu,<br />
                <span className="text-primary italic">Delivered Fresh</span> to Your Doorstep.
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
                Experience the warmth of a Kerala grandmother's kitchen. Earthy, nourishing, and made with love.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/menu"
                  data-testid="button-order-now-hero"
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center gap-3 w-full sm:w-auto justify-center"
                >
                  Order Now <ArrowRight size={20} />
                </Link>
                {count > 0 && (
                  <button
                    onClick={() => setIsOpen(true)}
                    className="px-8 py-4 rounded-full text-lg font-bold text-white border-2 border-white/30 hover:bg-white/10 transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={20} /> View Cart ({count})
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { Icon: Heart, label: "Fresh & Homemade", color: "text-primary", bg: "bg-primary/10" },
              { Icon: ShieldCheck, label: "Hygienic Preparation", color: "text-secondary", bg: "bg-secondary/10" },
              { Icon: Clock, label: "Quick Delivery (35–50 mins)", color: "text-orange-600", bg: "bg-orange-500/10" },
              { Icon: Leaf, label: "Authentic Recipes", color: "text-primary", bg: "bg-primary/10" },
            ].map(({ Icon, label, color, bg }) => (
              <div key={label} className="flex flex-col items-center text-center space-y-3">
                <div className={`w-16 h-16 rounded-full ${bg} flex items-center justify-center ${color}`}>
                  <Icon size={32} />
                </div>
                <h3 className="font-bold text-foreground text-sm">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Customer Favorites</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                A taste of our most loved traditional dishes, prepared fresh upon every order.
              </p>
            </div>
            <Link href="/menu" className="text-primary font-bold hover:underline flex items-center gap-2">
              See All Menu Items <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularItems.map(item => <PopularCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* Story Banner */}
      <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <Leaf className="mx-auto mb-6 opacity-80" size={48} />
          <h2 className="text-4xl font-serif font-bold mb-6">Made with Homely Love</h2>
          <p className="text-xl opacity-90 leading-relaxed mb-10">
            We don't use commercial shortcuts. Every dish is slow-cooked, layered perfectly, and crafted to remind you of home.
          </p>
          <Link href="/about" className="inline-block px-8 py-3 rounded-full bg-white text-secondary font-bold hover:bg-gray-100 transition-colors">
            Read Our Story
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
