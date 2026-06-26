import { Link } from "wouter";
import { FaInstagram } from "react-icons/fa";
import { BRAND_NAME, COMPANY_NAME, EMAIL, PHONE } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1c1c1c] text-[#fcf8f0] pt-16 pb-8 border-t-4 border-primary mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">{BRAND_NAME}</h3>
            <p className="text-sm text-gray-400 mb-4">by {COMPANY_NAME}</p>
            <p className="text-sm text-gray-300 mb-6 max-w-xs">
              Authentic Kerala Puttu, Delivered Fresh to Your Doorstep. Home-style cloud kitchen in Coimbatore.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/chechiputtu" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/menu" className="text-gray-400 hover:text-primary transition-colors">Full Menu</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-gray-400 hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refund-policy" className="text-gray-400 hover:text-primary transition-colors">Refund & Cancellation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>{PHONE}</li>
              <li>{EMAIL}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} {COMPANY_NAME}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Delivering fresh Kerala flavours in Coimbatore, Tamil Nadu.
          </p>
        </div>
      </div>
    </footer>
  );
}
