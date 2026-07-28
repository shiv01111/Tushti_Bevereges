export const FLAVOURS = [
  {
    id: "litchi",
    name: "Litchi",
    emoji: "🍈",
    color: "#F06FA8",
    dark: "#D6377F",
    gradient: "from-pink-400 to-rose-500",
    bgLight: "bg-pink-50",
    description: "Sweet and floral litchi burst with tropical essence",
    tasteProfile: ["Sweet", "Floral", "Tropical"],
    hex: "#F06FA8",
    photo: "/products/litchi-studio.jpg",
    category: "Tropical",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    emoji: "🍓",
    color: "#FF4D5E",
    dark: "#D32030",
    gradient: "from-red-400 to-rose-600",
    bgLight: "bg-red-50",
    description: "Fresh picked strawberry with a tangy-sweet finish",
    tasteProfile: ["Tangy", "Sweet", "Fresh"],
    hex: "#FF4D5E",
    photo: "/products/strawberry-studio.jpg",
    category: "Berry",
  },
  {
    id: "blueberry",
    name: "Blueberry",
    emoji: "🫐",
    color: "#7C5CD6",
    dark: "#4C2A9E",
    gradient: "from-violet-500 to-purple-700",
    bgLight: "bg-violet-50",
    description: "Rich blueberry antioxidant goodness in every drop",
    tasteProfile: ["Rich", "Berry", "Antioxidant"],
    hex: "#7C5CD6",
    photo: "/products/blueberry-studio.jpg",
    category: "Berry",
  },
  {
    id: "mango",
    name: "Mango",
    emoji: "🥭",
    color: "#FBB034",
    dark: "#E8890B",
    gradient: "from-amber-400 to-orange-500",
    bgLight: "bg-amber-50",
    description: "King of fruits — authentic Alphonso mango flavour",
    tasteProfile: ["Sweet", "Juicy", "Tropical"],
    hex: "#FBB034",
    photo: "/products/mango-studio.jpg",
    category: "Tropical",
  },
  {
    id: "pineapple",
    name: "Pineapple",
    emoji: "🍍",
    color: "#E8C20B",
    dark: "#C79A00",
    gradient: "from-yellow-400 to-lime-500",
    bgLight: "bg-yellow-50",
    description: "Tropical pineapple with a refreshing zesty kick",
    tasteProfile: ["Tangy", "Tropical", "Zesty"],
    hex: "#E8C20B",
    photo: "/products/pineapple-studio.jpg",
    category: "Tropical",
  },
  {
    id: "guava",
    name: "Guava",
    emoji: "🍐",
    color: "#F2849E",
    dark: "#E45D6F",
    gradient: "from-lime-400 to-green-500",
    bgLight: "bg-rose-50",
    description: "Classic desi pink guava with a uniquely refreshing taste",
    tasteProfile: ["Earthy", "Sweet", "Refreshing"],
    hex: "#F2849E",
    photo: "/products/guava-studio.jpg",
    category: "Tropical",
  },
  {
    id: "jamun",
    name: "Jamun",
    emoji: "🫐",
    color: "#5B2C6F",
    dark: "#3B1847",
    gradient: "from-purple-700 to-indigo-900",
    bgLight: "bg-purple-50",
    description: "Rich desi jamun (black plum) flavour with a tangy-sweet tropical twist",
    tasteProfile: ["Tangy", "Rich", "Desi Special"],
    hex: "#5B2C6F",
    photo: "/products/jamun-studio.jpg",
    category: "Berry",
  },
];

export const PACK_SIZES = [
  {
    price: "₹10",
    volume: "125ml",
    label: "Mini Pack",
    desc: "Perfect for kids & on-the-go",
    color: "from-orange-400 to-amber-500",
    badge: "Best for Kids",
  },
  {
    price: "₹20",
    volume: "250ml",
    label: "Regular Pack",
    desc: "Ideal for family & refreshment",
    color: "from-primary to-secondary",
    badge: "Most Popular",
  },
];

export const WHY_TUSHTI = [
  {
    icon: "🌿",
    title: "Premium Ingredients",
    desc: "Sourced from the finest fruit farms across India. Every drop crafted with care.",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: "🍑",
    title: "Real Fruit Taste",
    desc: "No artificial flavours. Authentic fruit taste that takes you straight to the orchard.",
    color: "from-orange-400 to-red-400",
  },
  {
    icon: "💎",
    title: "Nata De Coco Goodness",
    desc: "Natural coconut jelly pieces in every bottle — a unique chewable experience.",
    color: "from-blue-400 to-cyan-500",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    desc: "Premium quality at pocket-friendly prices. Happiness shouldn't cost a fortune.",
    color: "from-yellow-400 to-amber-500",
  },
];

