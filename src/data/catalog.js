const RAW_INITIAL_PRODUCTS = [
  {
    sku: 'AETH-SNX1',
    name: 'Sonic X1 Carbon Headphones',
    category: 'audio',
    categoryLabel: 'Audio',
    price: 349,
    oldPrice: 429,
    stock: 18,
    rating: 4.9,
    reviewsCount: 124,
    badge: 'BESTSELLER',
    badgeType: 'cyan',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    colors: ['#1e293b', '#e2e8f0', '#06b6d4'],
    colorNames: ['Matte Black', 'Titanium Silver', 'Ocean Blue'],
    variants: ['Standard Edition', 'Pro Studio Bundle (+$50)'],
    specs: [
      { label: 'Driver', value: '50mm Beryllium' },
      { label: 'ANC Depth', value: '-52dB Hybrid Active' },
      { label: 'Battery', value: '65 Hours (ANC On)' },
      { label: 'Codec', value: 'aptX Lossless / LDAC' }
    ],
    description:
      'Precision-machined carbon fiber acoustic chambers paired with dual active noise-canceling processors for clear studio-grade sound.'
  },
  {
    sku: 'AETH-NBP16',
    name: 'NebulaBook Pro 16" OLED',
    category: 'laptops',
    categoryLabel: 'Laptops',
    price: 1899,
    oldPrice: 2149,
    stock: 7,
    rating: 5.0,
    reviewsCount: 84,
    badge: 'LIMITED DEAL',
    badgeType: 'pink',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    colors: ['#0f172a', '#64748b'],
    colorNames: ['Space Black', 'Anodized Slate'],
    variants: ['32GB / 1TB SSD', '64GB / 2TB SSD (+$300)'],
    specs: [
      { label: 'Display', value: '16" 240Hz 4K OLED' },
      { label: 'Graphics', value: 'RTX 5080 16GB' },
      { label: 'Processor', value: 'Core i9-14900HX' },
      { label: 'Chassis', value: '1.68kg CNC Magnesium' }
    ],
    description:
      'Desktop-class rendering power in a slim CNC-milled unibody featuring a color-calibrated 240Hz Tandem OLED display.'
  },
  {
    sku: 'AETH-CVW9',
    name: 'Chronos Vision Smartwatch',
    category: 'wearables',
    categoryLabel: 'Wearables',
    price: 479,
    oldPrice: 529,
    stock: 24,
    rating: 4.8,
    reviewsCount: 61,
    badge: 'NEW ARRIVAL',
    badgeType: 'purple',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    colors: ['#090d16', '#d97706', '#94a3b8'],
    colorNames: ['Grade-5 Titanium', 'Warm Bronze', 'Brushed Alloy'],
    variants: ['45mm GPS', '49mm Ultra LTE (+$80)'],
    specs: [
      { label: 'Glass', value: 'Sapphire Micro-LED' },
      { label: 'Sensors', value: 'ECG + Blood Oxygen + Temp' },
      { label: 'Waterproof', value: '100m Water Resistant' },
      { label: 'Battery', value: '14 Days Multi-Band' }
    ],
    description:
      'Sapphire-crystal health and fitness smartwatch featuring dual-frequency GPS, quick gesture controls, and a 3000-nit display.'
  },
  {
    sku: 'AETH-KTX75',
    name: 'Kinetix 75% Hall-Effect Keyboard',
    category: 'peripherals',
    categoryLabel: 'Accessories',
    price: 219,
    oldPrice: null,
    stock: 15,
    rating: 4.9,
    reviewsCount: 95,
    badge: '8000HZ POLLING',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
    colors: ['#1e293b', '#f8fafc'],
    colorNames: ['Midnight Black', 'Arctic White'],
    variants: ['Linear Magnetic', 'Tactile Jade'],
    specs: [
      { label: 'Actuation', value: '0.1mm - 4.0mm Adjustable' },
      { label: 'Polling', value: '8,000Hz USB-C / Wireless' },
      { label: 'Mount', value: 'Poron Gasket + Brass' },
      { label: 'Keycaps', value: 'Double-Shot PBT' }
    ],
    description:
      'Adjustable magnetic Hall-Effect switches with rapid-trigger actuation, aluminum frame, and customizable per-key backlighting.'
  },
  {
    sku: 'AETH-VLK8K',
    name: 'Valkyrie Cine-Drone 8K',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 1299,
    oldPrice: 1499,
    stock: 5,
    rating: 4.9,
    reviewsCount: 41,
    badge: 'PRO OPTICS',
    badgeType: 'cyan',
    image:
      'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=80',
    colors: ['#334155', '#f97316'],
    colorNames: ['Slate Grey', 'Safety Orange'],
    variants: ['Standard Kit', 'Fly More Combo (+$250)'],
    specs: [
      { label: 'Sensor', value: '1-Inch CMOS 8K/60fps' },
      { label: 'Flight Time', value: '46 Minutes Max' },
      { label: 'Avoidance', value: '360° LiDAR Obstacle Sensing' },
      { label: 'Range', value: '20km Video Transmission' }
    ],
    description:
      'Foldable carbon-arm aerial camera drone with a 3-axis mechanical gimbal, 10-bit D-Log color profile, and obstacle avoidance.'
  },
  {
    sku: 'AETH-SPC2',
    name: 'Spectra Prism AR Glasses',
    category: 'wearables',
    categoryLabel: 'Wearables',
    price: 599,
    oldPrice: 699,
    stock: 11,
    rating: 4.7,
    reviewsCount: 38,
    badge: 'MICRO-OLED',
    badgeType: 'purple',
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    colors: ['#0f172a', '#38bdf8'],
    colorNames: ['Matte Black', 'Cobalt Tint'],
    variants: ['120Hz Micro-OLED', 'Prescription Lens Kit (+$60)'],
    specs: [
      { label: 'Virtual Screen', value: '201" 120Hz Micro-OLED' },
      { label: 'Weight', value: '72 Grams Lightweight' },
      { label: 'Dimming', value: 'Electrochromic 3-Level' },
      { label: 'Audio', value: 'Directional Open-Ear' }
    ],
    description:
      'Project a private 201-inch 120Hz Micro-OLED screen anywhere you travel. Connects directly via USB-C to laptops, consoles, and phones.'
  },
  {
    sku: 'AETH-PLS0',
    name: 'PulsePod Zero Earbuds',
    category: 'audio',
    categoryLabel: 'Audio',
    price: 179,
    oldPrice: 219,
    stock: 32,
    rating: 4.8,
    reviewsCount: 158,
    badge: 'TRANSPARENT',
    badgeType: 'glass',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    colors: ['#f8fafc', '#1e293b'],
    colorNames: ['Clear Quartz', 'Smoked Glass'],
    variants: ['Standard Case', 'Wireless Qi2 Case (+$20)'],
    specs: [
      { label: 'Drivers', value: 'Dual Planar + Dynamic' },
      { label: 'Latency', value: '24ms Low-Latency Dongle' },
      { label: 'Protection', value: 'IP55 Sweat & Dust' },
      { label: 'Battery', value: '38 Hours Total' }
    ],
    description:
      'Transparent acoustic housing paired with planar magnetic tweeters for detailed vocal clarity and balanced bass.'
  },
  {
    sku: 'AETH-VTX49',
    name: 'Vortex Ergo Wireless Mouse',
    category: 'peripherals',
    categoryLabel: 'Accessories',
    price: 139,
    oldPrice: 159,
    stock: 4,
    rating: 4.9,
    reviewsCount: 73,
    badge: '49G LIGHTWEIGHT',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80',
    colors: ['#090d16', '#f1f5f9', '#ec4899'],
    colorNames: ['Carbon Black', 'Ghost White', 'Coral Pink'],
    variants: ['4K Receiver Included', '8K Pro Dock Bundle (+$30)'],
    specs: [
      { label: 'Sensor', value: 'PAW3950 32,000 DPI' },
      { label: 'Weight', value: '49 Grams Solid Shell' },
      { label: 'Switches', value: 'Optical 100M Clicks' },
      { label: 'Skates', value: '100% Virgin PTFE' }
    ],
    description:
      'Solid-shell magnesium-composite mouse engineered for accurate tracking, crisp optical switches, and 90-hour battery life.'
  },
  {
    sku: 'AETH-PHN9',
    name: 'Titan X9 Pro 5G Smartphone',
    category: 'mobiles',
    categoryLabel: 'Smartphones',
    price: 1099,
    oldPrice: 1249,
    stock: 14,
    rating: 4.9,
    reviewsCount: 212,
    badge: 'TITANIUM 5G',
    badgeType: 'cyan',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    colors: ['#0f172a', '#d4af37', '#10b981'],
    colorNames: ['Matte Black', 'Brushed Gold', 'Emerald Green'],
    variants: ['256GB / 16GB RAM', '1TB / 24GB RAM (+$200)'],
    specs: [
      { label: 'Display', value: '6.8" 144Hz LTPO AMOLED' },
      { label: 'Camera', value: '200MP Periscope Telephoto' },
      { label: 'Processor', value: 'Octa-Core 4nm SoC' },
      { label: 'Charging', value: '120W Fast Charge + Qi2' }
    ],
    description:
      'Grade-5 titanium flagship smartphone featuring a 200MP periscope telephoto camera, satellite SOS messaging, and 2-day battery life.'
  },
  {
    sku: 'AETH-CAM4K',
    name: 'Sentinel 360° AI CC Camera',
    category: 'security',
    categoryLabel: 'Security Cameras',
    price: 189,
    oldPrice: 239,
    stock: 22,
    rating: 4.8,
    reviewsCount: 94,
    badge: '4K NIGHT VISION',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=85',
    colors: ['#f8fafc', '#1e293b'],
    colorNames: ['Arctic White', 'Matte Charcoal'],
    variants: ['Single Unit PoE/Wi-Fi 7', '3-Cam Perimeter Pack (+$320)'],
    specs: [
      { label: 'Resolution', value: '4K HDR Low-Light Sensor' },
      { label: 'Pan / Tilt', value: '360° Auto-Tracking Gimbal' },
      { label: 'Detection', value: 'On-Device Person & Vehicle' },
      { label: 'Weatherproof', value: 'IP67 Weather Resistant' }
    ],
    description:
      'Dual-lens 4K low-light security camera with full-color night vision, encrypted local NVR storage, and instant mobile alerts.'
  },
  {
    sku: 'AETH-PEN2',
    name: 'Stylus Pro Electronic Pen',
    category: 'pens',
    categoryLabel: 'Smart Pens',
    price: 129,
    oldPrice: 149,
    stock: 29,
    rating: 4.9,
    reviewsCount: 143,
    badge: '16K PRESSURE',
    badgeType: 'purple',
    image:
      'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
    colors: ['#1e293b', '#d4af37', '#e2e8f0'],
    colorNames: ['Graphite Matte', 'Champagne Gold', 'Anodized Silver'],
    variants: ['Pro Stylus + 3 Nibs', 'Charging Dock Kit (+$35)'],
    specs: [
      { label: 'Sensitivity', value: '16,384 Pressure Levels' },
      { label: 'Latency', value: '1.8ms Low-Latency Tip' },
      { label: 'Tilt Range', value: '±60° Natural Shading' },
      { label: 'Charging', value: 'Magnetic Wireless + USB-C' }
    ],
    description:
      'CNC-aluminum smart stylus with natural paper-like tip resistance, programmable shortcut buttons, and palm rejection across tablets and laptops.'
  },
  {
    sku: 'AETH-FLD5',
    name: 'Fold Z5 Tri-Screen Smartphone',
    category: 'mobiles',
    categoryLabel: 'Smartphones',
    price: 1599,
    oldPrice: 1799,
    stock: 9,
    rating: 4.9,
    reviewsCount: 87,
    badge: 'FOLDABLE OLED',
    badgeType: 'pink',
    image:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=85',
    colors: ['#0f172a', '#059669', '#d4af37'],
    colorNames: ['Matte Black', 'Emerald Green', 'Champagne Gold'],
    variants: ['512GB / 16GB RAM', '1TB / 24GB RAM (+$250)'],
    specs: [
      { label: 'Unfolded Display', value: '8.0" 120Hz LTPO OLED' },
      { label: 'Hinge', value: 'Zero-Gap Titanium Hinge' },
      { label: 'Processor', value: 'Octa-Core 4nm Pro SoC' },
      { label: 'Stylus Support', value: 'Active Stylus Ready' }
    ],
    description:
      'Slim foldable smartphone that opens into an 8-inch multitasking tablet with desktop mode and durable glass protection.'
  },
  {
    sku: 'AETH-CAM2',
    name: 'Vigilant Dual-Lens Solar CC Camera',
    category: 'security',
    categoryLabel: 'Security Cameras',
    price: 249,
    oldPrice: 299,
    stock: 19,
    rating: 4.9,
    reviewsCount: 64,
    badge: 'SOLAR + 4G LTE',
    badgeType: 'cyan',
    image: '/images/solar-cc-camera.jpg',
    colors: ['#f8fafc', '#1e293b'],
    colorNames: ['Arctic White', 'Matte Charcoal'],
    variants: ['Wi-Fi 7 + Solar Panel', '4G LTE + Solar Off-Grid (+$50)'],
    specs: [
      { label: 'Optics', value: 'Dual 4K Wide + 12x Telephoto' },
      { label: 'Power', value: 'Integrated 8W Solar Array' },
      { label: 'Night Vision', value: 'Full-Color Spotlights' },
      { label: 'Storage', value: 'Encrypted 256GB Local' }
    ],
    description:
      'Wire-free dual-lens outdoor security camera combining a 180° wide lens with a 12x tracking zoom lens and continuous solar charging.'
  },
  {
    sku: 'AETH-PENX',
    name: 'Aether Laser-Pointer Smart Pen X',
    category: 'pens',
    categoryLabel: 'Smart Pens',
    price: 159,
    oldPrice: 189,
    stock: 21,
    rating: 4.8,
    reviewsCount: 52,
    badge: 'VOICE + LASER',
    badgeType: 'emerald',
    image: '/images/smart-pen-x.jpg',
    colors: ['#1e293b', '#d4af37'],
    colorNames: ['Carbon Graphite', 'Brushed Gold'],
    variants: ['Creator Studio Edition', 'Presentation Kit (+$40)'],
    specs: [
      { label: 'Tip Sensor', value: '16,384 Pressure Levels' },
      { label: 'Audio', value: 'Built-in Voice Memo Mic' },
      { label: 'Presenter', value: 'Air-Gesture + Digital Laser' },
      { label: 'Battery', value: '30 Days Standby / Fast Charge' }
    ],
    description:
      'Dual-purpose electronic stylus and presentation pointer with voice-to-text note capture, digital laser pointer, and a fine 0.4mm nib.'
  },
  {
    sku: 'AETH-MON49',
    name: 'Hyperion 49" Curved QD-OLED Monitor',
    category: 'peripherals',
    categoryLabel: 'Accessories',
    price: 1399,
    oldPrice: 1599,
    stock: 6,
    rating: 5.0,
    reviewsCount: 112,
    badge: '240HZ QD-OLED',
    badgeType: 'purple',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85',
    colors: ['#0f172a', '#e2e8f0'],
    colorNames: ['Matte Black Stand', 'Silver Aluminum'],
    variants: ['49" Dual-QHD 240Hz', '49" + Monitor Arm (+$120)'],
    specs: [
      { label: 'Panel', value: '49" 1800R Quantum-Dot OLED' },
      { label: 'Refresh Rate', value: '240Hz / 0.03ms GtG' },
      { label: 'Color', value: '99.3% DCI-P3 True Black 400' },
      { label: 'Hub', value: '140W USB-C KVM Switch' }
    ],
    description:
      'Super-ultrawide 32:9 QD-OLED display replacing dual 27-inch monitors with 0.03ms response time and a built-in USB-C KVM dock.'
  },
  {
    sku: 'AETH-PHN8L',
    name: 'Nova 8 Lite 5G Smartphone',
    category: 'mobiles',
    categoryLabel: 'Smartphones',
    price: 699,
    oldPrice: 799,
    stock: 27,
    rating: 4.8,
    reviewsCount: 176,
    badge: 'SLIM 5G',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=85',
    colors: ['#064e3b', '#1e293b', '#f8fafc'],
    colorNames: ['Emerald Glass', 'Matte Black', 'Ceramic White'],
    variants: ['256GB / 12GB RAM', '512GB / 16GB RAM (+$120)'],
    specs: [
      { label: 'Display', value: '6.5" 120Hz Flat OLED' },
      { label: 'Camera', value: '108MP OIS Night Camera' },
      { label: 'Thickness', value: '6.9mm Slim Body' },
      { label: 'Battery', value: '5500mAh 90W Charging' }
    ],
    description:
      'Lightweight 6.9mm smartphone with a glare-free 120Hz OLED display, stabilized 108MP night camera, and two-day battery life.'
  },
  {
    sku: 'AETH-CAM3I',
    name: 'Aegis Mini 360° Indoor AI Dome Cam',
    category: 'security',
    categoryLabel: 'Security Cameras',
    price: 119,
    oldPrice: 149,
    stock: 34,
    rating: 4.8,
    reviewsCount: 118,
    badge: 'PRIVACY SHUTTER',
    badgeType: 'cyan',
    image: '/images/indoor-dome-cam.jpg',
    colors: ['#f8fafc', '#1e293b'],
    colorNames: ['Matte Ivory', 'Charcoal'],
    variants: ['Single Indoor Dome', '4-Room Smart Pack (+$260)'],
    specs: [
      { label: 'Resolution', value: '4K UHD + HDR10' },
      { label: 'Privacy', value: 'Motorized Physical Lens Cover' },
      { label: 'Audio', value: 'Two-Way Talk & Sound Alerts' },
      { label: 'Storage', value: 'MicroSD + Encrypted Hub' }
    ],
    description:
      'Compact indoor panoramic security camera with a motorized privacy lens cover, motion tracking, and clear two-way audio.'
  },
  {
    sku: 'AETH-CAM4N',
    name: 'Fortress 8-Channel 4K NVR Security Kit',
    category: 'security',
    categoryLabel: 'Security Cameras',
    price: 749,
    oldPrice: 899,
    stock: 8,
    rating: 4.9,
    reviewsCount: 67,
    badge: '4TB LOCAL NVR',
    badgeType: 'pink',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=85',
    colors: ['#0f172a', '#e2e8f0'],
    colorNames: ['Matte Black', 'Arctic White'],
    variants: ['4 Cameras + 4TB NVR', '8 Cameras + 8TB NVR (+$450)'],
    specs: [
      { label: 'System', value: 'PoE+ 4K Continuous Recording' },
      { label: 'Storage', value: '4TB NVMe Pre-installed' },
      { label: 'Night Vision', value: '40m Infrared + Spotlights' },
      { label: 'Rating', value: 'IK10 & IP67 Weatherproof' }
    ],
    description:
      'Complete PoE surveillance kit with zero monthly subscription fees, license-plate clarity, and 24/7 encrypted local recording.'
  },
  {
    sku: 'AETH-PEN3E',
    name: 'E-Ink Note Pen & Digital Pad',
    category: 'pens',
    categoryLabel: 'Smart Pens',
    price: 239,
    oldPrice: 279,
    stock: 16,
    rating: 4.9,
    reviewsCount: 89,
    badge: 'ZERO-CHARGE PEN',
    badgeType: 'purple',
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85',
    colors: ['#1e293b', '#d4af37'],
    colorNames: ['Slate Graphite', 'Brushed Gold'],
    variants: ['10.3" Folio + EMR Pen', '13.3" Pad + Pen (+$140)'],
    specs: [
      { label: 'Stylus Tech', value: 'Battery-Free EMR Magnetic' },
      { label: 'Surface', value: 'Paper-Like Matte Screen' },
      { label: 'Text Sync', value: 'Handwriting-to-Text Export' },
      { label: 'Battery', value: '4 Weeks Standby' }
    ],
    description:
      'Distraction-free digital paper tablet paired with a battery-free EMR electronic pen that converts handwritten notes into searchable text.'
  },
  {
    sku: 'AETH-SPK360',
    name: 'Monolith 360° Hi-Fi Speaker',
    category: 'audio',
    categoryLabel: 'Audio',
    price: 449,
    oldPrice: 519,
    stock: 13,
    rating: 4.9,
    reviewsCount: 104,
    badge: 'DOLBY ATMOS',
    badgeType: 'cyan',
    image:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=85',
    colors: ['#0f172a', '#d4af37'],
    colorNames: ['Anodized Charcoal', 'Brushed Gold'],
    variants: ['Single Speaker Unit', 'Stereo Pair (+$399)'],
    specs: [
      { label: 'Drivers', value: '7-Array 360° Sound' },
      { label: 'Output', value: '240W Class-D Amplifier' },
      { label: 'Calibration', value: 'Auto Room Acoustic Tuning' },
      { label: 'Streaming', value: 'Wi-Fi 7 / AirPlay 2 / Lossless' }
    ],
    description:
      'Anodized aluminum omnidirectional home speaker that tunes itself to your room acoustics for rich 360-degree audio.'
  },
  {
    sku: 'AETH-LTP14',
    name: 'Blade 14" Ultralight Laptop',
    category: 'laptops',
    categoryLabel: 'Laptops',
    price: 1499,
    oldPrice: 1699,
    stock: 11,
    rating: 4.8,
    reviewsCount: 73,
    badge: '1.19KG ULTRALIGHT',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85',
    colors: ['#0f172a', '#e2e8f0'],
    colorNames: ['Matte Black', 'Platinum Silver'],
    variants: ['32GB / 1TB NVMe', '64GB / 2TB NVMe (+$240)'],
    specs: [
      { label: 'Display', value: '14.5" 3K 120Hz OLED Touch' },
      { label: 'Processor', value: '12-Core Mobile Workstation CPU' },
      { label: 'Weight', value: '1.19kg Magnesium Alloy' },
      { label: 'Battery', value: '22 Hours All-Day Use' }
    ],
    description:
      'Thin creator ultrabook combining a 3K touchscreen OLED display, quiet vapor-chamber cooling, and all-day battery life.'
  },
  {
    sku: 'AETH-RNG1',
    name: 'Pulse Ring Gen-2 Titanium',
    category: 'wearables',
    categoryLabel: 'Wearables',
    price: 299,
    oldPrice: 349,
    stock: 25,
    rating: 4.8,
    reviewsCount: 192,
    badge: 'HEALTH RING',
    badgeType: 'pink',
    image:
      'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?auto=format&fit=crop&w=800&q=85',
    colors: ['#d4af37', '#0f172a', '#cbd5e1'],
    colorNames: ['Brushed Gold', 'Matte Titanium', 'Brushed Silver'],
    variants: ['Sizing Kit + Ring', 'Ring + Wireless Charging Case (+$30)'],
    specs: [
      { label: 'Material', value: 'Scratch-Resistant PVD Titanium' },
      { label: 'Tracking', value: 'HRV, Sleep & Recovery' },
      { label: 'Waterproof', value: '100m / 10 ATM Swim-Proof' },
      { label: 'Battery', value: '9 Days Per Charge' }
    ],
    description:
      'Screen-free fitness and sleep tracking ring crafted from durable titanium to monitor heart rate, sleep stages, and daily recovery.'
  },
  {
    sku: 'AETH-DCK18',
    name: 'Nexus Thunderbolt 5 18-Port Dock',
    category: 'peripherals',
    categoryLabel: 'Accessories',
    price: 329,
    oldPrice: 379,
    stock: 17,
    rating: 4.9,
    reviewsCount: 68,
    badge: '120GBPS TB5',
    badgeType: 'cyan',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85',
    colors: ['#1e293b', '#94a3b8'],
    colorNames: ['Space Grey', 'Silver Alloy'],
    variants: ['180W Power Edition', '240W + NVMe Slot (+$60)'],
    specs: [
      { label: 'Bandwidth', value: '120Gbps Thunderbolt 5' },
      { label: 'Displays', value: 'Triple 4K 144Hz or Dual 8K' },
      { label: 'Networking', value: '10GbE Ethernet Port' },
      { label: 'Charging', value: '180W USB-C Power Delivery' }
    ],
    description:
      'Single-cable desk docking station with 120Gbps throughput, 10Gb Ethernet, multi-monitor support, and 180W laptop charging.'
  },
  {
    sku: 'AETH-DRN2M',
    name: 'AeroScout Mini 249g 4K FPV Drone',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 549,
    oldPrice: 649,
    stock: 15,
    rating: 4.8,
    reviewsCount: 91,
    badge: 'UNDER 249G',
    badgeType: 'emerald',
    image:
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=85',
    colors: ['#f8fafc', '#1e293b'],
    colorNames: ['Arctic White', 'Matte Black'],
    variants: ['Controller + 1 Battery', 'FPV Goggles + 3 Batteries (+$220)'],
    specs: [
      { label: 'Weight', value: '248g Lightweight Frame' },
      { label: 'Camera', value: '4K/120fps Vertical HDR' },
      { label: 'Flight Time', value: '38 Minutes Per Battery' },
      { label: 'Tracking', value: '360° Auto Subject Follow' }
    ],
    description:
      'Compact sub-249g foldable camera drone with crisp vertical 4K/120fps recording, subject tracking, and low-latency FPV support.'
  }
];

export const INITIAL_PRODUCTS = RAW_INITIAL_PRODUCTS.map((product) => ({
  ...product,
  id: product.sku
}));

export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'mobiles', label: 'Smartphones' },
  { id: 'security', label: 'Security Cameras' },
  { id: 'pens', label: 'Smart Pens' },
  { id: 'audio', label: 'Audio' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'peripherals', label: 'Accessories' },
  { id: 'drones', label: 'Drones' }
];
