export const WHATSAPP_NUMBER = "917538888437";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const ORDER_MESSAGE = "Hi Chechi Puttu Kadai! I want to order";
export const WHATSAPP_ORDER_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(ORDER_MESSAGE)}`;

export const COMPANY_NAME = "Sai Logabala OPC Pvt. Ltd.";
export const BRAND_NAME = "Chechi Puttu Kadai";
export const EMAIL = "chechiputtukadai@gmail.com";
export const PHONE = "+91 75388 88437";
export const ADDRESS = "Coimbatore, Tamil Nadu, India";

export const MENU_CATEGORIES = [
  "PUTTU VARIETIES",
  "GRAVIES & CURRIES",
  "DESSERTS",
  "SIGNATURE DISHES",
  "COMBO OFFERS"
] as const;
