export const SIDEBAR_SECTIONS = [
  {
    title: 'MENU',
    items: [
      {
        id: 'dashboards',
        label: 'Dashboards',
        icon: 'speedometer',
        children: [
          { id: 'analytics', label: 'Analytics' },
          { id: 'crm', label: 'CRM' },
          { id: 'ecommerce', label: 'Ecommerce' },
          { id: 'crypto', label: 'Crypto' },
          { id: 'projects', label: 'Projects' },
          { id: 'nft', label: 'NFT' },
          { id: 'job', label: 'Job' },
          { id: 'blog', label: 'Blog', badge: { text: 'New', variant: 'new' } },
        ],
      },
      { id: 'apps', label: 'Apps', icon: 'apps', hasChildren: true },
      {
        id: 'layouts',
        label: 'Layouts',
        icon: 'layouts',
        badge: { text: 'Hot', variant: 'hot' },
        hasChildren: true,
      },
    ],
  },
  {
    title: 'PAGES',
    items: [
      { id: 'authentication', label: 'Authentication', icon: 'userCircle', hasChildren: true },
      { id: 'pages', label: 'Pages', icon: 'pages', hasChildren: true },
      { id: 'landing', label: 'Landing', icon: 'rocket', hasChildren: true },
    ],
  },
  {
    title: 'COMPONENTS',
    items: [
      { id: 'base-ui', label: 'Base UI', icon: 'pencilRuler', hasChildren: true },
      { id: 'advance-ui', label: 'Advance UI', icon: 'stack', hasChildren: true },
      { id: 'widgets', label: 'Widgets', icon: 'widgets', hasChildren: false },
    ],
  },
];

export const DATE_RANGES = [
  '01 Jan, 2026 to 31 Jan, 2026',
  '01 Dec, 2025 to 31 Dec, 2025',
  '01 Oct, 2025 to 31 Dec, 2025',
  '01 Jan, 2025 to 31 Dec, 2025',
];

export const KPI_CARDS = [
  {
    id: 'earnings',
    label: 'TOTAL EARNINGS',
    change: '+16.24 %',
    trend: 'up',
    value: '$559.25k',
    linkText: 'View net earnings',
    icon: 'dollarCircle',
    iconColor: '#0ab39c',
    iconBg: 'rgba(10, 179, 156, 0.16)',
  },
  {
    id: 'orders',
    label: 'ORDERS',
    change: '-3.57 %',
    trend: 'down',
    value: '36,894',
    linkText: 'View all orders',
    icon: 'shoppingBag',
    iconColor: '#299cdb',
    iconBg: 'rgba(41, 156, 219, 0.16)',
  },
  {
    id: 'customers',
    label: 'CUSTOMERS',
    change: '+29.08 %',
    trend: 'up',
    value: '183.35M',
    linkText: 'See details',
    icon: 'userCircle',
    iconColor: '#f7b84b',
    iconBg: 'rgba(247, 184, 75, 0.16)',
  },
  {
    id: 'balance',
    label: 'MY BALANCE',
    change: '+0.00 %',
    trend: 'neutral',
    value: '$165.89k',
    linkText: 'Withdraw money',
    icon: 'wallet',
    iconColor: '#405189',
    iconBg: 'rgba(64, 81, 137, 0.16)',
  },
];

