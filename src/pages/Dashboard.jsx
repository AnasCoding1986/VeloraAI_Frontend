import { motion } from 'framer-motion';
import { DollarSign, ShoppingBag, Users, Activity, ExternalLink, MoreHorizontal, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import StatCard from '../ui/StatCard';
import ChartCard from '../ui/ChartCard';
import DataTable from '../ui/DataTable';
import StatusBadge from '../ui/StatusBadge';
import AiInsightCard from '../dashboard/AiInsightCard';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';

// Mock Data
const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 8000 },
];

// Sparkline Mock Data
const sparklineRev = [{v: 10}, {v: 12}, {v: 11}, {v: 15}, {v: 18}, {v: 16}, {v: 22}];
const sparklineOrd = [{v: 5}, {v: 8}, {v: 10}, {v: 9}, {v: 12}, {v: 14}, {v: 18}];
const sparklineVen = [{v: 40}, {v: 42}, {v: 41}, {v: 40}, {v: 38}, {v: 36}, {v: 35}];
const sparklineConv = [{v: 2.1}, {v: 2.4}, {v: 2.3}, {v: 2.8}, {v: 3.1}, {v: 3.0}, {v: 3.4}];

const recentOrdersData = [
  { id: '#ORD-001', customer: 'Alex Johnson', date: 'Today, 10:24 AM', amount: '$124.50', status: 'Completed' },
  { id: '#ORD-002', customer: 'Sarah Miller', date: 'Today, 09:12 AM', amount: '$340.00', status: 'Processing' },
  { id: '#ORD-003', customer: 'Mike Tyson', date: 'Yesterday', amount: '$89.99', status: 'Completed' },
  { id: '#ORD-004', customer: 'Emma Watson', date: 'Yesterday', amount: '$2,100.00', status: 'Pending' },
  { id: '#ORD-005', customer: 'John Doe', date: 'May 7, 2026', amount: '$45.00', status: 'Failed' },
];

const orderColumns = [
  { header: 'Order ID', accessor: 'id', cell: (row) => <span className="font-semibold text-white group-hover:text-primary-light transition-colors">{row.id}</span> },
  { header: 'Customer', accessor: 'customer', cell: (row) => <span className="font-medium text-white">{row.customer}</span> },
  { header: 'Date', accessor: 'date', cell: (row) => <span className="text-textMuted">{row.date}</span> },
  { header: 'Amount', accessor: 'amount', cell: (row) => <span className="font-semibold text-white">{row.amount}</span> },
  { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
  { header: '', accessor: 'actions', cell: () => <button className="p-1 hover:bg-white/10 rounded text-textMuted hover:text-white transition-colors"><MoreHorizontal size={16} /></button> }
];

const topProducts = [
  { name: 'Wireless Headphones', sales: 124, revenue: '$12,400', growth: '+12%' },
  { name: 'Mechanical Keyboard', sales: 98, revenue: '$9,800', growth: '+8%' },
  { name: 'Gaming Mouse', sales: 85, revenue: '$4,250', growth: '-2%' },
];

const Dashboard = () => {
  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-glass">
          <p className="text-textMuted text-xs font-semibold uppercase tracking-wider mb-2">{label}</p>
          <p className="text-white font-display font-bold text-2xl drop-shadow-sm">${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader 
        title="Dashboard Overview" 
        subtitle="Here's what's happening with your store today."
        action={
          <button className="text-sm font-medium text-primary-light hover:text-white transition-colors flex items-center px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40 shadow-[inset_0_0_10px_rgba(99,102,241,0.1)]">
            Download Report <ExternalLink size={16} className="ml-2" />
          </button>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="Total Revenue" 
          value="$124,500" 
          trendValue="+12.5%" 
          isPositive={true} 
          trendText="vs last month"
          icon={DollarSign}
          delay={0.1}
          sparklineData={sparklineRev}
        />
        <StatCard 
          title="Total Orders" 
          value="1,245" 
          trendValue="+8.2%" 
          isPositive={true} 
          trendText="vs last month"
          icon={ShoppingBag}
          delay={0.2}
          sparklineData={sparklineOrd}
        />
        <StatCard 
          title="Active Vendors" 
          value="48" 
          trendValue="-2.4%" 
          isPositive={false} 
          trendText="vs last month"
          icon={Users}
          delay={0.3}
          sparklineData={sparklineVen}
        />
        <StatCard 
          title="Conversion Rate" 
          value="3.42%" 
          trendValue="+1.1%" 
          isPositive={true} 
          trendText="vs last month"
          icon={Activity}
          delay={0.4}
          sparklineData={sparklineConv}
        />
      </div>

      {/* AI Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <AiInsightCard 
          title="Inventory Optimization"
          description="Wireless headphones are trending. Consider increasing stock by 15% to meet projected weekend demand."
          impact="High Impact"
          type="opportunity"
          delay={0.5}
        />
        <AiInsightCard 
          title="Cart Abandonment Risk"
          description="Checkout drop-off increased by 4% yesterday. Recommend running a 5% retargeting discount campaign."
          impact="Action Needed"
          type="warning"
          delay={0.6}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2">
          <ChartCard 
            title="Revenue Analytics" 
            delay={0.7}
            action={
              <div className="relative">
                <select className="bg-surface/50 border border-white/10 text-white text-sm font-medium rounded-lg focus:ring-primary focus:border-primary block p-2.5 pr-8 appearance-none outline-none hover:bg-surface transition-colors cursor-pointer">
                  <option>Last 7 months</option>
                  <option>Last 30 days</option>
                  <option>This Year</option>
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-textMuted">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            }
          >
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={revenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 500}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 500}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} dx={-10} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" activeDot={{ r: 6, fill: '#6366F1', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Top Products Panel */}
        <div className="flex flex-col gap-6 h-full">
          <GlassCard delay={0.8} className="p-6 flex-1 flex flex-col">
            <h3 className="text-lg font-display font-semibold text-white mb-6">Top Products</h3>
            <div className="space-y-4 flex-1">
              {topProducts.map((product, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/[0.05] group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surfaceLight border border-white/5 flex items-center justify-center text-white font-display font-bold shadow-inner group-hover:scale-105 transition-transform">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-primary-light transition-colors">{product.name}</p>
                      <p className="text-xs text-textMuted font-medium">{product.sales} sales</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{product.revenue}</p>
                    <p className={`text-[11px] font-bold ${product.growth.startsWith('+') ? 'text-accent' : 'text-danger'}`}>{product.growth}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 text-sm font-semibold text-white transition-all duration-300 border border-white/10 rounded-xl hover:bg-white/5 flex items-center justify-center group">
              View All Products <ChevronRight size={16} className="ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          </GlassCard>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="mt-8">
        <DataTable 
          title="Recent Orders" 
          columns={orderColumns} 
          data={recentOrdersData} 
          delay={0.9}
        />
      </div>
    </div>
  );
};

export default Dashboard;
