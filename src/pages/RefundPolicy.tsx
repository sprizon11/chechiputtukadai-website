import { PageLayout } from "@/components/layout/PageLayout";
import { EMAIL, PHONE } from "@/lib/constants";
import { motion } from "framer-motion";

export default function RefundPolicy() {
  return (
    <PageLayout title="Refund & Cancellation Policy">
      <div className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-stone max-w-none prose-headings:font-serif"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Refund & Cancellation Policy</h1>
            
            <p className="text-muted-foreground mb-8">
              At Chechi Puttu Kadai, we strive to provide the best food and delivery experience. Please review our policies regarding cancellations and refunds.
            </p>

            <h3>Cancellation Policy</h3>
            <ul>
              <li><strong>Free Cancellation:</strong> Orders can be cancelled free of charge <em>before</em> preparation begins. Please contact us immediately if you need to cancel.</li>
              <li><strong>In Progress:</strong> Once food preparation has started, cancellations are not possible, as meals are prepared fresh to order.</li>
            </ul>

            <h3>Refund Policy</h3>
            <ul>
              <li><strong>Our Error:</strong> In case of delivery failure, missing items, or receiving a wrong/damaged order due to our error, a full refund or replacement will be issued immediately upon verification.</li>
              <li><strong>Refund Processing:</strong> Refunds, where applicable, will be processed back to the original payment method within 5–7 business days.</li>
              <li><strong>Non-refundable:</strong> Orders that cannot be delivered due to an incorrect address provided by the customer or the customer being unreachable at the time of delivery are non-refundable.</li>
            </ul>

            <div className="mt-12 p-6 bg-card rounded-xl border border-border">
              <h4 className="mt-0">Contact for Queries</h4>
              <p className="mb-0">
                If you have any questions about your order or our refund policy, please contact us:<br />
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
