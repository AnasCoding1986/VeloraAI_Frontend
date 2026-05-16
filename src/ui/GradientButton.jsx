import { motion } from 'framer-motion';

const GradientButton = ({ children, onClick, className = '', icon: Icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 bg-primary border border-transparent rounded-lg shadow-lg hover:shadow-glow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background overflow-hidden group ${className}`}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
      {Icon && <Icon className="mr-2" size={18} />}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GradientButton;
