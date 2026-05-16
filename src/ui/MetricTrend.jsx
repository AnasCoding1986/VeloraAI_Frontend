import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricTrend = ({ value, isPositive, text }) => {
  return (
    <div className="flex items-center text-sm mt-2">
      <span
        className={`flex items-center font-medium ${
          isPositive ? 'text-accent bg-accent/10' : 'text-danger bg-danger/10'
        } px-2 py-0.5 rounded-full text-xs`}
      >
        {isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
        {value}
      </span>
      {text && <span className="text-textMuted ml-2 text-xs">{text}</span>}
    </div>
  );
};

export default MetricTrend;
