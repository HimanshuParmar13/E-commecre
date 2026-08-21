import React from 'react';
import { Menu, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

interface SubNavProps {
  onOpenCategoryDrawer: () => void;
  onOpenAssistant: () => void;
  primeOnly: boolean;
  setPrimeOnly: (val: boolean) => void;
  dealsOnly: boolean;
  setDealsOnly: (val: boolean) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export const SubNav: React.FC<SubNavProps> = ({
  onOpenCategoryDrawer,
  onOpenAssistant,
  primeOnly,
  setPrimeOnly,
  dealsOnly,
  setDealsOnly,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="bg-[#232f3e] text-white text-xs py-1.5 px-3 flex items-center justify-between overflow-x-auto whitespace-nowrap border-t border-gray-700 select-none">
      <div className="flex items-center gap-2 md:gap-4">
        {/* All Hamburger Menu */}
        <button
          onClick={onOpenCategoryDrawer}
          className="flex items-center gap-1 font-bold px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>All</span>
        </button>

        {/* Quick Deal Filter */}
        <button
          onClick={() => setDealsOnly(!dealsOnly)}
          className={`flex items-center gap-1 font-medium px-2 py-1 rounded transition-colors cursor-pointer ${
            dealsOnly ? 'bg-[#febd69] text-gray-900 font-bold' : 'hover:bg-[#37475a]'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span>Today's Deals</span>
        </button>

        {/* Prime Filter */}
        <button
          onClick={() => setPrimeOnly(!primeOnly)}
          className={`flex items-center gap-1 font-medium px-2 py-1 rounded transition-colors cursor-pointer ${
            primeOnly ? 'bg-[#00a8e1] text-white font-bold' : 'hover:bg-[#37475a]'
          }`}
        >
          <span className="font-extrabold italic text-sky-400">prime</span>
          {primeOnly && <CheckCircle2 className="w-3 h-3 text-white" />}
        </button>

        <button
          onClick={() => setSelectedCategory('electronics')}
          className={`px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer ${
            selectedCategory === 'electronics' ? 'text-[#febd69] font-bold' : ''
          }`}
        >
          Electronics
        </button>

        <button
          onClick={() => setSelectedCategory('wearables')}
          className={`px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer ${
            selectedCategory === 'wearables' ? 'text-[#febd69] font-bold' : ''
          }`}
        >
          Smart Wearables
        </button>

        <button
          onClick={() => setSelectedCategory('home-kitchen')}
          className={`px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer ${
            selectedCategory === 'home-kitchen' ? 'text-[#febd69] font-bold' : ''
          }`}
        >
          Home & Kitchen
        </button>

        <button
          onClick={() => setSelectedCategory('computers')}
          className={`px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer ${
            selectedCategory === 'computers' ? 'text-[#febd69] font-bold' : ''
          }`}
        >
          Computers & Tablets
        </button>

        <button
          onClick={() => setSelectedCategory('furniture')}
          className={`px-2 py-1 rounded hover:bg-[#37475a] transition-colors cursor-pointer ${
            selectedCategory === 'furniture' ? 'text-[#febd69] font-bold' : ''
          }`}
        >
          Office & Furniture
        </button>
      </div>

      {/* Right side banner message */}
      <div className="hidden lg:flex items-center gap-2 text-gray-300 text-[11px] font-medium">
        <Sparkles className="w-3.5 h-3.5 text-[#febd69]" />
        <span>Fast, FREE One-Day Delivery with Prime</span>
      </div>
    </div>
  );
};
