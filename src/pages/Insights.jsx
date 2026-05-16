import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import AiInsightCard from '../dashboard/AiInsightCard';

const Insights = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-8"
    >
      <SectionHeader 
        title="AI Insights Command Center" 
        subtitle="Predictive recommendations powered by Velora Commerce AI."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AiInsightCard 
          title="Inventory Optimization"
          description="Wireless headphones are trending. Consider increasing stock by 15% to meet projected weekend demand."
          impact="High Impact"
          type="opportunity"
        />
        <AiInsightCard 
          title="Cart Abandonment Risk"
          description="Checkout drop-off increased by 4% yesterday. Recommend running a 5% retargeting discount campaign."
          impact="Action Needed"
          type="warning"
        />
        <AiInsightCard 
          title="Pricing Recommendation"
          description="Competitor dropped price on Mechanical Keyboards. Adjusting yours to $85 could capture 12% more sales."
          impact="Medium Impact"
          type="opportunity"
        />
        <AiInsightCard 
          title="Vendor Health Alert"
          description="Vendor 'TechSupplies Inc.' fulfillment time increased by 2 days. Consider routing orders to backup supplier."
          impact="Action Needed"
          type="warning"
        />
      </div>
    </motion.div>
  );
};

export default Insights;
