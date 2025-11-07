
import { Category, Product, FooterLinks, Banner, Video, Testimonial, ShowcaseCategory, HimHerItem, Subcategory, Order, Enquiry, User, AdminLog, SiteContent, SeoSettings, ProductImage } from './types';

export const NAV_LINKS_HEADER = [
  "Home", "Shop by Category", "New Arrival", "Personalized Jewellery", 
  "Bestsellers", "About Us", "Contact"
];

export const NAV_LINKS_TOP = [
    { name: "Home", action: 'home' },
    { name: "Shop by Category", action: 'shop' },
    { name: "New Arrival", action: '#' },
    { name: "Personalized Jewellery", action: '#' },
    { name: "Cart View", action: '#' },
    { name: "Track Your Order", action: '#' },
    { name: "Our Policy", action: '#' },
    { name: "About Us", action: '#' },
    { name: "Contact", action: '#' },
    { name: "My Account", action: '#' },
];

const subcategories: Record<string, Subcategory[]> = {
    anklets: [
        { id: 'sub_silver_anklets', name: 'Silver Anklets', imageSrc: 'https://i.ibb.co/Yc5Ynwv/a-removebg-preview.png', categoryId: 'cat_anklets' },
        { id: 'sub_silver_payal', name: 'Silver Payal', imageSrc: 'https://i.ibb.co/Yc5Ynwv/a-removebg-preview.png', categoryId: 'cat_anklets' },
        { id: 'sub_thread_anklet', name: 'Thread Anklet', imageSrc: 'https://i.ibb.co/Yc5Ynwv/a-removebg-preview.png', categoryId: 'cat_anklets' },
    ],
    bangles: [
        { id: 'sub_silver_bangles', name: 'Silver Bangles', imageSrc: 'https://i.ibb.co/b3j6Pqj/c-removebg-preview.png', categoryId: 'cat_bangles' },
        { id: 'sub_gold_bangles', name: 'Gold Bangles', imageSrc: 'https://i.ibb.co/b3j6Pqj/c-removebg-preview.png', categoryId: 'cat_bangles' },
        { id: 'sub_bracelets', name: 'Bracelets', imageSrc: 'https://i.ibb.co/b3j6Pqj/c-removebg-preview.png', categoryId: 'cat_bangles' },
    ],
    earrings: [
        { id: 'sub_studs', name: 'Studs', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', categoryId: 'cat_earrings' },
        { id: 'sub_jhumkas', name: 'Jhumkas', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', categoryId: 'cat_earrings' },
        { id: 'sub_hoops', name: 'Hoops', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', categoryId: 'cat_earrings' },
    ],
    neckpieces: [
        { id: 'sub_kundan', name: 'Kundan Necklace', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', categoryId: 'cat_neckpieces' },
        { id: 'sub_diamond_neck', name: 'Diamond Necklace', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', categoryId: 'cat_neckpieces' },
        { id: 'sub_gold_neck', name: 'Gold Necklace', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', categoryId: 'cat_neckpieces' },
    ],
    rings: [
        { id: 'sub_eng', name: 'Engagement Rings', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', categoryId: 'cat_rings' },
        { id: 'sub_couple', name: 'Couple Bands', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', categoryId: 'cat_rings' },
        { id: 'sub_silver_rings', name: 'Silver Rings', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', categoryId: 'cat_rings' },
    ],
    pendants: [
        { id: 'sub_gold_pendant', name: 'Gold Pendants', imageSrc: 'https://i.ibb.co/C03V9M4/studs.png', categoryId: 'cat_pendants' },
        { id: 'sub_diamond_pendant', name: 'Diamond Pendants', imageSrc: 'https://i.ibb.co/C03V9M4/studs.png', categoryId: 'cat_pendants' },
        { id: 'sub_charms', name: 'Charms', imageSrc: 'https://i.ibb.co/C03V9M4/studs.png', categoryId: 'cat_pendants' },
    ],
    religious: [
        { id: 'sub_idols', name: 'Idols', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', categoryId: 'cat_religious' },
        { id: 'sub_coins', name: 'Coins', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', categoryId: 'cat_religious' },
    ]
};


export const INITIAL_CATEGORIES: Category[] = [
    { id: 'cat_anklets', name: 'Anklets & Payal', imageSrc: 'https://i.ibb.co/Yc5Ynwv/a-removebg-preview.png', subcategories: subcategories.anklets },
    { id: 'cat_bangles', name: 'Bangles & Bracelets', imageSrc: 'https://i.ibb.co/b3j6Pqj/c-removebg-preview.png', subcategories: subcategories.bangles },
    { id: 'cat_earrings', name: 'Earrings', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', subcategories: subcategories.earrings },
    { id: 'cat_neckpieces', name: 'Neckpieces', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', subcategories: subcategories.neckpieces },
    { id: 'cat_rings', name: 'Rings', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', subcategories: subcategories.rings },
    { id: 'cat_pendants', name: 'Pendants & Charms', imageSrc: 'https://i.ibb.co/C03V9M4/studs.png', subcategories: subcategories.pendants },
    { id: 'cat_silver_pen', name: 'Silver Pen', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', subcategories: [] },
    { id: 'cat_nose_pin', name: 'Nose Pin', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', subcategories: [] },
    { id: 'cat_religious', name: 'Religious & Gift Items', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', subcategories: subcategories.religious },
];

export const SHOP_CATEGORIES: Category[] = INITIAL_CATEGORIES;

export const INITIAL_PRODUCTS: Product[] = Array.from({ length: 100 }, (_, i) => {
    const catIndex = i % INITIAL_CATEGORIES.length;
    const category = INITIAL_CATEGORIES[catIndex];
    const subcatIndex = category.subcategories.length > 0 ? i % category.subcategories.length : -1;
    const subcategory = subcatIndex !== -1 ? category.subcategories[subcatIndex] : {id: `sub_${category.id}`, name: category.name};
    const metals: Product['metalType'][] = ['Gold', 'Silver', 'Diamond', 'Platinum', 'Rose Gold'];
    const occasions: Product['occasion'][] = ['Wedding', 'Casual', 'Traditional', 'Office Wear'];
    const genders: Product['gender'][] = ['Men', 'Women', 'Unisex'];
    const stock = i % 10 === 0 ? 0 : Math.floor(Math.random() * 50) + 1;

    const hasColors = i % 4 === 0;
    const colors = hasColors ? [
        { name: 'Gold', hex: '#FFD700' },
        { name: 'Silver', hex: '#C0C0C0' },
        { name: 'Rose Gold', hex: '#B76E79' },
    ] : undefined;

    // FIX: Explicitly type the 'images' array to match the ProductImage interface.
    const images: ProductImage[] = [
        { src: `https://picsum.photos/id/${10 + i}/600/600`, alt: `Image 1 for ${subcategory.name} Style ${i + 1}` },
        { src: `https://picsum.photos/id/${20 + i}/600/600`, alt: `Image 2 for ${subcategory.name} Style ${i + 1}` },
        { src: `https://picsum.photos/id/${30 + i}/600/600`, alt: `Image 3 for ${subcategory.name} Style ${i + 1}` },
        { src: `https://picsum.photos/id/${40 + i}/600/600`, alt: `Image 4 for ${subcategory.name} Style ${i + 1}` }
    ];

    if (hasColors) {
        images[1].colorName = 'Silver';
        images[2].colorName = 'Rose Gold';
    }

    return {
        id: `prod${i + 1}`,
        name: `${subcategory.name} Style ${i + 1}`,
        description: `An exquisite piece of jewellery, perfect for any occasion. Made with the finest ${metals[i % metals.length]}.`,
        detailedDescription: "Indulge in the timeless allure of this masterfully crafted piece. Each detail is a testament to our commitment to quality and elegance. The brilliant shine of the metal is complemented by the intricate design, making it a perfect heirloom to be treasured for generations. Suitable for grand celebrations or adding a touch of sophistication to your everyday look.",
        images: images,
        price: parseFloat((Math.random() * (25000 - 500) + 500).toFixed(2)),
        originalPrice: Math.random() > 0.6 ? parseFloat((Math.random() * (35000 - 26000) + 26000).toFixed(2)) : undefined,
        rating: parseFloat((Math.random() * (5 - 3.8) + 3.8).toFixed(1)),
        reviewCount: Math.floor(Math.random() * 150) + 5,
        metalType: metals[i % metals.length],
        occasion: occasions[i % occasions.length],
        gender: genders[i % genders.length],
        isNew: Math.random() > 0.7,
        popularity: Math.floor(Math.random() * 500),
        dateAdded: new Date(new Date().getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        categoryId: category.id,
        subcategoryId: subcategory.id,
        stock: stock,
        productType: i % 15 === 0 ? 'enquiry' : (stock > 0 ? 'sale' : 'enquiry'),
        isVisible: true,
        discount: Math.random() > 0.8 ? 10 : 0,
        offerTag: Math.random() > 0.9 ? 'Limited Time Offer' : undefined,
        weight: parseFloat((Math.random() * (20 - 2) + 2).toFixed(2)),
        colors: colors,
    }
});

export const INITIAL_BANNERS: Banner[] = [
    {
        id: 'banner1',
        imageSrcDesktop: 'https://i.ibb.co/L5k9XzG/hero-banner-desktop.png',
        imageSrcMobile: 'https://i.ibb.co/Jq0x1vC/hero-banner-mobile.png',
        alt: 'Elegant diamond necklace',
        linkType: 'category',
        linkTarget: 'cat_neckpieces',
    },
    {
        id: 'banner2',
        imageSrcDesktop: 'https://i.ibb.co/Vv0hMS8/diwali-desktop.png',
        imageSrcMobile: 'https://i.ibb.co/gZ7g2Pq/diwali-mobile.png',
        alt: 'Collection of golden rings',
        linkType: 'category',
        linkTarget: 'cat_rings',
    }
];

export const FOUR_BANNER_DATA = {
    large: { id: 'b4-1', imageSrc: 'https://i.ibb.co/L5k9XzG/hero-banner-desktop.png', alt: 'Special offer', link: '#' },
    small: [
        { id: 'b4-2', imageSrc: 'https://i.ibb.co/3mSg2fB/necklace.png', alt: 'Necklaces', link: '#' },
        { id: 'b4-3', imageSrc: 'https://i.ibb.co/gDH0FjS/d-removebg-preview.png', alt: 'Rings', link: '#' },
        { id: 'b4-4', imageSrc: 'https://i.ibb.co/tZ5yKz4/earrings.png', alt: 'Earrings', link: '#' },
    ]
};

export const HIM_HER_DATA: HimHerItem[] = [
    { id: 'him', label: 'Him', imageSrc: 'https://i.ibb.co/V3Rk55q/him.png', link: '#' },
    { id: 'her', label: 'Her', imageSrc: 'https://i.ibb.co/L1j6d0C/her.png', link: '#' },
];

export const VIDEO_CAROUSEL_ITEMS: Video[] = Array.from({ length: 6 }, (_, i) => ({
    id: `video${i+1}`,
    videoSrc: `https://videos.pexels.com/video-files/3874215/3874215-sd_640_360_25fps.mp4`,
    link: '#',
}));

export const SINGLE_BANNER_1: Banner = { id: 'sb1', imageSrcDesktop: 'https://i.ibb.co/L5k9XzG/hero-banner-desktop.png', imageSrcMobile: 'https://i.ibb.co/Jq0x1vC/hero-banner-mobile.png', alt: 'Mid-season sale', linkType: 'none', linkTarget: '' };
export const SINGLE_BANNER_2: Banner = { id: 'sb2', imageSrcDesktop: 'https://i.ibb.co/Vv0hMS8/diwali-desktop.png', imageSrcMobile: 'https://i.ibb.co/gZ7g2Pq/diwali-mobile.png', alt: 'New collection', linkType: 'none', linkTarget: '' };

export const GRID_BANNERS: Banner[] = Array.from({ length: 4 }, (_, i) => ({
    id: `gb${i+1}`,
    imageSrcDesktop: `https://picsum.photos/id/10${i}/600/400`,
    imageSrcMobile: `https://picsum.photos/id/10${i}/400/300`,
    alt: `Promotion ${i+1}`,
    linkType: 'none', 
    linkTarget: ''
}));

export const FOOTER_DATA: { [key: string]: FooterLinks } = {
    quickLinks: {
        title: 'QUICK LINKS',
        links: [
            { name: 'Home', url: '#', action: () => {} },
            { name: 'Shop by Category', url: '#', action: () => {} },
            { name: 'New Arrival', url: '#' },
            { name: 'Personalised Jewellery', url: '#' },
            { name: 'Bestsellers', url: '#' },
            { name: 'Track Your Order', url: '#' },
        ],
    },
    info: {
        title: 'INFO',
        links: [
            { name: 'Our Policy', url: '#' },
            { name: 'About Us', url: '#' },
            { name: 'Contact', url: '#' },
            { name: 'My Account', url: '#' },
        ],
    },
};

export const SOCIAL_LINKS = [
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'Facebook', icon: 'Facebook', url: '#' },
    { name: 'WhatsApp', icon: 'MessageCircle', url: '#' },
];

export const FILTER_OPTIONS = {
    metalTypes: ['Gold', 'Silver', 'Diamond', 'Platinum', 'Rose Gold'],
    occasions: ['Wedding', 'Casual', 'Traditional', 'Office Wear'],
    genders: ['Men', 'Women', 'Unisex'],
};

export const INITIAL_ORDERS: Order[] = [
    { id: 'ord1', productId: 'prod1', productName: 'Silver Anklets Style 1', userId: 'user1', userName: 'Jane Doe', price: 1250, date: new Date().toISOString(), status: 'Shipped' },
    { id: 'ord2', productId: 'prod5', productName: 'Engagement Rings Style 5', userId: 'user2', userName: 'John Smith', price: 15000, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), status: 'Pending' },
    { id: 'ord3', productId: 'prod10', productName: 'Gold Bangles Style 10', userId: 'user1', userName: 'Jane Doe', price: 22000, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), status: 'Completed' },
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
    { id: 'enq1', name: 'Alice', contact: 'alice@example.com', productId: 'prod2', productName: 'Gold Bangles Style 2', message: 'Is this available in 22k gold?', date: new Date().toISOString(), status: 'New' },
    { id: 'enq2', name: 'Bob', contact: '123-456-7890', productId: 'prod15', productName: 'Couple Bands Style 15', message: 'Can you customize the engraving?', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), status: 'Replied' },
];

export const INITIAL_USERS: User[] = [
    { id: 'user1', name: 'Jane Doe', email: 'jane@example.com', role: 'User', status: 'Active', lastLogin: new Date().toISOString() },
    { id: 'user2', name: 'John Smith', email: 'john@example.com', role: 'User', status: 'Active', lastLogin: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'admin1', name: 'Admin', email: 'admin@example.com', role: 'Admin', status: 'Active', lastLogin: new Date().toISOString() },
];

export const INITIAL_LOGS: AdminLog[] = [
    { id: 'log1', timestamp: new Date().toISOString(), adminName: 'Admin', action: 'Logged in.' },
    { id: 'log2', timestamp: new Date(Date.now() - 60 * 1000).toISOString(), adminName: 'Admin', action: "Updated product 'prod1' stock to 20." },
    { id: 'log3', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), adminName: 'Admin', action: "Added new banner 'Diwali Sale'." },
];

export const INITIAL_SITE_CONTENT: SiteContent = {
    aboutUs: "Welcome to Khushbu Jewellers, where timeless elegance and masterful craftsmanship meet. For generations, we have been dedicated to creating exquisite pieces of jewellery that celebrate life's most cherished moments. Our collections feature a wide range of gold, diamond, and silver jewellery, each piece designed with passion and precision. We believe in quality, trust, and building lasting relationships with our customers.",
    contact: {
        address: "Khushbu Jewellers, CYB-5, Heavy Industrial Area, Phase II, Basni, Jodhpur, Rajasthan 342005",
        email: "info@khushbujewellers.com",
        phone: "+91 12345 67890"
    },
    storeTiming: "Mon - Sat: 10:00 AM - 8:00 PM"
};

export const INITIAL_SEO_SETTINGS: SeoSettings = {
    siteTitle: "Khushbu Jewellers - Exquisite Gold & Diamond Jewellery",
    metaDescription: "Discover timeless elegance at Khushbu Jewellers. We offer a wide range of gold, diamond, and silver jewellery for every occasion.",
    keywords: "jewellery, gold, diamond, silver, rings, necklaces, jodhpur"
};