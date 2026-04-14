export const companies = [
  // ─── ORIGINAL 5 COMPANIES ───
  {
    id: 'alpha',
    name: 'Alpha Oil',
    icon: '🛢️',
    color: '#ff6b35',
    colorDark: '#e85520',
    grad: 'linear-gradient(135deg,#ff6b35,#e85520)',
    shadow: 'rgba(255,107,53,0.3)',
    desc: 'Premium essential & aromatic oils crafted from nature\'s finest ingredients for wellness and beauty.',
    products: 16,
    founded: '2010',
    products_list: [
      { id: 'a1', name: 'Rose Petal Oil', icon: '🌹', desc: 'Pure steam-distilled rose petal oil for skin hydration, anti-aging, and aromatherapy. Rich in vitamins and antioxidants.', rating: 4.8, reviews: 312, stock: 85, badge: 'Bestseller', sizes: { '10ml': 299, '200ml': 1199, '500ml': 2599, '1L': 4799 } },
      { id: 'a2', name: 'Coconut Bliss Oil', icon: '🥥', desc: 'Cold-pressed virgin coconut oil for hair, skin, and cooking. 100% pure with no additives or preservatives.', rating: 4.9, reviews: 518, stock: 120, badge: 'Organic', sizes: { '10ml': 199, '200ml': 799, '500ml': 1799, '1L': 3299 } },
      { id: 'a3', name: 'Lavender Dream', icon: '💜', desc: 'Therapeutic-grade lavender essential oil for relaxation, stress relief, and better sleep quality.', rating: 4.7, reviews: 245, stock: 60, badge: 'Pure', sizes: { '10ml': 349, '200ml': 1399, '500ml': 2999, '1L': 5499 } },
      { id: 'a4', name: 'Peppermint Power', icon: '🌿', desc: '100% pure peppermint oil for refreshing aromatherapy, headache relief, and natural energy boost.', rating: 4.6, reviews: 189, stock: 95, badge: 'Fresh', sizes: { '10ml': 259, '200ml': 999, '500ml': 2299, '1L': 4199 } },
    ]
  },
  {
    id: 'fresh',
    name: 'FreshCare',
    icon: '🌸',
    color: '#00b894',
    colorDark: '#00a381',
    grad: 'linear-gradient(135deg,#00b894,#00a381)',
    shadow: 'rgba(0,184,148,0.3)',
    desc: 'Innovative skincare and personal care solutions powered by science and enriched by nature.',
    products: 18,
    founded: '2015',
    products_list: [
      { id: 'f1', name: 'Hydra Glow Serum', icon: '✨', desc: 'Advanced hyaluronic acid serum with vitamin C complex for deep hydration, brightening, and youthful skin.', rating: 4.9, reviews: 634, stock: 45, badge: 'Top Pick', sizes: { '10ml': 499, '200ml': 1999, '500ml': 4299, '1L': 7999 } },
      { id: 'f2', name: 'AloePure Moisturizer', icon: '🌵', desc: 'Lightweight aloe vera moisturizer with SPF 30. Non-greasy formula suitable for all skin types.', rating: 4.7, reviews: 421, stock: 110, badge: 'SPF 30', sizes: { '10ml': 299, '200ml': 1199, '500ml': 2699, '1L': 4999 } },
      { id: 'f3', name: 'Rose Toner', icon: '🌷', desc: 'Alcohol-free rose water toner that balances pH, tightens pores, and preps skin for better product absorption.', rating: 4.8, reviews: 285, stock: 78, badge: 'Vegan', sizes: { '10ml': 199, '200ml': 799, '500ml': 1799, '1L': 3299 } },
      { id: 'f4', name: 'Charcoal Cleanser', icon: '🖤', desc: 'Deep-pore cleansing gel with activated charcoal to remove impurities, excess oil, and environmental pollutants.', rating: 4.5, reviews: 198, stock: 55, badge: 'Detox', sizes: { '10ml': 349, '200ml': 1399, '500ml': 3099, '1L': 5699 } },
    ]
  },
  {
    id: 'green',
    name: 'GreenLife',
    icon: '🌱',
    color: '#6c5ce7',
    colorDark: '#5a4bd1',
    grad: 'linear-gradient(135deg,#6c5ce7,#5a4bd1)',
    shadow: 'rgba(108,92,231,0.3)',
    desc: 'Certified organic health supplements and wellness products for sustainable living and vitality.',
    products: 14,
    founded: '2018',
    products_list: [
      { id: 'g1', name: 'VitaGreen Drops', icon: '💚', desc: 'Concentrated organic greens blend with spirulina, chlorella, and moringa for daily nutrition and detox support.', rating: 4.7, reviews: 367, stock: 90, badge: 'Organic', sizes: { '10ml': 399, '200ml': 1599, '500ml': 3499, '1L': 6499 } },
      { id: 'g2', name: 'Immunity Boost', icon: '🛡️', desc: 'Powerful immune support formula with elderberry, zinc, and echinacea extract. Science-backed wellness blend.', rating: 4.8, reviews: 512, stock: 65, badge: 'Certified', sizes: { '10ml': 449, '200ml': 1799, '500ml': 3999, '1L': 7499 } },
      { id: 'g3', name: 'Omega Hemp Oil', icon: '🌻', desc: 'Premium full-spectrum hemp seed oil rich in omega 3, 6, and 9 fatty acids for heart and brain health.', rating: 4.6, reviews: 231, stock: 40, badge: 'Cold Press', sizes: { '10ml': 599, '200ml': 2399, '500ml': 5199, '1L': 9799 } },
      { id: 'g4', name: 'Green Tea Extract', icon: '🍵', desc: 'Potent green tea extract with high EGCG content for antioxidant protection, metabolism, and energy.', rating: 4.5, reviews: 178, stock: 88, badge: 'Antioxidant', sizes: { '10ml': 299, '200ml': 1199, '500ml': 2699, '1L': 4999 } },
    ]
  },
  {
    id: 'royal',
    name: 'RoyalFood',
    icon: '👑',
    color: '#fdcb6e',
    colorDark: '#e6b84e',
    grad: 'linear-gradient(135deg,#fdcb6e,#e6b84e)',
    shadow: 'rgba(253,203,110,0.3)',
    desc: 'Artisan gourmet food products and premium cooking ingredients for the discerning palate.',
    products: 12,
    founded: '2012',
    products_list: [
      { id: 'r1', name: 'Truffle Infused Oil', icon: '🍄', desc: 'Luxurious black truffle oil for drizzling on pasta, salads, and gourmet dishes. Made with authentic Italian truffles.', rating: 4.9, reviews: 445, stock: 35, badge: 'Luxury', sizes: { '10ml': 799, '200ml': 3199, '500ml': 6999, '1L': 12999 } },
      { id: 'r2', name: 'Saffron Gold Oil', icon: '🌸', desc: 'Rare saffron-infused cold press olive oil for authentic Mediterranean cooking. Each bottle contains 100 saffron threads.', rating: 4.8, reviews: 312, stock: 28, badge: 'Rare', sizes: { '10ml': 999, '200ml': 3999, '500ml': 8999, '1L': 16999 } },
      { id: 'r3', name: 'Avocado Press Oil', icon: '🥑', desc: 'First cold press avocado oil with buttery flavor profile. High smoke point, perfect for high-heat cooking.', rating: 4.7, reviews: 267, stock: 72, badge: 'Premium', sizes: { '10ml': 399, '200ml': 1599, '500ml': 3499, '1L': 6499 } },
      { id: 'r4', name: 'Walnut Royale Oil', icon: '🌰', desc: 'Artisan roasted walnut oil rich in omega-3 and polyphenols. Perfect for salad dressings and dessert drizzling.', rating: 4.6, reviews: 198, stock: 50, badge: 'Gourmet', sizes: { '10ml': 499, '200ml': 1999, '500ml': 4299, '1L': 7999 } },
    ]
  },
  {
    id: 'max',
    name: 'MaxTrade',
    icon: '⚡',
    color: '#e17055',
    colorDark: '#c96040',
    grad: 'linear-gradient(135deg,#e17055,#c96040)',
    shadow: 'rgba(225,112,85,0.3)',
    desc: 'Industrial-grade lubricants, technical oils, and performance fluids for machinery and automotive use.',
    products: 10,
    founded: '2008',
    products_list: [
      { id: 'm1', name: 'MaxLube Pro', icon: '⚙️', desc: 'High-performance synthetic lubricant for heavy machinery. Reduces friction, prevents wear, and extends equipment life.', rating: 4.7, reviews: 289, stock: 150, badge: 'Pro Grade', sizes: { '10ml': 199, '200ml': 799, '500ml': 1799, '1L': 3299 } },
      { id: 'm2', name: 'TurboShield Fluid', icon: '🔧', desc: 'Advanced turbine protection fluid with anti-corrosion additives. Suitable for extreme temperature environments.', rating: 4.8, reviews: 412, stock: 95, badge: 'Industrial', sizes: { '10ml': 299, '200ml': 1199, '500ml': 2699, '1L': 4999 } },
      { id: 'm3', name: 'CoolMax Radiator', icon: '❄️', desc: 'Long-life coolant concentrate with anti-freeze protection down to -40°C. Compatible with all metal types.', rating: 4.6, reviews: 167, stock: 200, badge: 'All Season', sizes: { '10ml': 149, '200ml': 599, '500ml': 1299, '1L': 2399 } },
      { id: 'm4', name: 'NanoClean Solvent', icon: '🔬', desc: 'Nano-technology powered industrial degreaser and cleaner for precision parts, electronics, and heavy equipment.', rating: 4.5, reviews: 134, stock: 80, badge: 'Nano Tech', sizes: { '10ml': 249, '200ml': 999, '500ml': 2199, '1L': 3999 } },
    ]
  },

  // ─── 5 NEW COMPANIES ADDED ───

  {
    id: 'tech',
    name: 'TechHaven',
    icon: '💻',
    color: '#0984e3',
    colorDark: '#74b9ff',
    grad: 'linear-gradient(135deg,#0984e3,#74b9ff)',
    shadow: 'rgba(9,132,227,0.3)',
    desc: 'Cutting-edge electronics, smart gadgets, and premium tech accessories for the modern digital lifestyle.',
    products: 24,
    founded: '2019',
    products_list: [
      { id: 't1', name: 'AeroPods Pro', icon: '🎧', desc: 'True wireless active noise-cancelling earbuds with 24-hour battery life and spatial audio.', rating: 4.9, reviews: 856, stock: 210, badge: 'Bestseller', sizes: { '1 Pack': 4999, '2 Pack': 8999 } },
      { id: 't2', name: 'Thunder Cable', icon: '🔌', desc: 'Braided 100W fast-charging USB-C cable. Ultra-durable design tested for 10,000+ bends.', rating: 4.7, reviews: 420, stock: 450, badge: 'Durable', sizes: { '1 Meter': 399, '2 Meters': 599, '3 Meters': 799 } },
      { id: 't3', name: 'Nova SmartWatch', icon: '⌚', desc: 'Fitness and health tracking smartwatch with heart rate monitor, AMOLED display, and waterproof build.', rating: 4.6, reviews: 315, stock: 85, badge: 'Trending', sizes: { 'Standard': 2999, 'Pro Edition': 4499 } },
      { id: 't4', name: 'ChargeMax 20K', icon: '🔋', desc: '20,000mAh high-capacity power bank with dual USB-C output and PD fast charging support.', rating: 4.8, reviews: 590, stock: 15, badge: 'Low Stock', sizes: { '1 Unit': 1499, '2 Units': 2799 } },
    ]
  },
  {
    id: 'fit',
    name: 'FitGear',
    icon: '🏋️',
    color: '#d63031',
    colorDark: '#ff7675',
    grad: 'linear-gradient(135deg,#d63031,#ff7675)',
    shadow: 'rgba(214,48,49,0.3)',
    desc: 'Professional grade fitness equipment and workout gear designed to elevate your home training.',
    products: 15,
    founded: '2021',
    products_list: [
      { id: 'fg1', name: 'Zen Yoga Mat', icon: '🧘', desc: '6mm extra thick, slip-resistant TPE yoga mat. Eco-friendly and perfect for daily home workouts.', rating: 4.8, reviews: 412, stock: 120, badge: 'Eco-Friendly', sizes: { 'Standard': 899, 'Extra Long': 1199 } },
      { id: 'fg2', name: 'FlexiBands Set', icon: '🪢', desc: 'Set of 5 premium latex resistance bands with handles, ankle straps, and a door anchor.', rating: 4.7, reviews: 298, stock: 65, badge: 'Kit', sizes: { '1 Set': 1299, '2 Sets': 2299 } },
      { id: 'fg3', name: 'IronGrip Dumbbells', icon: '💪', desc: 'Hexagonal neoprene coated dumbbells for comfortable grip and floor protection. Sold in pairs.', rating: 4.9, reviews: 540, stock: 40, badge: 'Heavy Duty', sizes: { '2.5 KG Pair': 999, '5 KG Pair': 1899, '10 KG Pair': 3499 } },
      { id: 'fg4', name: 'AeroShaker Bottle', icon: '🥤', desc: '700ml leak-proof protein shaker bottle with mixing wire whisk and pill storage compartment.', rating: 4.5, reviews: 185, stock: 300, badge: 'Essentials', sizes: { '1 Unit': 349, 'Pack of 2': 599 } },
    ]
  },
  {
    id: 'home',
    name: 'HomeLuxe',
    icon: '🛋️',
    color: '#e1b12c',
    colorDark: '#fbc531',
    grad: 'linear-gradient(135deg,#e1b12c,#fbc531)',
    shadow: 'rgba(225,177,44,0.3)',
    desc: 'Elegant home decor, luxury furnishings, and ambient essentials to make your space feel like a palace.',
    products: 20,
    founded: '2017',
    products_list: [
      { id: 'h1', name: 'Vanilla Soy Candle', icon: '🕯️', desc: 'Hand-poured 100% natural soy wax candle with Madagascar vanilla extract. 40-hour burn time.', rating: 4.9, reviews: 620, stock: 150, badge: 'Aroma', sizes: { 'Small (150g)': 499, 'Large (350g)': 999 } },
      { id: 'h2', name: 'Velvet Throw Pillow', icon: '🛏️', desc: 'Ultra-soft crushed velvet cushion covers. Hidden zipper design, available in multiple rich colors.', rating: 4.6, reviews: 310, stock: 85, badge: 'Decor', sizes: { '16x16 inch': 399, '20x20 inch': 599, 'Set of 4': 1499 } },
      { id: 'h3', name: 'Nordic Ceramic Vase', icon: '🏺', desc: 'Minimalist matte ceramic vase perfect for dried pampas grass or fresh floral arrangements.', rating: 4.8, reviews: 245, stock: 45, badge: 'Handcrafted', sizes: { 'Small': 799, 'Large': 1299 } },
      { id: 'h4', name: 'Luxe Diffuser', icon: '💨', desc: 'Ultrasonic essential oil diffuser with 7-color LED ambient light and auto shut-off safety feature.', rating: 4.7, reviews: 480, stock: 60, badge: 'Premium', sizes: { '300ml Tank': 1499, '500ml Tank': 1999 } },
    ]
  },
  {
    id: 'pet',
    name: 'PetJoy',
    icon: '🐾',
    color: '#00cec9',
    colorDark: '#55efc4',
    grad: 'linear-gradient(135deg,#00cec9,#55efc4)',
    shadow: 'rgba(0,206,201,0.3)',
    desc: 'Top-tier pet supplies, organic treats, and grooming essentials for your furry family members.',
    products: 12,
    founded: '2020',
    products_list: [
      { id: 'pj1', name: 'Salmon Jerky Treats', icon: '🐟', desc: 'Grain-free, single-ingredient wild Alaskan salmon jerky. Perfect for training and healthy skin.', rating: 4.9, reviews: 410, stock: 200, badge: 'Organic', sizes: { '100g Pack': 399, '250g Pack': 899, '500g Pack': 1599 } },
      { id: 'pj2', name: 'Oatmeal Pet Shampoo', icon: '🛁', desc: 'Soothing colloidal oatmeal and aloe vera shampoo. Relieves itchy skin and leaves a fresh scent.', rating: 4.7, reviews: 325, stock: 95, badge: 'Gentle', sizes: { '200ml': 449, '500ml': 899, '1L': 1499 } },
      { id: 'pj3', name: 'ToughChew Bone', icon: '🦴', desc: 'Indestructible rubber chew toy designed for aggressive chewers. Helps clean teeth and massage gums.', rating: 4.5, reviews: 580, stock: 150, badge: 'Durable', sizes: { 'Small': 299, 'Medium': 499, 'Large': 699 } },
      { id: 'pj4', name: 'Cloud Pet Bed', icon: '🛏️', desc: 'Orthopedic memory foam pet bed with a washable faux-fur cover for ultimate joint support.', rating: 4.8, reviews: 290, stock: 25, badge: 'Luxury', sizes: { 'Medium': 1999, 'Large': 2999, 'Extra Large': 4499 } },
    ]
  },
  {
    id: 'aqua',
    name: 'AquaPure',
    icon: '💧',
    color: '#3498db',
    colorDark: '#2980b9',
    grad: 'linear-gradient(135deg,#3498db,#2980b9)',
    shadow: 'rgba(52,152,219,0.3)',
    desc: 'Premium natural mineral water and nutrient-infused hydration beverages sourced from pristine springs.',
    products: 8,
    founded: '2016',
    products_list: [
      { id: 'aq1', name: 'Alkaline Spring Water', icon: '🧊', desc: 'Naturally alkaline water with a pH of 8.2. Rich in essential minerals for optimal daily hydration.', rating: 4.8, reviews: 650, stock: 500, badge: 'Bestseller', sizes: { '500ml': 40, '1L': 75, 'Pack of 6 (1L)': 400 } },
      { id: 'aq2', name: 'Citrus Detox Water', icon: '🍋', desc: 'Zero-calorie sparkling water infused with real lemon and lime extracts. Refreshing and crisp.', rating: 4.6, reviews: 280, stock: 150, badge: 'Sparkling', sizes: { '330ml Can': 60, 'Pack of 6': 320, 'Pack of 12': 600 } },
      { id: 'aq3', name: 'Berry Electrolyte', icon: '🍓', desc: 'Mixed berry flavored hydration drink packed with 5 essential electrolytes. Perfect post-workout.', rating: 4.7, reviews: 310, stock: 220, badge: 'Sports', sizes: { '500ml Bottle': 80, 'Pack of 4': 300 } },
      { id: 'aq4', name: 'Glass Art Edition', icon: '🍾', desc: 'Limited edition natural mineral water served in a beautifully crafted reusable glass bottle.', rating: 4.9, reviews: 145, stock: 40, badge: 'Limited', sizes: { '750ml Glass': 299, 'Pack of 2': 549 } },
    ]
  }
];