import { PageLayout } from "@/components/layout/PageLayout";
import { COMPANY_NAME, BRAND_NAME } from "@/lib/constants";
import { motion } from "framer-motion";

export default function About() {
  return (
    <PageLayout title="About Us">
      <div className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-stone prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary"
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Our Story</h1>
              <p className="text-xl italic text-muted-foreground">Serving fresh, delicious food with a touch of tradition and homemade love.</p>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border mb-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              <p className="lead text-xl text-foreground font-medium mt-0">
                {COMPANY_NAME} proudly presents {BRAND_NAME}, a brand dedicated to bringing authentic Kerala traditional flavors to your plate.
              </p>
            </div>

            <p>
              We specialize in a wide variety of puttu, homemade snacks, catering services, live counters, party orders, and doorstep delivery with quality, hygiene, and taste at heart. 
            </p>
            
            <p>
              In our fast-paced modern world, the comfort of a home-cooked meal is often what we crave most. At {BRAND_NAME}, we recreate the magic of a Kerala grandmother's kitchen. Every batch of puttu is steamed to perfection, layered with fresh coconut, and served alongside rich, slow-cooked gravies.
            </p>

            <h3>More Than Just Delivery</h3>
            <p>
              We also extend our services to hospital in-patients, ensuring fresh, hygienic, and homely food delivered with care and comfort. We understand that during recovery, nothing heals quite like warm, nourishing food made with pure ingredients and absolute hygiene.
            </p>

            <div className="mt-12 p-6 bg-muted/50 rounded-xl border border-muted">
              <h4 className="text-lg font-bold mb-2 text-foreground mt-0">Legal Information</h4>
              <p className="mb-0 text-sm">
                <strong>Legal Name:</strong> {COMPANY_NAME}<br />
                <strong>Operating Brand:</strong> {BRAND_NAME}<br />
                <strong>Location:</strong> Coimbatore, Tamil Nadu, India
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
