import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { COMPANY_NAME, BRAND_NAME } from "@/lib/constants";

export default function Terms() {
  return (
    <PageLayout title="Terms & Conditions">
      <div className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-stone max-w-none prose-headings:font-serif"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Terms & Conditions</h1>
            
            <p className="text-muted-foreground mb-8">
              Welcome to {BRAND_NAME}. By placing an order with us, you agree to the following terms and conditions.
            </p>

            <h3>1. Order Acceptance</h3>
            <p>Orders placed are subject to acceptance by {BRAND_NAME} / {COMPANY_NAME}. We reserve the right to refuse or cancel any order for any reason, including but not limited to ingredient availability or delivery constraints.</p>

            <h3>2. Pricing & Payments</h3>
            <p>All prices listed are in Indian Rupees (INR / ₹) and include applicable taxes. Prices are subject to change without prior notice, but orders already placed and confirmed will be honoured at the confirmed price.</p>

            <h3>3. Delivery</h3>
            <ul>
              <li>Delivery is available within Coimbatore and surrounding defined service areas.</li>
              <li>Delivery timing depends on location, traffic, weather, and order volume. Estimated times are approximate.</li>
              <li>Customers are strictly responsible for providing accurate delivery address and contact information. Failure to deliver due to incorrect information will not be eligible for a refund.</li>
            </ul>

            <h3>4. Service Operations</h3>
            <p>We operate exclusively as a cloud kitchen. We offer delivery services only; there are no dine-in facilities available at our premises.</p>

            <h3>5. Governing Law</h3>
            <p>These terms and conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Coimbatore, Tamil Nadu.</p>

            <p className="text-sm text-muted-foreground mt-12 pt-6 border-t border-border">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
