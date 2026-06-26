import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { COMPANY_NAME, BRAND_NAME, EMAIL, PHONE } from "@/lib/constants";

export default function PrivacyPolicy() {
  return (
    <PageLayout title="Privacy Policy">
      <div className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-stone max-w-none prose-headings:font-serif"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Privacy Policy</h1>
            
            <p className="text-muted-foreground mb-8">
              At {BRAND_NAME} (by {COMPANY_NAME}), we respect your privacy and are committed to protecting your personal data.
            </p>

            <h3>Data We Collect</h3>
            <p>When you place an order with us, we collect necessary information to fulfill your request, including:</p>
            <ul>
              <li>Full Name</li>
              <li>Phone Number / WhatsApp contact</li>
              <li>Complete Delivery Address</li>
              <li>Order details and history</li>
            </ul>

            <h3>How We Use Your Data</h3>
            <p>The information collected is used exclusively for:</p>
            <ul>
              <li>Order processing, preparation, and delivery.</li>
              <li>Communicating with you regarding your order status.</li>
              <li>Customer support and handling queries or refunds.</li>
            </ul>

            <h3>Data Sharing & Security</h3>
            <p>
              <strong>We do not sell, rent, or share your personal data with third parties for marketing purposes.</strong> 
              Your data is only shared with our trusted delivery partners strictly for the purpose of completing your delivery.
            </p>
            <p>
              We take reasonable and industry-standard technical measures to protect your personal information from unauthorized access, loss, or misuse.
            </p>

            <h3>Your Consent</h3>
            <p>By using our service and placing an order, you consent to this privacy policy and the processing of your data as described herein.</p>

            <div className="mt-12 p-6 bg-card rounded-xl border border-border">
              <h4 className="mt-0">Contact Us</h4>
              <p className="mb-0">
                For any privacy-related queries or requests regarding your data, please contact:<br />
                Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
                Phone: <a href={`tel:${PHONE}`}>{PHONE}</a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
