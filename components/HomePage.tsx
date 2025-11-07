import React, { useState, useRef, useEffect } from 'react';
import ProductCard from './ProductCard';
import CategoryCard from './CategoryCard';
import { FOUR_BANNER_DATA, HIM_HER_DATA, VIDEO_CAROUSEL_ITEMS, SINGLE_BANNER_1, SINGLE_BANNER_2, GRID_BANNERS } from '../constants';
import { Banner, ShowcaseCategory, Video, HimHerItem, Category, Product } from '../types';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface HomePageProps {
    onNavigate: (page: string, state: any) => void;
    banners: Banner[];
    products: Product[];
    categories: Category[];
    onViewDetails: (productId: string) => void;
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
}

const Section: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => (
    <section className={`py-8 md:py-12 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
        </div>
    </section>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-serif text-center mb-8 animated-underline">{children}</h2>
);

const ShopByCategory: React.FC<{ onNavigate: (page: string, state: any) => void; categories: Category[] }> = ({ onNavigate, categories }) => {
    const duplicatedCategories = [...categories, ...categories];

    return (
        <Section>
            <SectionTitle>Shop by Category</SectionTitle>

            {/* Mobile & Tablet - Scrolling Carousel */}
            <div className="md:hidden mt-4 -mx-4">
                <div className="relative overflow-x-auto hide-scrollbar scrolling-carousel">
                    <div className="flex w-max scrolling-track">
                        {duplicatedCategories.map((category, index) => (
                            <div key={`${category.id}-${index}`} className="w-40 flex-shrink-0 mx-2">
                                <CategoryCard category={category} onNavigate={onNavigate} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Desktop - Centered Flex Grid */}
            <div className="hidden md:flex flex-wrap items-start justify-center gap-x-8 gap-y-12 mt-8">
                {categories.map(category => (
                    <div key={category.id} className="w-44">
                        <CategoryCard category={category} onNavigate={onNavigate} />
                    </div>
                ))}
            </div>
        </Section>
    );
};

const MainBannerSlider: React.FC<{ banners: Banner[], onNavigate: (page: string, state: any) => void, categories: Category[] }> = ({ banners, onNavigate, categories }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (banners.length > 0) {
              setCurrentSlide((prev) => (prev + 1) % banners.length);
            }
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentSlide, banners.length]);
    
    const handleBannerClick = (banner: Banner) => {
        if (banner.linkType === 'none') return;

        let state = {};
        if (banner.linkType === 'category') {
            state = { view: 'subcategories', categoryId: banner.linkTarget };
        } else if (banner.linkType === 'subcategory') {
            const parentCategory = categories.find(cat => 
                cat.subcategories && cat.subcategories.some(sub => sub.id === banner.linkTarget)
            );
            
            if(parentCategory) {
                 state = { view: 'products', subcategoryId: banner.linkTarget, categoryId: parentCategory.id };
            }
        }
        
        if (Object.keys(state).length > 0) {
            onNavigate('shop', state);
        }
    };
    
    if (!banners || banners.length === 0) {
        return (
            <div className="w-full bg-gray-200 aspect-[2/1] md:aspect-[3/1] flex items-center justify-center">
                <p className="text-gray-500">No banners available. Add one in the admin panel.</p>
            </div>
        );
    }
    
    return (
        <div className="relative w-full overflow-hidden">
            <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {banners.map(banner => (
                    <button onClick={() => handleBannerClick(banner)} key={banner.id} className="w-full flex-shrink-0" disabled={banner.linkType === 'none'}>
                        <picture>
                            <source media="(max-width: 768px)" srcSet={banner.imageSrcMobile} />
                            <img src={banner.imageSrcDesktop} alt={banner.alt} className="w-full h-auto object-cover" />
                        </picture>
                    </button>
                ))}
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {banners.map((_, index) => (
                    <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full ${currentSlide === index ? 'bg-white' : 'bg-white/50'}`}></button>
                ))}
            </div>
        </div>
    );
};

const TextBar: React.FC = () => (
    <div className="bg-[#FCE7F3] py-4 text-center">
        <p className="font-serif text-lg md:text-xl text-gray-800">Luxury Within Reach — Discover Silver Jewellery at Every Price Point.</p>
    </div>
);

