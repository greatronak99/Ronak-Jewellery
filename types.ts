export interface ProductImage {
  src: string;
  colorName?: string;
  alt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Subcategory {
  id: string;
  name: string;
  imageSrc: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  imageSrc: string;
  subcategories: Subcategory[];
}

export interface Banner {
  id: string;
  imageSrcDesktop: string;
  imageSrcMobile: string;
  alt: string;
  linkType: 'none' | 'category' | 'subcategory' | 'product';
  linkTarget: string; // Will be categoryId, subcategoryId, or productId
}

export interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  images: ProductImage[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  metalType: 'Gold' | 'Silver' | 'Diamond' | 'Platinum' | 'Rose Gold';
  occasion: 'Wedding' | 'Casual' | 'Traditional' | 'Office Wear';
  gender: 'Men' | 'Women' | 'Unisex';
  isNew: boolean;
  popularity: number; // e.g., number of sales
  dateAdded: string; // ISO date string
  categoryId: string;
  subcategoryId: string;
  stock: number;
  productType: 'sale' | 'enquiry';
  discount?: number;
  offerTag?: string;
  isVisible: boolean;
  weight?: number; // in grams
  colors?: ProductColor[];
}

export interface ShowcaseCategory {
  id: string;
  title: string;
  products: Product[];
}

export interface Video {
  id: string;
  videoSrc: string;
  link: string;
}

export interface Testimonial {
    id: string;
    name: string;
    imageSrc: string;
    quote: string;
}

export interface FooterLinks {
    title: string;
    links: { name: string; url: string, action?: () => void }[];
}

export interface HimHerItem {
    id: string;
    label: 'Him' | 'Her';
    imageSrc: string;
    link: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  price: number;
  date: string; // ISO string
  status: 'Pending' | 'Shipped' | 'Completed' | 'Cancelled';
}

export interface Enquiry {
  id:string;
  name: string;
  contact: string; // email or phone
  productId: string;
  productName: string;
  message: string;
  date: string; // ISO string
  status: 'New' | 'Replied' | 'Resolved';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  status: 'Active' | 'Suspended';
  lastLogin: string; // ISO string
}

export interface AdminLog {
    id: string;
    timestamp: string; // ISO string
    adminName: string;
    action: string; // e.g., "Created product 'Gold Ring'"
}

export interface SiteContent {
    contact: {
        address: string;
        email: string;
        phone: string;
    };
    aboutUs: string;
    storeTiming: string;
}

export interface SeoSettings {
    siteTitle: string;
    metaDescription: string;
    keywords: string;
}