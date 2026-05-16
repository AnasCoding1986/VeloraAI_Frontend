import GlassCard from './GlassCard';

const ChartCard = ({ title, children, action, delay = 0 }) => {
  return (
    <GlassCard delay={delay} className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-lg font-display font-semibold text-white drop-shadow-sm">{title}</h3>
        {action && <div>{action}</div>}
      </div>
      <div className="flex-1 w-full min-h-[300px] relative">
        {/* Subtle grid background behind chart */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none"></div>
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    </GlassCard>
  );
};

export default ChartCard;
