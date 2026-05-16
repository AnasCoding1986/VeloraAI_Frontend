import { Sparkles, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { motion } from 'framer-motion';

const AiInsightCard = ({ title, description, impact, type = 'opportunity', delay = 0 }) => {
  const isOpportunity = type === 'opportunity';
  const colorClass = isOpportunity ? 'primary' : 'warning';
  
  return (
    <GlassCard delay={delay} className="p-6 relative overflow-hidden group">
      {/* Neon glow effect in the background */}
      <div className={`absolute -right-12 -top-12 w-40 h-40 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 ease-in-out ${isOpportunity ? 'bg-primary' : 'bg-warning'}`}></div>
      
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 border border-transparent group-hover:border-white/10 rounded-2xl transition-colors duration-500"></div>

      <div className="flex items-start gap-5 relative z-10">
        <div className={`mt-1 flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border shadow-inner ${
          isOpportunity 
            ? 'bg-primary/10 border-primary/20 text-primary-light shadow-[inset_0_0_15px_rgba(99,102,241,0.2)]' 
            : 'bg-warning/10 border-warning/20 text-warning shadow-[inset_0_0_15px_rgba(245,158,11,0.2)]'
        }`}>
          <Sparkles size={22} className="group-hover:animate-pulse" />
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-white text-base tracking-wide">{title}</h4>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
              isOpportunity ? 'bg-primary/10 text-primary border-primary/20' : 'bg-warning/10 text-warning border-warning/20'
            }`}>
              {impact}
            </span>
          </div>
          <p className="text-sm text-textMuted leading-relaxed mb-4 group-hover:text-textMuted/90 transition-colors">
            {description}
          </p>
          <button className={`text-sm font-semibold flex items-center transition-all duration-300 ${
            isOpportunity ? 'text-primary-light hover:text-white' : 'text-warning hover:text-white'
          }`}>
            Take Action <ArrowRight size={16} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </GlassCard>
  );
};

export default AiInsightCard;
