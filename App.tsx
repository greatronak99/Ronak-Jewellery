
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ShopByCategoryPage from './components/ShopByCategoryPage';
import ProductDetailPage from './components/ProductDetailPage';
import EnquiryModal from './components/EnquiryModal';
import ToastNotification from './components/ToastNotification';
import LoginPage from './components/LoginPage';
import AdminPage from './components/AdminPage';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_BANNERS, INITIAL_SITE_CONTENT, INITIAL_SEO_SETTINGS, NAV_LINKS_TOP } from './constants';
import { Subcategory, Category, Product, Banner, SiteContent, SeoSettings } from './types';
import { ChevronDown, ChevronRight } from 'lucide-react';

const TopNav: React.FC<{ onNavigate: (page: string, state?: any) => void; categories: Category[] }> = ({ onNavigate, categories }) => {
    
    const handleCategoryClick = (category: Category) => {
        onNavigate('shop', { view: 'subcategories', categoryId: category.id });
    };

    const handleSubcategoryClick = (subcategory: Subcategory) => {
        onNavigate('shop', { view: 'products', subcategoryId: subcategory.id, categoryId: subcategory.categoryId });
    };

    return (
        <nav className="bg-white shadow-sm hidden md:block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ul className="flex items-center justify-center h-12 text-sm font-medium text-gray-600 space-x-8">
                    {NAV_LINKS_TOP.map(link => {
                        if (link.name === "Shop by Category") {
                            return (
                                <li key={link.name} className="group relative">
                                    <button onClick={() => onNavigate('shop')} className="hover:text-[#D1A488] transition-colors pb-1 flex items-center">
                                        {link.name}
                                        <ChevronDown size={16} className="ml-1 group-hover:rotate-180 transition-transform" />
                                    </button>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 z-20 w-56 bg-white shadow-lg rounded-md mt-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-4">
                                        <ul className="py-2">
                                            {categories.map(category => (
                                                <li key={category.id} className="relative group/sub">
                                                    <button onClick={() => handleCategoryClick(category)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 flex justify-between items-center">
                                                        <span>{category.name}</span>
                                                        {category.subcategories.length > 0 && <ChevronRight size={16} />}
                                                    </button>
                                                    {category.subcategories.length > 0 && (
                                                        <div className="absolute top-0 left-full z-30 w-56 bg-white shadow-lg rounded-md ml-1 opacity-0 group-hover/sub:opacity-100 invisible group-hover/sub:visible transition-all duration-300">
                                                            <ul className="py-2">
                                                                {category.subcategories.map(sub => (
                                                                    <li key={sub.id}>
                                                                        <button onClick={() => handleSubcategoryClick(sub)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                                                                            {sub.name}
                                                                        </button>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            );
                        }
                        return (
                            <li key={link.name}>
                                <button onClick={() => link.action && onNavigate(link.action)} className="hover:text-[#D1A488] transition-colors pb-1">{link.name}</button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
};

const CheckoutPage: React.FC<{ productId: string, allProducts: Product[], onNavigate: (page: string, state?: any) => void }> = ({ productId, allProducts, onNavigate }) => {
    const product = allProducts.find(p => p.id === productId);

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-serif">Product not found</h2>
                <button onClick={() => onNavigate('shop')} className="mt-4 text-[#D1A488] hover:underline">Go to Shop</button>
            </div>
        );
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <h1 className="text-3xl font-serif mb-8 text-center animated-underline">Checkout</h1>
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-xl font-semibold mb-4 font-serif">Order Summary</h2>
                <div className="flex items-center gap-4 border-b pb-4 mb-4">
                    <img src={product.images[0].src} alt={product.name} className="w-20 h-20 rounded-md object-cover" />
                    <div className="flex-grow">
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.metalType} | {product.weight}g</p>
                    </div>
                    <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
                </div>
                <div className="text-right">
                    <p className="text-lg font-bold">Total: {formatPrice(product.price)}</p>
                    <button className="mt-4 bg-[#D1A488] text-white py-2 px-8 rounded-lg font-semibold hover:bg-opacity-90 transition-colors shadow-lg shadow-amber-200">
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    // Centralized state for all dynamic data
    const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
    const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
    const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
    const [siteContent, setSiteContent] = useState<SiteContent>(INITIAL_SITE_CONTENT);
    const [seoSettings, setSeoSettings] = useState<SeoSettings>(INITIAL_SEO_SETTINGS);

    // UI State
    const [page, setPage] = useState('home');
    const [pageState, setPageState] = useState<any>({});
    const [isAdmin, setIsAdmin] = useState(false);
    
    // New state for features
    const [cart, setCart] = useState<Product[]>([]);
    const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
    const [productForEnquiry, setProductForEnquiry] = useState<Product | null>(null);
    const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

    useEffect(() => {
        document.title = seoSettings.siteTitle;
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', seoSettings.metaDescription);
        }
    }, [seoSettings]);

    const navigate = (newPage: string, newState: Record<string, any> = {}) => {
        let url = newPage === 'home' ? '/' : `/${newPage}`;
        if (newPage === 'product' && newState.productId) {
            url = `/product/${newState.productId}`;
        } else if (newPage === 'checkout' && newState.productId) {
            url = `/checkout/${newState.productId}`;
        }
        window.history.pushState({ page: newPage, pageState: newState, isAdmin }, '', url);
        setPage(newPage);
        setPageState(newState);
        window.scrollTo(0, 0);
    };

    const handlePopState = useCallback((event: PopStateEvent) => {
        if (event.state) {
            const { page: newPage, pageState: newPageState, isAdmin: newIsAdmin } = event.state;
            setPage(newPage || 'home');
            setPageState(newPageState || {});
            setIsAdmin(newIsAdmin || false);
        }
    }, []);

    useEffect(() => {
        window.addEventListener('popstate', handlePopState);

        const path = window.location.pathname;
        const segments = path.split('/').filter(Boolean);
        let initialState: { page: string, pageState: any, isAdmin: boolean } = { page: 'home', pageState: {}, isAdmin: false };
        
        if (segments[0] === 'product' && segments[1]) {
            initialState = { page: 'product', pageState: { productId: segments[1] }, isAdmin: false };
        } else if (segments[0] === 'checkout' && segments[1]) {
            initialState = { page: 'checkout', pageState: { productId: segments[1] }, isAdmin: false };
        } else if (segments[0] === 'admin') {
            initialState = { page: isAdmin ? 'admin' : 'login', pageState: {}, isAdmin: false };
        } else if (segments[0] === 'login') {
            initialState = { page: 'login', pageState: {}, isAdmin: false };
        } else if (segments[0] === 'shop') {
            initialState = { page: 'shop', pageState: {}, isAdmin: false };
        }

        window.history.replaceState(initialState, '');
        setPage(initialState.page);
        setPageState(initialState.pageState);

        return () => window.removeEventListener('popstate', handlePopState);
    }, [handlePopState, isAdmin]);

    const showToast = (message: string) => {
        setToast({ message, visible: true });
        setTimeout(() => setToast({ message: '', visible: false }), 3000);
    };
    
    const handleAddToCart = (product: Product) => {
        setCart(prev => [...prev, product]);
        showToast('✅ Product added to cart successfully.');
    };

    const handleBuyNow = (product: Product) => {
        showToast(`🚀 Proceeding to checkout...`);
        navigate('checkout', { productId: product.id });
    };

    const handleOpenEnquiryModal = (product: Product) => {
        setProductForEnquiry(product);
        setIsEnquiryModalOpen(true);
    };

    const handleCloseEnquiryModal = () => {
        setIsEnquiryModalOpen(false);
        setProductForEnquiry(null);
    };
    
    const handleLogin = () => {
        setIsAdmin(true);
        navigate('admin');
    };

    const handleLogout = () => {
        setIsAdmin(false);
        navigate('home');
    };
    
    const renderPage = () => {
        if (page === 'admin') {
            return isAdmin ? <AdminPage 
                products={products} setProducts={setProducts}
                categories={categories} setCategories={setCategories}
                banners={banners} setBanners={setBanners}
                siteContent={siteContent} setSiteContent={setSiteContent}
                seoSettings={seoSettings} setSeoSettings={setSeoSettings}
                onLogout={handleLogout}
            /> : <LoginPage onLogin={handleLogin} />;
        }
        if (page === 'login') {
            return <LoginPage onLogin={handleLogin} />;
        }
        if (page === 'shop') {
            return <ShopByCategoryPage 
                initialState={pageState} 
                onNavigate={navigate} 
                allProducts={products.filter(p => p.isVisible)}
                allCategories={categories}
                onViewDetails={(productId) => navigate('product', { productId })}
                onAddToCart={handleAddToCart}
                onEnquire={handleOpenEnquiryModal}
            />;
        }
        if (page === 'product') {
            return <ProductDetailPage
                productId={pageState.productId}
                allProducts={products}
                onAddToCart={handleAddToCart}
                onEnquire={handleOpenEnquiryModal}
                onBack={() => window.history.back()}
                onBuyNow={handleBuyNow}
            />;
        }
        if (page === 'checkout') {
            return <CheckoutPage 
                productId={pageState.productId}
                allProducts={products}
                onNavigate={navigate}
            />
        }
        return <HomePage 
            onNavigate={navigate}
            banners={banners}
            products={products.filter(p => p.isVisible)}
            categories={categories}
            onViewDetails={(productId) => navigate('product', { productId })}
            onAddToCart={handleAddToCart}
            onEnquire={handleOpenEnquiryModal}
        />;
    };
    
    const showHeaderFooter = page !== 'admin' && page !== 'login';

    return (
        <div className="flex flex-col min-h-screen bg-[#FFFBF9]">
            {showHeaderFooter && <Header onNavigate={navigate} categories={categories} contactPhone={siteContent.contact.phone} cartCount={cart.length} />}
            {showHeaderFooter && <TopNav onNavigate={navigate} categories={categories} />}
            <main className="flex-grow">
                {renderPage()}
            </main>
            {showHeaderFooter && <Footer onNavigate={navigate} siteContent={siteContent} />}
            
            <EnquiryModal 
                isOpen={isEnquiryModalOpen}
                onClose={handleCloseEnquiryModal}
                product={productForEnquiry}
            />
            <ToastNotification 
                message={toast.message}
                visible={toast.visible}
            />
        </div>
    );
};

export default App;
