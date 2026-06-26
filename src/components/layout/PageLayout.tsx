import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useEffect } from "react";
import { useLocation } from "wouter";

export function PageLayout({ children, title }: { children: React.ReactNode, title?: string }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title ? `${title} | Chechi Puttu Kadai` : "Chechi Puttu Kadai | Authentic Kerala Puttu Delivery";
  }, [location, title]);

  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
