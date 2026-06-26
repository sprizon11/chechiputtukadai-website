export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  badge?: string;
  category: string;
};

export const MENU_ITEMS: MenuItem[] = [
  // PUTTU VARIETIES
  { id: "rice-puttu", name: "Rice Puttu", desc: "Soft rice & coconut layers", price: 70, badge: "⭐ Bestseller", category: "PUTTU VARIETIES" },
  { id: "ragi-puttu", name: "Ragi Puttu", desc: "Nutty finger millet favourite", price: 75, category: "PUTTU VARIETIES" },
  { id: "cholam-puttu", name: "Sorghum (Cholam) Puttu", desc: "Golden cholam, homestyle", price: 85, category: "PUTTU VARIETIES" },
  { id: "wheat-puttu", name: "Wheat Puttu", desc: "Soft steamed wheat layers", price: 85, category: "PUTTU VARIETIES" },
  { id: "chemba-puttu", name: "Chemba Puttu", desc: "Red rice puttu, earthy & mild", price: 85, category: "PUTTU VARIETIES" },
  { id: "semiya-puttu", name: "Rice Semiya Puttu", desc: "Fine vermicelli texture", price: 80, category: "PUTTU VARIETIES" },
  { id: "beetroot-puttu", name: "Beetroot Puttu", desc: "Naturally sweet, vibrant", price: 90, category: "PUTTU VARIETIES" },
  { id: "palak-puttu", name: "Palak Puttu", desc: "Spinach goodness in every layer", price: 95, category: "PUTTU VARIETIES" },
  { id: "carrot-puttu", name: "Carrot Puttu", desc: "Mild sweetness, colourful", price: 90, category: "PUTTU VARIETIES" },
  { id: "millet-puttu", name: "Millet Puttu", desc: "Mixed millet, fibre-rich", price: 95, category: "PUTTU VARIETIES" },
  // GRAVIES & CURRIES
  { id: "kadala-curry", name: "Kadala Curry", desc: "Black chickpeas in thick gravy", price: 85, badge: "⭐ Classic", category: "GRAVIES & CURRIES" },
  { id: "potato-stew", name: "Potato Stew", desc: "Creamy potato, coconut milk", price: 100, category: "GRAVIES & CURRIES" },
  { id: "green-peas-curry", name: "Green Peas Curry", desc: "Sweet peas & coconut masala", price: 95, category: "GRAVIES & CURRIES" },
  { id: "red-cow-peas", name: "Red Cow Peas Curry", desc: "Vanpayar, slow-cooked & hearty", price: 110, category: "GRAVIES & CURRIES" },
  { id: "green-gram", name: "Green Gram Curry", desc: "Moong in spiced coconut gravy", price: 95, category: "GRAVIES & CURRIES" },
  { id: "veg-kuruma", name: "Vegetable Kuruma", desc: "Mixed veg, mild & fragrant", price: 90, category: "GRAVIES & CURRIES" },
  { id: "kappa", name: "Tapioca (Kappa)", desc: "Seasoned kappa with curry leaves", price: 75, category: "GRAVIES & CURRIES" },
  // DESSERTS
  { id: "ada-pradhaman", name: "Ada Pradhaman", desc: "Jaggery & rice ada", price: 120, category: "DESSERTS" },
  { id: "elaneer-payasam", name: "Elaneer Payasam", desc: "Tender coconut dessert", price: 110, category: "DESSERTS" },
  // SIGNATURE DISHES
  { id: "chef-thali", name: "Chef Special Thali", desc: "Rice, curries & sides", price: 180, badge: "⭐ Chef's Pick", category: "SIGNATURE DISHES" },
  { id: "malabar-parotta", name: "Malabar Parotta", desc: "Flaky layered flatbread", price: 45, category: "SIGNATURE DISHES" },
  { id: "mixed-veg-curry", name: "Mixed Veg Curry", desc: "Chef special coconut gravy", price: 130, category: "SIGNATURE DISHES" },
  { id: "ghee-rice", name: "Ghee Rice", desc: "Aromatic neichoru", price: 120, category: "SIGNATURE DISHES" },
  // COMBO OFFERS
  { id: "puttu-kadala-combo", name: "Puttu + Kadala Combo", desc: "Rice puttu with kadala curry", price: 140, category: "COMBO OFFERS" },
  { id: "family-breakfast", name: "Family Breakfast Combo", desc: "2 puttu + kadala + green peas curry", price: 320, badge: "⭐ Best Value", category: "COMBO OFFERS" },
  { id: "evening-snack", name: "Evening Snack Combo", desc: "Wheat puttu + potato stew + payasam", price: 220, category: "COMBO OFFERS" },
  { id: "party-combo", name: "Party Combo Pack", desc: "Assorted puttu & gravies (serves 4–5)", price: 599, category: "COMBO OFFERS" },
];
