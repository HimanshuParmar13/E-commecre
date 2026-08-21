import React from 'react';
import { X, ChevronRight, Headphones, Watch, Coffee, Tablet, Armchair, HelpCircle, Gift, Sparkles } from 'lucide-react';

interface CategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
  onOpenAssistant: () => void;
}

export const CategoryDrawer: React.FC<CategoryDrawerProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
  onOpenAssistant,
}) => {
  if (!isOpen) return null;

  const categories = [
    { id: 'electronics', label: 'Electronics & Headphones', icon: Headphones, count: '1 product' },
    { id: 'wearables', label: 'Smart Wearables & Watches', icon: Watch, count: '1 product' },
    { id: 'home-kitchen', label: 'Home & Kitchen Appliances', icon: Coffee, count: '1 product' },
    { id: 'computers', label: 'Computers, Tablets & Tech', icon: Tablet, count: '1 product' },
    { id: 'furniture', label: 'Office & Ergonomic Furniture', icon: Armchair, count: '1 product' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-start">
      <div className="w-full max-w-xs bg-white text-gray-900 h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 bg-[#232f3e] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold text-sm text-[#febd69]">
              AZ
            </div>
            <span className="font-bold text-sm">Hello, Sign In</span>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-700 text-gray-300 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Navigation */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 text-xs">
          
          {/* Shop By Department */}
          <div>
            <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wider border-b pb-2">
              Shop By Department
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => {
                  onSelectCategory('all');
                  onClose();
                }}
                className="w-full text-left py-2 px-2 hover:bg-gray-100 rounded font-bold text-gray-800 flex items-center justify-between cursor-pointer"
              >
                <span>All Departments</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onClose();
                    }}
                    className="w-full text-left py-2 px-2 hover:bg-gray-100 rounded text-gray-700 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#e77600]" />
                      <span className="font-semibold">{cat.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Programs & Features */}
          <div>
            <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wider border-b pb-2">
              Programs & Features
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => {
                  onOpenAssistant();
                  onClose();
                }}
                className="w-full text-left py-2 px-2 hover:bg-amber-50 rounded text-amber-900 font-bold flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#e77600]" />
                <span>Ask Rufus AI Assistant</span>
              </button>

              <div className="py-2 px-2 text-gray-600 flex items-center gap-2">
                <Gift className="w-4 h-4 text-gray-500" />
                <span>Gift Cards & Registry</span>
              </div>

              <div className="py-2 px-2 text-gray-600 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-gray-500" />
                <span>Customer Service & Help</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-100 border-t border-gray-200 text-[11px] text-gray-500 text-center">
          Amazon Store Demo App
        </div>

      </div>
    </div>
  );
};
