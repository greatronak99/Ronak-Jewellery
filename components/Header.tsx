import React, { useState, useEffect } from 'react';
import { NAV_LINKS_TOP } from '../constants';
import { Search, Menu, User, ShoppingCart, X, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { Category } from '../types';

interface HeaderProps {
    onNavigate: (page: string, state?: any) => void;
    categories: Category[];
    contactPhone: string;
    cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, categories, contactPhone, cartCount }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [mobileNavView, setMobileNavView] = useState('main'); // 'main', 'categories', 'subcategories'
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
                setIsSearchOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    const handleNavClick = (action: string, state: any = {}) => {
        setIsMenuOpen(false);
        setMobileNavView('main');
        setSelectedCategory(null);
        onNavigate(action, state);
    };

    const handleMenuOpen = () => {
        setIsMenuOpen(true);
        setMobileNavView('main');
        setSelectedCategory(null);
    }
    
    const renderMobileMenu = () => {
        if (mobileNavView === 'subcategories' && selectedCategory) {
            return (
                <div>
                    <div className="flex items-center p-4 border-b">
                        <button onClick={() => setMobileNavView('categories')} className="mr-4"><ChevronLeft size={24} /></button>
                        <h3 className="font-semibold">{selectedCategory.name}</h3>
                    </div>
                    <ul className="space-y-2 p-4">
                        {selectedCategory.subcategories.map(sub => (
                             <li key={sub.id}>
                                <button onClick={() => handleNavClick('shop', { view: 'products', subcategoryId: sub.id, categoryId: sub.categoryId })} className="block w-full text-left py-2 text-gray-700 hover:text-[#D1A488] transition-colors">{sub.name}</button>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }

        if (mobileNavView === 'categories') {
            return (
                <div>
                    <div className="flex items-center p-4 border-b">
                        <button onClick={() => setMobileNavView('main')} className="mr-4"><ChevronLeft size={24} /></button>
                        <h3 className="font-semibold">Shop by Category</h3>
                    </div>
                    <ul className="space-y-2 p-4">
                        {categories.map(category => (
                            <li key={category.id}>
                                <button 
                                    onClick={() => {
                                        if (category.subcategories.length > 0) {
                                            setSelectedCategory(category);
                                            setMobileNavView('subcategories');
                                        } else {
                                            handleNavClick('shop', { view: 'products', categoryId: category.id });
                                        }
                                    }} 
                                    className="flex justify-between items-center w-full text-left py-2 text-gray-700 hover:text-[#D1A488] transition-colors"
                                >
                                    <span>{category.name}</span>
                                    {category.subcategories.length > 0 && <ChevronRight size={20} />}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }

        // Default: main view
        return (
            <ul className="space-y-4 p-4">
                {NAV_LINKS_TOP.map(link => {
                    if (link.name === "Shop by Category") {
                        return (
                            <li key={link.name}>
                                <button onClick={() => setMobileNavView('categories')} className="flex justify-between items-center w-full text-left py-2 text-gray-700 hover:text-[#D1A488] transition-colors">
                                    <span>{link.name}</span>
                                    <ChevronRight size={20} />
                                </button>
                            </li>
                        );
                    }
                    return (
                        <li key={link.name}>
                            <button onClick={() => link.action && handleNavClick(link.action)} className="block w-full text-left py-2 text-gray-700 hover:text-[#D1A488] transition-colors">{link.name}</button>
                        </li>
                    )
                })}
            </ul>
        );
    }

    return (
        <header className="sticky top-0 z-50 bg-[#FFFBF9] shadow-sm">
            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Left side */}
                    <div className="flex items-center">
                        <button onClick={handleMenuOpen} className="md:hidden mr-4 text-gray-600 hover:text-gray-800">
                            <Menu size={28} />
                        </button>
                        <button onClick={() => onNavigate('home')} className="text-2xl font-bold font-serif text-gray-800">Khushbu Jewellers</button>
                    </div>

                    {/* Center - Desktop Search Bar */}
                    <div className="hidden md:flex flex-grow max-w-xl mx-8">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search for Gold Jewellery, Diamond..."
                                className="w-full py-2.5 pl-4 pr-12 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#D1A488]"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <Search className="text-gray-400" size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        {/* Desktop Support */}
                        <div className="hidden md:flex items-center space-x-2">
                             <Phone size={22} className="text-gray-600" />
                             <div>
                                 <p className="text-xs text-gray-500">SUPPORT</p>
                                 <p className="text-sm font-medium">{contactPhone}</p>
                             </div>
                        </div>
                        
                        {/* Mobile Icons */}
                        <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="md:hidden text-gray-600 hover:text-[#D1A488]">
                            <Search size={24} />
                        </button>
                        <a href="#" className="relative text-gray-600 hover:text-[#D1A488]">
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#D1A488] text-xs font-bold text-white">
                                    {cartCount}
                                </span>
                            )}
                        </a>
                         <a href="#" className="hidden md:block text-gray-600 hover:text-[#D1A488]">
                            <User size={24} />
                        </a>
                    </div>
                </div>
            </div>
            
            {/* Mobile Search Bar */}
            {isSearchOpen && (
                 <div className="md:hidden px-4 pb-4">
                     <div className="relative w-full">
                         <input type="text" placeholder="Search..." className="w-full py-2 pl-4 pr-10 border rounded-full" />
                         <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            <Search className="text-gray-400" size={20} />
                         </div>
                     </div>
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`fixed inset-0 z-50 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
                <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setIsMenuOpen(false)}></div>
                <div className="relative w-80 max-w-[80vw] h-full bg-white shadow-xl flex flex-col">
                    <div className="flex items-center justify-between p-4 border-b">
                         <button onClick={() => handleNavClick('home')} className="text-lg font-bold font-serif">Khushbu Jewellers</button>
                        <button onClick={() => setIsMenuOpen(false)}>
                            <X size={24} />
                        </button>
                    </div>
                    <nav className="flex-grow overflow-y-auto">
                        {renderMobileMenu()}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;