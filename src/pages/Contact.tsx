import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    const waText = `Hi Chechi Puttu Kadai! My name is ${name}. ${message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    window.open(url, "_blank");
  };

  return (
    <PageLayout title="Contact Us">
      <div className="bg-background py-12 md:py-20 flex-1">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4"
            >
              Get in Touch
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              We'd love to hear from you. Reach out for orders, catering, or general inquiries.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Phone / WhatsApp</h3>
                  <p className="text-muted-foreground mb-2">For quick orders and inquiries</p>
                  <a href="tel:+917538888437" className="text-primary font-medium hover:underline text-lg">+91 75388 88437</a>
                </div>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Operating Hours</h3>
                  <p className="text-muted-foreground">7:00 AM – 9:00 PM</p>
                  <p className="text-muted-foreground font-medium">Open All Days</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Location</h3>
                  <p className="text-muted-foreground mb-2">Coimbatore, Tamil Nadu, India</p>
                  <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full uppercase tracking-wide">
                    Cloud Kitchen - Delivery Only
                  </span>
                </div>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Email</h3>
                  <p className="text-muted-foreground mb-2">For business and catering queries</p>
                  <a href="mailto:chechiputtukadai@gmail.com" className="text-primary font-medium hover:underline">chechiputtukadai@gmail.com</a>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card p-8 rounded-3xl shadow-sm border border-border"
            >
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Send an Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message or Inquiry</label>
                  <textarea 
                    id="message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl shadow-sm transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Send via WhatsApp
                </button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  This will open WhatsApp with your message pre-filled.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