export const STATS = [
  { value: 7, suffix: "+", label: "Flavours" },
  { value: 2, suffix: "", label: "Pack Sizes" },
  { value: 100, suffix: "+", label: "Retail Points" },
  { value: 1, suffix: "", label: "Gujarat's Own Brand" },
];

export const TESTIMONIALS = [
  { name: "Ravi Patel", city: "Surat", rating: 5, text: "Mango flavour is absolutely incredible! Tastes just like fresh Alphonso mangoes.", avatar: "R" },
  { name: "Priya Shah", city: "Ahmedabad", rating: 5, text: "My kids love the Litchi and Strawberry variants. The Nata De Coco pieces are a fun surprise!", avatar: "P" },
  { name: "Mehul Joshi", city: "Rajkot", rating: 5, text: "As a retailer, the margins are great and customers keep coming back for more!", avatar: "M" },
  { name: "Neha Trivedi", city: "Vadodara", rating: 5, text: "Finally a desi fruit drink that competes with national brands. So proud of Gujarat!", avatar: "N" },
  { name: "Ajay Kumar", city: "Bharuch", rating: 5, text: "The Blueberry flavour is unique — haven't seen it at this price point elsewhere.", avatar: "A" },
  { name: "Sunita Verma", city: "Rajkot", rating: 5, text: "Smooth delivery, great taste, happy customers. Tushti is a winning product.", avatar: "S" },
];

export const FAQS = [
  {
    q: "What flavors are available?",
    a: "Tushti is available in 7 amazing flavours: Litchi, Strawberry, Blueberry, Mango, Pineapple, Guava, and Jamun. All flavours are available in both 125ml and 250ml pack sizes.",
  },
  {
    q: "Where can I buy Tushti?",
    a: "Tushti is available at retail stores across Rajkot and expanding rapidly across Gujarat. Contact us at 6356396104 or fill the contact form to find a retailer near you.",
  },
  {
    q: "How can I become a distributor?",
    a: "We welcome distributors across India! Fill out the Distributor Application form on our website or call us at 6356396104. Our team will get in touch within 24 hours.",
  },
  {
    q: "What sizes are available?",
    a: "Tushti comes in two convenient sizes: 125ml pack (₹10) — perfect for kids and on-the-go refreshment, and 250ml pack (₹20) — ideal for families and a fuller refreshment experience.",
  },
  {
    q: "Is it made with real fruit ingredients?",
    a: "Yes! Tushti is crafted with real fruit flavours and contains Nata De Coco — natural coconut jelly pieces that add a unique chewable texture. We use premium ingredients to ensure authentic taste.",
  },
  {
    q: "What is Nata De Coco?",
    a: "Nata De Coco is a natural chewy jelly made from coconut water through fermentation. It's a popular ingredient in Asian beverages, adding a fun texture and a mild coconut flavour to our drinks.",
  },
];

export const DISTRIBUTOR_BENEFITS = [
  { icon: "📈", title: "High Margins", desc: "Industry-leading profit margins with competitive pricing structure" },
  { icon: "🚀", title: "Growing Brand", desc: "Ride the wave of a fast-growing Gujarat-born beverage brand" },
  { icon: "📣", title: "Marketing Support", desc: "Full marketing collateral, digital support & display materials provided" },
  { icon: "⚡", title: "Fast Delivery", desc: "Reliable supply chain with quick turnaround and minimal stockouts" },
  { icon: "💪", title: "Strong Product Demand", desc: "High repeat purchase rate with a product consumers love" },
];

export const RETAILER_BENEFITS = [
  { icon: "🏪", title: "Fast Supply", desc: "Never run out of stock with our reliable and rapid supply network" },
  { icon: "💵", title: "Attractive Margins", desc: "Better margins than most national brands — earn more per unit sold" },
  { icon: "🎯", title: "Promotional Support", desc: "Seasonal promotions, offers and schemes to drive sales at your store" },
  { icon: "🖼️", title: "Display Materials", desc: "Eye-catching POS materials, stands, and branding provided free" },
];
