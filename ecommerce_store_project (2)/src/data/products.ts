import { Product, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'UltraTech SoundPro Wireless ANC Headphones with Spatial Audio',
    brand: 'UltraTech',
    category: 'electronics',
    categoryLabel: 'Electronics & Audio',
    price: 249.99,
    originalPrice: 329.99,
    rating: 4.8,
    reviewCount: 3420,
    inStock: true,
    isPrime: true,
    isBestSeller: true,
    isDeal: true,
    dealDiscount: 24,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Immerse yourself in pure studio-grade audio with industry-leading Active Noise Cancellation (ANC), 60-hour playtime, and customized spatial audio tuning.',
    features: [
      'Advanced Active Noise Cancellation reduces ambient noise by up to 98%',
      'Massive 60-hour battery life with Fast Charge (5 mins charge = 5 hrs play)',
      'Custom 40mm beryllium drivers for deep bass and crisp treble',
      'Multipoint Bluetooth 5.3 connection for instant switching between devices',
      'Ultra-plush memory foam earcups for all-day continuous wear comfort'
    ],
    specifications: {
      'Connectivity': 'Bluetooth 5.3 / 3.5mm Aux',
      'Battery Life': 'Up to 60 Hours (ANC Off)',
      'Noise Control': 'Adaptive ANC + Transparency Mode',
      'Weight': '250g',
      'Warranty': '2 Years Manufacturer Warranty'
    },
    tags: ['headphones', 'anc', 'wireless', 'bluetooth', 'audio', 'ultratech']
  },
  {
    id: 'prod-2',
    title: 'NovaFit Smartwatch Pro 2 with AMOLED Display & Heart Rate Tracking',
    brand: 'NovaFit',
    category: 'wearables',
    categoryLabel: 'Wearables & Fitness',
    price: 179.99,
    originalPrice: 229.99,
    rating: 4.7,
    reviewCount: 1890,
    inStock: true,
    isPrime: true,
    isChoice: true,
    isDeal: true,
    dealDiscount: 22,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Track your health, fitness metrics, sleep stages, and smartphone notifications on a brilliant Always-On AMOLED screen with up to 14 days of battery.',
    features: [
      '1.43-inch Always-On Ultra AMOLED Touchscreen with 1000 nits brightness',
      '24/7 Continuous PPG Heart Rate monitoring, Blood Oxygen (SpO2), & Stress tracking',
      'Dual-Band Multi-GPS system with 120+ Sport & Fitness tracking modes',
      'Water resistant up to 50M (5 ATM) suitable for swimming and outdoor adventure',
      'Long-lasting 14-day battery life on a single magnetic quick-charge'
    ],
    specifications: {
      'Display': '1.43" HD AMOLED (466x466 px)',
      'Water Resistance': '5 ATM (50m)',
      'Battery': '14 Days Typical Usage',
      'Compatibility': 'iOS 13+ & Android 8.0+',
      'Sensors': 'Optical HR, SpO2, Accelerometer, Gyro, Compass, GPS'
    },
    tags: ['smartwatch', 'fitness', 'wearable', 'gps', 'heart rate', 'novafit']
  },
  {
    id: 'prod-3',
    title: 'AeroBrew Barista Precision Espresso & Coffee Machine',
    brand: 'AeroBrew',
    category: 'home-kitchen',
    categoryLabel: 'Home & Kitchen',
    price: 349.00,
    originalPrice: 429.00,
    rating: 4.9,
    reviewCount: 2410,
    inStock: true,
    isPrime: true,
    isBestSeller: true,
    isDeal: true,
    dealDiscount: 19,
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ed02810a01d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Craft coffee-shop quality espresso, lattes, and cappuccinos at home with 15-bar Italian pressure, integrated conical burr grinder, and microfoam steam wand.',
    features: [
      'Integrated Stainless Steel Conical Burr Grinder with 15 precision grind settings',
      '15-Bar Italian Electromagnetic Pump delivers maximum flavor extraction and golden crema',
      'ThermoJet Heating System reaches optimal extraction temperature in just 3 seconds',
      'Commercial-grade Manual Microfoam Steam Wand for smooth latte art foam',
      '2.0L removable water tank with integrated water filtration filter'
    ],
    specifications: {
      'Pump Pressure': '15 Bar Italian Pump',
      'Grinder': 'Built-in Conical Burr (15 Settings)',
      'Water Tank Capacity': '2.0 Liters (67 oz)',
      'Power': '1600 Watts',
      'Material': 'Brushed Stainless Steel Body'
    },
    tags: ['coffee', 'espresso', 'kitchen', 'barista', 'aerobrew', 'grinder']
  },
  {
    id: 'prod-4',
    title: 'Lumina Tab 11 Ultra OLED Tablet 256GB with Precision Stylus',
    brand: 'Lumina',
    category: 'computers',
    categoryLabel: 'Computers & Tablets',
    price: 499.99,
    originalPrice: 599.99,
    rating: 4.6,
    reviewCount: 950,
    inStock: true,
    isPrime: true,
    isChoice: true,
    isDeal: true,
    dealDiscount: 17,
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Elevate your productivity and creative workflow with an ultra-slim 11" 120Hz OLED screen, 256GB high-speed storage, magnetic stylus, and quad stereo speakers.',
    features: [
      '11-inch 2.8K OLED Display with 120Hz refresh rate and HDR10+ support',
      'Powerful Octa-Core Processor with 8GB RAM and 256GB expandable storage',
      'Ultra-low latency Precision Pressure Stylus included in the box',
      'Quad Dolby Atmos tuned stereo speakers for rich immersive entertainment',
      '8,400mAh battery providing up to 13 hours of video playback or productivity work'
    ],
    specifications: {
      'Screen Size': '11.0 Inch OLED (2560 x 1600)',
      'Processor': 'Octa-Core High Performance 3.2GHz',
      'RAM & Storage': '8GB LPDDR5 / 256GB NVMe',
      'Stylus': 'Pressure Sensitive Pen Included',
      'Operating System': 'Android 14 / Lumina OS'
    },
    tags: ['tablet', 'lumina', 'stylus', 'oled', 'display', 'computer']
  },
  {
    id: 'prod-5',
    title: 'EcoPulse Ergonomic Mesh Executive Office Chair with Lumbar Support',
    brand: 'EcoPulse',
    category: 'furniture',
    categoryLabel: 'Furniture & Office',
    price: 199.50,
    originalPrice: 259.50,
    rating: 4.8,
    reviewCount: 1540,
    inStock: true,
    isPrime: true,
    isBestSeller: true,
    isDeal: true,
    dealDiscount: 23,
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Experience superior posture alignment and all-day ventilation with dynamic adaptive lumbar support, 3D flip-up armrests, and high-density memory cushion.',
    features: [
      'Dynamic Adaptive Lumbar Support auto-adjusts to your spine tilt angle',
      'Breathable Korean High-Tension Mesh back keeps you cool during long working sessions',
      '3D Adjustable Armrests move up/down, forward/back, and angle inward/outward',
      'Heavy-duty Class-4 Gas Lift cylinder rated for up to 300 lbs capacity',
      'Smooth-rolling dual-wheel polyurethane casters safe for hard floors and carpets'
    ],
    specifications: {
      'Weight Capacity': '300 lbs (136 kg)',
      'Recline Angle': '90° - 135° Lockable',
      'Seat Height Range': '18.5" - 22.4"',
      'Frame Material': 'Reinforced Aluminum & Alloy Base',
      'Certifications': 'BIFMA & SGS Certified Safety'
    },
    tags: ['office chair', 'ergonomic', 'ecopulse', 'mesh', 'furniture', 'desk chair']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    author: 'Sarah Jenkins',
    rating: 5,
    date: 'August 2, 2026',
    title: 'Mind-blowing noise cancellation and battery life!',
    comment: 'I bought these for my long daily flights and work-from-home setup. The ANC completely silences airplane engine hum and ambient office chatter. Battery lasts practically all week without needing a top-up. Highly recommended!',
    verified: true,
    helpfulCount: 42
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    author: 'Marcus Vance',
    rating: 5,
    date: 'July 28, 2026',
    title: 'Better sound quality than headphones costing double',
    comment: 'Soundstage is incredibly wide, bass is tight and warm without muddying the mids. Multipoint bluetooth connects simultaneously to my laptop and phone effortlessly.',
    verified: true,
    helpfulCount: 19
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    author: 'David Chen',
    rating: 5,
    date: 'July 19, 2026',
    title: 'Accurate GPS and fantastic battery!',
    comment: 'Used it for my marathon training. GPS locked onto my route in seconds and heart rate matches my chest strap monitor almost spot on. Plus charging it once every 10-12 days is amazing.',
    verified: true,
    helpfulCount: 31
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    author: 'Elena Rostova',
    rating: 5,
    date: 'August 8, 2026',
    title: 'Saved hundreds on daily Starbucks visits!',
    comment: 'This espresso machine is a dream come true. The built-in grinder makes fresh grounds in seconds and steam wand creates glossy, velvety microfoam for my lattes.',
    verified: true,
    helpfulCount: 56
  },
  {
    id: 'rev-5',
    productId: 'prod-4',
    author: 'Alex Rivera',
    rating: 4,
    date: 'July 14, 2026',
    title: 'Gorgeous OLED screen for digital art & sketching',
    comment: 'Colors pop on this screen! The stylus latency is practically non-existent. Perfect for drawing in Procreate/Sketchbook and streaming 4K movies.',
    verified: true,
    helpfulCount: 15
  },
  {
    id: 'rev-6',
    productId: 'prod-5',
    author: 'Michael Thompson',
    rating: 5,
    date: 'August 5, 2026',
    title: 'Cured my lower back fatigue',
    comment: 'Working 9 hours a day at my desk used to hurt my lower back. The flexible lumbar support on this EcoPulse chair adapts automatically when I lean back. Assembly took 15 mins.',
    verified: true,
    helpfulCount: 28
  }
];
