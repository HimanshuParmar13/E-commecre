import React, { useState } from 'react';
import { FilterOptions, Product } from '../types';
import { ProductCard } from './ProductCard';
import { Star, SlidersHorizontal, Check, RotateCcw, ChevronDown, ChevronUp, Filter, X } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  wishlistIds: string[];
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  wishlistIds,
  filters,
  setFilters,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // Count active filters
  const activeFiltersCount = (filters.category !== 'all' ? 1 : 0) + 
    (filters.primeOnly ? 1 : 0) + 
    (filters.dealsOnly ? 1 : 0) + 
    (filters.minRating > 0 ? 1 : 0) + 
    (filters.maxPrice < 600 ? 1 : 0);

  // Filter products based on current options
  const filteredProducts = products
    .filter((p) => {
      // Category filter
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      // Search query filter
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesBrand = p.brand.toLowerCase().includes(q);
        const matchesTags = p.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesBrand && !matchesTags) return false;
      }
      // Price filter
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      // Rating filter
      if (p.rating < filters.minRating) return false;
      // Prime filter
      if (filters.primeOnly && !p.isPrime) return false;
      // Deals filter
      if (filters.dealsOnly && !p.isDeal) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      return 0; // 'featured'
    });

  const resetFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      minPrice: 0,
      maxPrice: 1000,
      minRating: 0,
      primeOnly: false,
      dealsOnly: false,
      sortBy: 'featured',
    });
  };

  return (
    <div className="max-w-[1500px] mx-auto px-3 sm:px-4 py-4 sm:py-6">
      
      {/* Mobile Filters Trigger Bar */}
      <div className="lg:hidden mb-3 flex items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 text-xs font-bold text-gray-900 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#e77600]" />
          <span>Filters & Department</span>
          {activeFiltersCount > 0 && (
            <span className="bg-[#e77600] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
          {showMobileFilters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center gap-2">
          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs text-[#007185] hover:underline font-medium"
            >
              Clear
            </button>
          )}
          <span className="text-xs text-gray-500 font-medium">
            {filteredProducts.length} items
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        
        {/* Left Sidebar Filters - Responsive Collapse on Phone/Tablet */}
        <aside className={`lg:col-span-3 space-y-5 bg-white p-4 rounded-lg border border-gray-200 h-fit ${
          showMobileFilters ? 'block' : 'hidden lg:block'
        }`}>
          <div className="flex items-center justify-between border-b pb-3 border-gray-200">
            <h2 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-[#e77600]" />
              Filter Products
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={resetFilters}
                className="text-xs text-[#007185] hover:text-[#c45500] hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                <RotateCcw className="w-3 h-3" /> Clear
              </button>
              {showMobileFilters && (
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="lg:hidden text-gray-400 hover:text-gray-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Department / Category */}
          <div>
            <h3 className="font-bold text-xs text-gray-900 mb-2 uppercase tracking-wider">Department</h3>
            <ul className="space-y-1.5 text-xs text-gray-700">
              {[
                { id: 'all', label: 'All Departments' },
                { id: 'electronics', label: 'Electronics & Audio' },
                { id: 'wearables', label: 'Smart Wearables' },
                { id: 'home-kitchen', label: 'Home & Kitchen' },
                { id: 'computers', label: 'Computers & Tablets' },
                { id: 'furniture', label: 'Furniture & Office' },
              ].map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                    className={`hover:text-[#c45500] text-left w-full transition-colors cursor-pointer ${
                      filters.category === cat.id ? 'font-bold text-[#c45500]' : ''
                    }`}
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Options */}
          <div>
            <h3 className="font-bold text-xs text-gray-900 mb-2 uppercase tracking-wider">Delivery</h3>
            <label className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.primeOnly}
                onChange={(e) => setFilters((prev) => ({ ...prev, primeOnly: e.target.checked }))}
                className="rounded border-gray-300 text-[#e77600] focus:ring-[#e77600]"
              />
              <span className="font-extrabold italic text-[#00a8e1] text-xs">prime</span>
              <span>FREE One-Day Delivery</span>
            </label>
          </div>

          {/* Today's Deals */}
          <div>
            <h3 className="font-bold text-xs text-gray-900 mb-2 uppercase tracking-wider">Deals & Discounts</h3>
            <label className="flex items-center gap-2 text-xs text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.dealsOnly}
                onChange={(e) => setFilters((prev) => ({ ...prev, dealsOnly: e.target.checked }))}
                className="rounded border-gray-300 text-[#e77600] focus:ring-[#e77600]"
              />
              <span className="bg-[#cc0c39] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                Limited Time Deals
              </span>
            </label>
          </div>

          {/* Customer Rating */}
          <div>
            <h3 className="font-bold text-xs text-gray-900 mb-2 uppercase tracking-wider">Customer Review</h3>
            <div className="space-y-1.5 text-xs">
              {[4, 3, 2].map((star) => (
                <button
                  key={star}
                  onClick={() => setFilters((prev) => ({ ...prev, minRating: prev.minRating === star ? 0 : star }))}
                  className={`flex items-center gap-1.5 w-full hover:text-[#c45500] cursor-pointer ${
                    filters.minRating === star ? 'font-bold text-[#c45500]' : 'text-gray-700'
                  }`}
                >
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < star ? 'fill-amber-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span>& Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <h3 className="font-bold text-xs text-gray-900 mb-2 uppercase tracking-wider">Price Range</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                <span>${filters.minPrice}</span>
                <span>${filters.maxPrice}</span>
              </div>
              <input
                type="range"
                min="0"
                max="600"
                step="25"
                value={filters.maxPrice}
                onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
                className="w-full accent-[#e77600] cursor-pointer"
              />
            </div>
          </div>

        </aside>

        {/* Main Product Grid Container */}
        <main className="lg:col-span-9 space-y-4">
          
          {/* Header Controls Bar */}
          <div className="bg-white p-3.5 rounded-lg border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
            <div>
              <h1 className="text-base font-bold text-gray-900">
                {filters.category === 'all'
                  ? 'Featured Amazon Store Products'
                  : `${filters.category.replace('-', ' ').toUpperCase()} Products`}
              </h1>
              <p className="text-xs text-gray-500">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-xs text-gray-600 font-medium">Sort by:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                className="text-xs border border-gray-300 rounded px-2.5 py-1.5 bg-gray-50 hover:bg-gray-100 font-semibold outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Avg. Customer Review</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isInWishlist={wishlistIds.includes(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-lg border border-gray-200 text-center space-y-3">
              <p className="text-gray-600 text-sm">No products found matching your active filters.</p>
              <button
                onClick={resetFilters}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-4 py-2 rounded-md text-xs cursor-pointer shadow-xs"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </main>

      </div>

    </div>
  );
};
