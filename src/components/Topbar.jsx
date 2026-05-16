import { Bell, Menu, HelpCircle, Command } from 'lucide-react';
import SearchInput from '../ui/SearchInput';
import GradientButton from '../ui/GradientButton';

const Topbar = ({ onMenuClick }) => {
  return (
    <header className="h-20 bg-background/40 backdrop-blur-2xl border-b border-white/[0.05] flex items-center justify-between px-6 md:px-10 z-30 sticky top-0">
      <div className="flex items-center flex-1 gap-6">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-textMuted hover:text-white p-2 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
        >
          <Menu size={20} />
        </button>
        
        {/* Global Search with shortcut hint */}
        <div className="hidden sm:block w-full max-w-md relative group">
          <SearchInput placeholder="Search insights, orders, users..." />
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <div className="hidden lg:flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-textMuted font-medium">
              <Command size={10} /> K
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button className="hidden md:flex items-center justify-center w-10 h-10 text-textMuted hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 rounded-full transition-all duration-300">
          <HelpCircle size={18} />
        </button>

        <button className="relative flex items-center justify-center w-10 h-10 text-textMuted hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 rounded-full transition-all duration-300">
          <Bell size={18} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-danger rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)] border border-background"></span>
        </button>
        
        <div className="hidden sm:flex pl-4 ml-2 border-l border-white/[0.05]">
          <GradientButton>Generate Report</GradientButton>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
