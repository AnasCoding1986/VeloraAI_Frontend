import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';

const Orders = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-8"
    >
      <SectionHeader 
        title="Orders Management" 
        subtitle="View and process all customer orders."
      />
      <GlassCard className="p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 border border-primary/30">
          <span className="text-2xl text-primary">📦</span>
        </div>
        <h3 className="text-xl font-display font-semibold text-textMain mb-2">Orders Dashboard</h3>
        <p className="text-textMuted max-w-md">Your full order history and fulfillment tracking will appear here.</p>
      </GlassCard>
    </motion.div>
  );
};

export default Orders;
