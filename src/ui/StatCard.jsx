import GlassCard from './GlassCard';
import MetricTrend from './MetricTrend';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const StatCard = ({ title, value, trendValue, isPositive, trendText, icon: Icon, delay = 0, sparklineData }) => {
  // Generate dummy sparkline data if not provided
  const dummySparkline = Array.from({ length: 10 }, (_, i) => ({
    value: isPositive ? 10 + i * 2 + Math.random() * 5 : 30 - i * 2 + Math.random() * 5
  }));

  const data = sparklineData || dummySparkline;
  const strokeColor = isPositive ? '#10B981' : '#EF4444';

  return (
    <GlassCard glow delay={delay} className="p-6 relative group overflow-hidden">
      {/* Ambient background glow behind the icon */}
      <div className="absolute top-4 right-4 w-16 h-16 bg-primary/20 rounded-full blur-[30px] group-hover:bg-primary/30 transition-colors"></div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-textMuted text-sm font-medium mb-1 tracking-wide">{title}</p>
          <h3 className="text-3xl font-display font-bold text-white tracking-tight drop-shadow-sm">{value}</h3>
          {(trendValue || trendText) && (
            <MetricTrend value={trendValue} isPositive={isPositive} text={trendText} />
          )}
        </div>
        {Icon && (
          <div className="w-12 h-12 rounded-xl bg-surfaceLight border border-white/10 flex items-center justify-center shadow-inner relative z-10">
            <Icon className="text-primary-light" size={22} />
          </div>
        )}
      </div>

      {/* Mini Sparkline */}
      <div className="h-12 w-full mt-2 -mb-2 -mx-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`colorSparkline-${title.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={strokeColor} 
              strokeWidth={2} 
              fillOpacity={1} 
              fill={`url(#colorSparkline-${title.replace(/\s+/g, '')})`} 
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default StatCard;
