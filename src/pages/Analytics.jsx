import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';

const Analytics = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-8"
    >
      <SectionHeader 
        title="Analytics" 
        subtitle="Deep dive into your store's performance metrics."
      />
      <GlassCard className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 border border-primary/30">
          <span className="text-2xl text-primary">📊</span>
        </div>
        <h3 className="text-xl font-display font-semibold text-textMain mb-2">Advanced Analytics Setup</h3>
        <p className="text-textMuted max-w-md">Connect your Google Analytics or Shopify data source to view comprehensive reports, user flows, and predictive metrics.</p>
        <button className="mt-6 px-6 py-2 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg transition-colors">
          Connect Data Source
        </button>
      </GlassCard>
    </motion.div>
  );
};

export default Analytics;
