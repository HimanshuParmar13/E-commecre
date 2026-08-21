import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, Truck, Clock } from 'lucide-react';

export const HeroCarousel: React.FC<{ onExploreDeals: () => void }> = ({ onExploreDeals }) => {
  const slides = [
    {
      id: 1,
      title: 'Big Tech Deals Week',
      subtitle: 'Up to 24% OFF UltraTech Noise-Canceling Headphones & Lumina OLED Tablets',
      badge: 'LIMITED TIME DEALS',
      bgGradient: 'from-slate-900 via-sky-950 to-blue-900',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      tag: 'FREE One-Day Delivery'
    },
    {
      id: 2,
      title: 'Barista Quality at Home',
      subtitle: 'AeroBrew Precision Espresso Machines with Built-in Conical Burr Grinder',
      badge: 'BEST SELLER IN KITCHEN',
      bgGradient: 'from-amber-950 via-amber-900 to-stone-900',
      image: 'https://images.unsplash.com/photo-1517668808822-9ed02810a01d?auto=format&fit=crop&w=1200&q=80',
      tag: 'Includes 2-Year Warranty'
    },
    {
      id: 3,
      title: 'Upgrade Your Home Office',
      subtitle: 'EcoPulse Ergonomic Mesh Executive Chairs with Adaptive Lumbar Support',
      badge: 'ERGONOMIC COMFORT',
      bgGradient: 'from-teal-950 via-emerald-900 to-stone-900',
      image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=1200&q=80',
      tag: 'Tested for 300 lbs Capacity'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full overflow-hidden bg-gray-900 text-white select-none">
      {/* Slide Container */}
      <div className={`w-full transition-all duration-700 bg-gradient-to-r ${slide.bgGradient} py-8 md:py-12 px-4 md:px-12`}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Left Text Column */}
          <div className="md:col-span-7 space-y-3 z-10">
            <div className="flex items-center gap-2">
              <span className="bg-[#cc0c39] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                {slide.badge}
              </span>
              <span className="text-xs text-sky-300 font-semibold flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" />
                {slide.tag}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {slide.title}
            </h1>

            <p className="text-sm md:text-base text-gray-200 max-w-xl font-normal leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onExploreDeals}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-6 py-2.5 rounded-md text-sm shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                Shop Now
              </button>
              
              <div className="flex items-center gap-1.5 text-xs text-gray-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Prime Verified Deals</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="md:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm aspect-4/3 rounded-lg overflow-hidden shadow-2xl border border-white/10">
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-xs text-yellow-400 text-[11px] font-bold px-2 py-1 rounded flex items-center gap-1">
                <Clock className="w-3 h-3" /> Ends Soon
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Prev / Next buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/70 text-white rounded-r-md transition-colors cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/70 text-white rounded-r-md transition-colors cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              currentSlide === idx ? 'bg-[#ffd814] w-6' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
