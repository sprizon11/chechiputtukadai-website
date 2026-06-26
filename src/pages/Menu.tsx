import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { MENU_CATEGORIES } from "@/lib/constants";
import { MENU_ITEMS } from "@/lib/menu-data";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Plus, Check } from "lucide-react";
import { useState } from "react";
import menuSpread from "@assets/menu-spread.png";
import ricePuttu from "@assets/rice-puttu.png";
import ragiPuttu from "@assets/ragi-puttu.png";
import kadalaCurry from "@assets/kadala-curry.png";
import potatoStew from "@assets/potato-stew.png";
import puttuKadalaCombo from "@assets/puttu-kadala-combo.png";
import adaPradhaman from "@assets/ada-pradhaman.png";
import chefThali from "@assets/chef-thali.png";
import malabarParotta from "@assets/malabar-parotta.png";
import familyCombo from "@assets/family-combo.png";

const IMAGE_MAP: Record<string, string> = {
  "rice-puttu": ricePuttu,
  "ragi-puttu": ragiPuttu,
  "cholam-puttu": ragiPuttu,
  "wheat-puttu": ricePuttu,
  "chemba-puttu": ragiPuttu,
  "semiya-puttu": ricePuttu,
  "beetroot-puttu": ragiPuttu,
  "palak-puttu": ragiPuttu,
  "carrot-puttu": ragiPuttu,
  "millet-puttu": ragiPuttu,
  "kadala-curry": kadalaCurry,
  "potato-stew": potatoStew,
  "green-peas-curry": kadalaCurry,
  "red-cow-peas": kadalaCurry,
  "green-gram": potatoStew,
  "veg-kuruma": potatoStew,
  "kappa": kadalaCurry,
  "ada-pradhaman": adaPradhaman,
  "elaneer-payasam": adaPradhaman,
  "chef-thali": chefThali,
  "malabar-parotta": malabarParotta,
  "mixed-veg-curry": kadalaCurry,
  "ghee-rice": chefThali,
  "puttu-kadala-combo": puttuKadalaCombo,
  "family-breakfast": familyCombo,
  "evening-snack": puttuKadalaCombo,
  "party-combo": familyCombo,
};

function AddToCartButton({ itemId, itemName, price }: { itemId: string; itemName: string; price: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({ id: itemId, name: itemName, price, image: IMAGE_MAP[itemId] || ricePuttu });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      onClick={handleAdd}
      data-testid={`button-add-to-cart-${itemId}`}
      className={`w-full py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
        added
          ? "bg-secondary text-white border border-secondary"
          : "border border-border bg-background text-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
      }`}
    >
      {added ? (
        <>
          <Check size={15} /> Added to Cart
        </>
      ) : (
        <>
          <Plus size={15} /> Add to Cart
        </>
      )}
    </button>
  );
}

export default function Menu() {
  const { count, setIsOpen } = useCart();

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <PageLayout title="Full Menu">
      {/* Header */}
      <div className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-[#201511]">
        <img src={menuSpread} alt="Kerala Breakfast Spread" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="relative z-10 text-center px-4 pt-10">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">Our Menu</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Authentic, home-style recipes prepared fresh to order.
          </p>
        </div>
      </div>

      {/* Sticky Category Nav */}
      <div className="sticky top-[72px] z-40 bg-background/95 backdrop-blur-md border-b border-border shadow-sm py-3 overflow-x-auto">
        <div className="container mx-auto px-4 flex items-center gap-2 min-w-max md:justify-center">
          {MENU_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => scrollToCategory(cat)}
              className="px-4 py-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white font-medium text-sm transition-colors whitespace-nowrap"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        {MENU_CATEGORIES.map(category => {
          const categoryItems = MENU_ITEMS.filter(i => i.category === category);
          return (
            <div key={category} id={category} className="mb-20 scroll-mt-40">
              <h2 className="text-3xl font-serif font-bold text-primary mb-8 pb-4 border-b-2 border-primary/20">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoryItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.05 }}
                    data-testid={`card-menu-${item.id}`}
                    className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-44 overflow-hidden bg-muted">
                      <img
                        src={IMAGE_MAP[item.id] || ricePuttu}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                          {item.badge}
                        </span>
                      )}
                      <span className="absolute top-3 right-3 bg-black/60 text-white text-sm font-bold px-3 py-1 rounded-full">
                        ₹{item.price}
                      </span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-lg text-foreground font-serif leading-tight mb-1">
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-1">{item.desc}</p>
                      <AddToCartButton itemId={item.id} itemName={item.name} price={item.price} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Bottom Banner */}
        <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 text-center mt-4">
          <ShoppingBag size={36} className="mx-auto mb-4 text-primary" />
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
            Ready to place your order?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Add your favourite dishes to the cart and checkout securely online.
          </p>
          {count > 0 ? (
            <button
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold transition-transform hover:scale-105 shadow-lg"
            >
              <ShoppingBag size={20} />
              View Cart ({count} item{count !== 1 ? "s" : ""})
            </button>
          ) : (
            <p className="text-sm text-muted-foreground">Tap <strong>Add to Cart</strong> on any item above to get started.</p>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
