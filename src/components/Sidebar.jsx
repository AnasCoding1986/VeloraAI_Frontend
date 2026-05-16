import { LayoutDashboard, Users, ShoppingCart, Settings, BarChart2, X, Store, Zap } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
    { name: 'Analytics', icon: <BarChart2 size={18} />, path: '/analytics' },
    { name: 'Orders', icon: <ShoppingCart size={18} />, path: '/orders' },
    { name: 'Products', icon: <Store size={18} />, path: '/products' },
    { name: 'Customers', icon: <Users size={18} />, path: '/customers' },
    { name: 'AI Insights', icon: <Zap size={18} />, path: '/insights', badge: 'New' },
  ];

  return (
    <aside
      className={`fixed md:relative z-50 w-64 h-full bg-surface/60 backdrop-blur-3xl border-r border-white/[0.05] flex flex-col transition-transform duration-400 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      <div className="h-20 flex items-center justify-between px-6 border-b border-white/[0.05]">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)] group overflow-hidden border border-white/20">
            <span className="font-display font-bold text-white text-lg relative z-10 group-hover:scale-110 transition-transform duration-300">V</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
          </div>
          <h2 className="text-xl font-display font-bold text-white tracking-tight">Velora <span className="text-primary-light font-medium">AI</span></h2>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden text-textMuted hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-8 px-4 custom-scrollbar">
        <p className="px-3 text-[11px] font-semibold text-textMuted/70 uppercase tracking-[0.2em] mb-4">Overview</p>
        <nav className="space-y-1.5">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `group relative flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive 
                    ? 'text-white bg-gradient-to-r from-primary/15 to-transparent border border-primary/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]' 
                    : 'text-textMuted hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div layoutId="activeNavIndicator" className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-primary-light rounded-r-full shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                  )}
                  <span className={`mr-3 transition-colors duration-300 ${isActive ? 'text-primary-light' : 'text-textMuted group-hover:text-white'}`}>
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.name}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[9px] uppercase font-bold tracking-widest bg-accent/10 text-accent rounded-full border border-accent/20">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-white/[0.05]">
        <div className="flex items-center p-3 rounded-xl bg-surfaceLight/30 border border-white/5 cursor-pointer hover:bg-white/5 hover:border-white/10 transition-all duration-300 group">
          <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-r from-primary to-secondary group-hover:shadow-glow transition-shadow">
            <div className="w-full h-full rounded-full bg-surface flex items-center justify-center text-white font-bold text-xs border border-surface">
              JD
            </div>
          </div>
          <div className="flex-1 min-w-0 ml-3">
            <p className="text-sm font-semibold text-white truncate">Jane Doe</p>
            <p className="text-[11px] text-textMuted truncate">Admin Workspace</p>
          </div>
          <Settings size={16} className="text-textMuted group-hover:text-white transition-colors" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