const FourBannerGrid: React.FC = () => (
    <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href={FOUR_BANNER_DATA.large.link} className="md:col-span-3 rounded-lg overflow-hidden block group">
                <img src={FOUR_BANNER_DATA.large.imageSrc} alt={FOUR_BANNER_DATA.large.alt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </a>
            {FOUR_BANNER_DATA.small.map(banner => (
                 <a href={banner.link} key={banner.id} className="rounded-lg overflow-hidden block group aspect-square">
                    <img src={banner.imageSrc} alt={banner.alt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </a>
            ))}
        </div>
    </Section>
);

interface ProductShowcaseProps {
    title: string;
    products: Product[];
    onViewDetails: (productId: string) => void;
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({ title, products, onViewDetails, onAddToCart, onEnquire }) => (
    <Section>
        <SectionTitle>{title}</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {products.slice(0, 8).map(product => 
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewDetails={onViewDetails}
                    onAddToCart={onAddToCart}
                    onEnquire={onEnquire}
                />
            )}
        </div>
        <div className="text-center mt-12">
            <a href="#" className="font-bold text-[#D1A488] border-2 border-[#D1A488] py-2 px-8 rounded-full hover:bg-[#D1A488] hover:text-white transition-all duration-300">
                View All
            </a>
        </div>
    </Section>
);

const HimHerSection: React.FC = () => (
    <Section>
        <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            {HIM_HER_DATA.map(item => (
                <a href={item.link} key={item.id} className="relative w-full aspect-[4/3] rounded-lg overflow-hidden group block">
                    <img src={item.imageSrc} alt={item.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                        <h3 className="text-white text-3xl font-serif">{item.label}</h3>
                    </div>
                </a>
            ))}
        </div>
    </Section>
);

const CarouselVideo: React.FC<{ item: Video }> = ({ item }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);
    
    const togglePlay = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
            } else {
                videoRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    return (
        <a href={item.link} className="relative block w-full aspect-square rounded-lg overflow-hidden group shadow-lg">
            <video ref={videoRef} src={item.videoSrc} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-300 group-hover:bg-opacity-40 flex items-center justify-center">
                <button onClick={togglePlay} className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
                </button>
            </div>
        </a>
    );
};

const VideoCarousel: React.FC = () => {
    const scrollContainer = useRef<HTMLDivElement>(null);
    
    const scroll = (dir: 'left' | 'right') => {
        if (scrollContainer.current) {
            const scrollAmount = scrollContainer.current.clientWidth;
            scrollContainer.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <Section>
            <SectionTitle>Watch Our Jewellery Shine</SectionTitle>
            <div className="relative">
                <div ref={scrollContainer} className="flex items-center space-x-4 pb-4 overflow-x-auto hide-scrollbar">
                    {VIDEO_CAROUSEL_ITEMS.map(item => (
                        <div key={item.id} className="w-1/2 md:w-1/4 flex-shrink-0">
                            <CarouselVideo item={item} />
                        </div>
                    ))}
                </div>
                 <button onClick={() => scroll('left')} className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-12 h-12 bg-white/80 rounded-full shadow-md hover:bg-white transition-colors">
                    <ChevronLeft />
                </button>
                 <button onClick={() => scroll('right')} className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-12 h-12 bg-white/80 rounded-full shadow-md hover:bg-white transition-colors">
                    <ChevronRight />
                </button>
            </div>
        </Section>
    );
};

const SingleBannerDisplay: React.FC<{ banner: Banner }> = ({ banner }) => (
    <Section className="py-0 md:py-0">
        <a href="#">
            <picture>
                <source media="(max-width: 768px)" srcSet={banner.imageSrcMobile} />
                <img src={banner.imageSrcDesktop} alt={banner.alt} className="w-full h-auto object-cover" />
            </picture>
        </a>
    </Section>
);

const GridBanner: React.FC = () => (
    <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GRID_BANNERS.map(banner => (
                <a href={banner.linkTarget} key={banner.id} className="group block overflow-hidden rounded-lg">
                    <img src={banner.imageSrcDesktop} alt={banner.alt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </a>
            ))}
        </div>
    </Section>
);

const HomePage: React.FC<HomePageProps> = ({ onNavigate, banners, products, categories, onViewDetails, onAddToCart, onEnquire }) => {
    
    const getShowcaseData = (categoryId: string, title: string) => ({
      id: `show-${categoryId}`,
      title: title,
      products: products.filter(p => p.categoryId === categoryId),
    });
    
    const showcases = [
        getShowcaseData('cat_rings', 'Trending Rings'),
        getShowcaseData('cat_neckpieces', 'Elegant Neckpieces'),
        getShowcaseData('cat_bangles', 'Stylish Bracelets'),
        getShowcaseData('cat_anklets', 'Beautiful Anklets'),
        getShowcaseData('cat_earrings', 'Dazzling Earrings'),
    ];

    return (
        <>
            <MainBannerSlider banners={banners} onNavigate={onNavigate} categories={categories} />
            <ShopByCategory onNavigate={onNavigate} categories={categories} />
            <TextBar />
            <FourBannerGrid />
            {showcases.slice(0, 2).map(showcase => <ProductShowcase key={showcase.id} {...showcase} onViewDetails={onViewDetails} onAddToCart={onAddToCart} onEnquire={onEnquire} />)}
            <HimHerSection />
            <VideoCarousel />
            <SingleBannerDisplay banner={SINGLE_BANNER_1} />
            {showcases.slice(2, 5).map(showcase => <ProductShowcase key={showcase.id} {...showcase} onViewDetails={onViewDetails} onAddToCart={onAddToCart} onEnquire={onEnquire} />)}
            <SingleBannerDisplay banner={SINGLE_BANNER_2} />
            <GridBanner />
        </>
    );
};

export default HomePage;