import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', glow = false, delay = 0, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      onClick={onClick}
      className={`relative bg-surface/40 backdrop-blur-2xl border border-white/[0.05] rounded-2xl shadow-glass overflow-hidden ${
        glow ? 'hover:shadow-glow hover:border-primary/30' : 'hover:border-white/[0.1] hover:bg-surface/60'
      } transition-all duration-500 ease-out ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''} ${className}`}
    >
      {/* Top highlight line for 3D realism */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-black/20 pointer-events-none" />
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlassCard;