export const REVENUE_TIMEFRAMES = {
  ALL: {
    summary: {
      orders: '7,585',
      earnings: '$22.89k',
      refunds: '367',
      conversionRatio: '18.92%',
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    earnings: [89, 98, 68, 110, 78, 84, 51, 29, 92, 42, 88, 36],
    orders: [34, 65, 46, 68, 49, 61, 41, 44, 77, 52, 64, 67],
    refunds: [8, 12, 7, 17, 21, 11, 5, 7, 9, 14, 34, 26],
  },
  '1M': {
    summary: {
      orders: '1,248',
      earnings: '$6.42k',
      refunds: '41',
      conversionRatio: '21.40%',
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    earnings: [52, 61, 49, 75, 68, 81, 64, 59, 88, 72, 95, 84],
    orders: [28, 42, 35, 58, 46, 55, 49, 51, 69, 60, 74, 71],
    refunds: [5, 8, 6, 11, 9, 7, 6, 8, 10, 9, 13, 11],
  },
  '6M': {
    summary: {
      orders: '4,120',
      earnings: '$14.65k',
      refunds: '189',
      conversionRatio: '19.75%',
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    earnings: [64, 72, 58, 89, 70, 76, 58, 45, 82, 55, 79, 52],
    orders: [30, 50, 41, 62, 47, 57, 45, 48, 71, 54, 66, 60],
    refunds: [7, 10, 8, 14, 16, 10, 6, 7, 11, 12, 22, 18],
  },
  '1Y': {
    summary: {
      orders: '9,840',
      earnings: '$31.40k',
      refunds: '412',
      conversionRatio: '20.15%',
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    earnings: [78, 92, 74, 106, 85, 90, 63, 48, 99, 61, 94, 58],
    orders: [40, 68, 52, 74, 58, 66, 48, 50, 82, 59, 72, 70],
    refunds: [9, 13, 8, 18, 20, 12, 6, 8, 10, 15, 29, 22],
  },
};

export const LOCATION_SALES = [
  { id: 'canada', name: 'Canada', percent: 75, mapX: 205, mapY: 96, dotColor: '#405189' },
  { id: 'greenland', name: 'Greenland', percent: 47, mapX: 295, mapY: 50, dotColor: '#0ab39c' },
  { id: 'russia', name: 'Russia', percent: 82, mapX: 525, mapY: 82, dotColor: '#0ab39c' },
  { id: 'palestine', name: 'Palestine', percent: 61, mapX: 412, mapY: 138, dotColor: '#405189', showInBars: false },
];

export const INITIAL_BEST_SELLING_PRODUCTS = [
  // Page 1
  { id: 1, name: 'Classic Leather Bag', date: '12 May 2021', price: 65.0, orders: 48, stock: 320, amount: 3120, category: 'tshirt', bg: '#e8effa', color: '#405189' },
  { id: 2, name: 'Urban Running Shoes', date: '08 May 2021', price: 92.0, orders: 71, stock: 145, amount: 6532, category: 'helmet', bg: '#e6f7f4', color: '#0ab39c' },
  { id: 3, name: 'Minimalist Desk Lamp', date: '02 May 2021', price: 44.5, orders: 39, stock: 0, amount: 1735, category: 'chair', bg: '#fff5e6', color: '#f7b84b' },
  { id: 4, name: 'Ceramic Coffee Mug', date: '29 Apr 2021', price: 18.0, orders: 95, stock: 612, amount: 1710, category: 'cup', bg: '#fdece8', color: '#f06548' },
  { id: 5, name: 'Nordic Lounge Chair', date: '26 Apr 2021', price: 145.0, orders: 29, stock: 84, amount: 4205, category: 'sofa', bg: '#eaf5fc', color: '#299cdb' },
  // Page 2 (Matches Screenshot)
  { id: 6, name: 'Branded T-Shirts', date: '24 Apr 2021', price: 29.0, orders: 62, stock: 510, amount: 1798, category: 'tshirt', bg: '#f8e6e6', color: '#8f2d2d' },
  { id: 7, name: 'Bentwood Chair', date: '19 Mar 2021', price: 85.2, orders: 35, stock: 0, amount: 2982, category: 'chair', bg: '#f3f4f8', color: '#495057' },
  { id: 8, name: 'Borosil Paper Cup', date: '01 Mar 2021', price: 14.0, orders: 80, stock: 749, amount: 1120, category: 'cup', bg: '#f3f3f3', color: '#3b3f44' },
  { id: 9, name: 'One Seater Sofa', date: '11 Feb 2021', price: 127.5, orders: 56, stock: 0, amount: 7140, category: 'sofa', bg: '#f4f5f7', color: '#555b6d' },
  { id: 10, name: 'Stillbird Helmet', date: '17 Jan 2021', price: 54.0, orders: 74, stock: 805, amount: 3996, category: 'helmet', bg: '#eef7e8', color: '#5b8c3e' },
  // Page 3
  { id: 11, name: 'Smart Fitness Watch', date: '10 Jan 2021', price: 119.0, orders: 88, stock: 214, amount: 10472, category: 'helmet', bg: '#e8effa', color: '#405189' },
  { id: 12, name: 'Cotton Polo Shirt', date: '05 Jan 2021', price: 34.0, orders: 53, stock: 410, amount: 1802, category: 'tshirt', bg: '#e6f7f4', color: '#0ab39c' },
  { id: 13, name: 'Oak Dining Stool', date: '28 Dec 2020', price: 76.0, orders: 41, stock: 92, amount: 3116, category: 'chair', bg: '#fff5e6', color: '#f7b84b' },
  { id: 14, name: 'Velvet Accent Sofa', date: '19 Dec 2020', price: 198.0, orders: 24, stock: 0, amount: 4752, category: 'sofa', bg: '#fdece8', color: '#f06548' },
  { id: 15, name: 'Insulated Tumbler', date: '11 Dec 2020', price: 22.0, orders: 69, stock: 530, amount: 1518, category: 'cup', bg: '#eaf5fc', color: '#299cdb' },
];

export const TOP_SELLERS = [
  // Page 1
  { id: 1, company: 'Syntyce Solutions', owner: 'Liam Mercer', category: 'Furniture', stock: 3120, amount: 184500, growth: 64, color: '#405189', badge: 'S' },
  { id: 2, company: 'Micro Design', owner: 'Elena Carter', category: 'Kitchen Storage', stock: 2490, amount: 98400, growth: 71, color: '#0ab39c', badge: 'M' },
  { id: 3, company: 'Apex Gear', owner: 'Noah Bennett', category: 'Outdoor', stock: 4180, amount: 142300, growth: 53, color: '#f7b84b', badge: 'A' },
  { id: 4, company: 'Velvet Thread', owner: 'Maya Lin', category: 'Apparel', stock: 6150, amount: 76200, growth: 85, color: '#299cdb', badge: 'V' },
  { id: 5, company: 'Orbit Optics', owner: 'Lucas Gray', category: 'Accessories', stock: 1290, amount: 64100, growth: 44, color: '#f06548', badge: 'O' },
  // Page 2 (Matches Screenshot)
  { id: 6, company: 'iTest Factory', owner: 'Oliver Tyler', category: 'Bags and Wallets', stock: 8547, amount: 541200, growth: 32, color: '#405189', badge: 'iT' },
  { id: 7, company: 'Digitech Galaxy', owner: 'John Roberts', category: 'Watches', stock: 895, amount: 75030, growth: 79, color: '#3577f1', badge: 'DG' },
  { id: 8, company: 'Nesta Technologies', owner: 'Harley Fuller', category: 'Bike Accessories', stock: 3470, amount: 45600, growth: 90, color: '#f7b84b', badge: 'NT' },
  { id: 9, company: 'Zoetic Fashion', owner: 'James Bowen', category: 'Clothes', stock: 5488, amount: 29456, growth: 40, color: '#299cdb', badge: 'ZF' },
  { id: 10, company: 'Meta4Systems', owner: 'Zoe Dennis', category: 'Furniture', stock: 4100, amount: 11260, growth: 57, color: '#f06548', badge: 'M4' },
  // Page 3
  { id: 11, company: 'Force Medicines', owner: 'Ethan Ross', category: 'Health Care', stock: 3890, amount: 88200, growth: 68, color: '#0ab39c', badge: 'FM' },
  { id: 12, company: 'Themesbrand', owner: 'Sophia Patel', category: 'Digital Goods', stock: 9420, amount: 310500, growth: 92, color: '#405189', badge: 'TB' },
  { id: 13, company: 'Kestrel Living', owner: 'Clara Novak', category: 'Home Decor', stock: 2150, amount: 54900, growth: 49, color: '#f7b84b', badge: 'KL' },
  { id: 14, company: 'Pulse Audio', owner: 'Daniel Kim', category: 'Electronics', stock: 1640, amount: 119400, growth: 75, color: '#299cdb', badge: 'PA' },
  { id: 15, company: 'Boreal Craft', owner: 'Hannah Brooks', category: 'Bags and Wallets', stock: 2740, amount: 39800, growth: 61, color: '#f06548', badge: 'BC' },
];

export const STORE_VISITS = [
  { label: 'Direct', percent: 25.6, color: '#405189' },
  { label: 'Social', percent: 32.0, color: '#0ab39c' },
  { label: 'Email', percent: 23.8, color: '#f7b84b' },
  { label: 'Other', percent: 9.9, color: '#f06548' },
  { label: 'Referrals', percent: 8.7, color: '#299cdb' },
];

export const RECENT_ORDERS = [
  {
    id: '#VZ2112',
    customer: 'Alex Smith',
    avatarBg: '#405189',
    initials: 'AS',
    product: 'Clothes',
    amount: 109.0,
    vendor: 'Zoetic Fashion',
    status: 'Paid',
    rating: '5.0',
    votes: 61,
  },
  {
    id: '#VZ2111',
    customer: 'Jansh Brown',
    avatarBg: '#f06548',
    initials: 'JB',
    product: 'Kitchen Storage',
    amount: 149.0,
    vendor: 'Micro Design',
    status: 'Pending',
    rating: '4.5',
    votes: 61,
  },
  {
    id: '#VZ2109',
    customer: 'Ayaan Bowen',
    avatarBg: '#f7b84b',
    initials: 'AB',
    product: 'Bike Accessories',
    amount: 215.0,
    vendor: 'Nesta Technologies',
    status: 'Paid',
    rating: '4.9',
    votes: 89,
  },
  {
    id: '#VZ2108',
    customer: 'Prezy Mark',
    avatarBg: '#299cdb',
    initials: 'PM',
    product: 'Furniture',
    amount: 199.0,
    vendor: 'Syntyce Solutions',
    status: 'Unpaid',
    rating: '4.3',
    votes: 47,
  },
  {
    id: '#VZ2107',
    customer: 'Vihan Hudda',
    avatarBg: '#0ab39c',
    initials: 'VH',
    product: 'Bags and Wallets',
    amount: 330.0,
    vendor: 'iTest Factory',
    status: 'Paid',
    rating: '4.7',
    votes: 161,
  },
];

export const NOTIFICATIONS = [
  { id: 1, title: 'Your order #VZ2112 is placed', time: '2 min ago', type: 'success' },
  { id: 2, title: 'Bentwood Chair stock is empty', time: '1 hr ago', type: 'danger' },
  { id: 3, title: 'New seller Meta4Systems joined', time: '4 hrs ago', type: 'info' },
];
