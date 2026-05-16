import { Search } from 'lucide-react';

const SearchInput = ({ placeholder = "Search...", className = "" }) => {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={16} className="text-textMuted group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        className="bg-surfaceLight/50 border border-white/5 text-textMain text-sm rounded-lg focus:ring-1 focus:ring-primary focus:border-primary block w-full pl-10 p-2.5 placeholder-textMuted transition-all duration-300 focus:bg-surfaceLight hover:bg-surfaceLight/80 shadow-inner"
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchInput;
