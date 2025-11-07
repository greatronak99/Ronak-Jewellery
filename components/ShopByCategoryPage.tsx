import React, { useState, useMemo } from 'react';
import { FILTER_OPTIONS } from '../constants';
import { Category, Subcategory, Product } from '../types';
import ProductCard from './ProductCard';
import { ChevronLeft, ChevronRight, X, SlidersHorizontal } from 'lucide-react';

const CategoryGrid: React.FC<{ categories: Category[]; onCategorySelect: (category: Category) => void }> = ({ categories, onCategorySelect }) => (
    <div className="p-4 md:p-8">
        <h2 className="text-2xl md:text-3xl font-serif text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-8">
            {categories.map(category => (
                <button key={category.id} onClick={() => onCategorySelect(category)} className="flex flex-col items-center text-center group">
                    <div className="relative w-full aspect-square bg-[#FDECF2] rounded-2xl p-3 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                        <img src={category.imageSrc} alt={category.name} className="w-full h-full object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className="mt-3 text-sm md:text-base font-medium text-gray-700">{category.name}</h3>
                </button>
            ))}
        </div>
    </div>
);

const SubcategoryGrid: React.FC<{ category: Category; onSubcategorySelect: (subcategory: Subcategory) => void; onBack: () => void; }> = ({ category, onSubcategorySelect, onBack }) => (
    <div className="p-4 md:p-8">
        <div className="flex items-center justify-center relative mb-8">
            <button onClick={onBack} className="absolute left-0 text-gray-600 hover:text-black">
                <ChevronLeft size={28} />
            </button>
            <h2 className="text-2xl md:text-3xl font-serif text-center">{category.name}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {category.subcategories.map(subcategory => (
                <button key={subcategory.id} onClick={() => onSubcategorySelect(subcategory)} className="flex flex-col items-center text-center group">
                    <div className="w-full aspect-square bg-white rounded-lg p-2 shadow-sm transition-shadow group-hover:shadow-md">
                        <img src={subcategory.imageSrc} alt={subcategory.name} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="mt-2 text-sm text-gray-600">{subcategory.name}</h3>
                </button>
            ))}
        </div>
    </div>
);

interface ProductListPageProps {
    subcategory: Subcategory;
    allProducts: Product[];
    onBack: () => void;
    onViewDetails: (productId: string) => void;
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
}

const ProductListPage: React.FC<ProductListPageProps> = ({ subcategory, allProducts, onBack, onViewDetails, onAddToCart, onEnquire }) => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        minPrice: 0,
        maxPrice: 30000,
        metalTypes: [] as string[],
        occasions: [] as string[],
        sortBy: 'popular',
    });

    const products = useMemo(() => {
        let filtered = allProducts.filter(p => p.subcategoryId === subcategory.id);

        // Apply filters
        if (filters.search) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
        }
        filtered = filtered.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);
        if (filters.metalTypes.length > 0) {
            filtered = filtered.filter(p => filters.metalTypes.includes(p.metalType));
        }
        if (filters.occasions.length > 0) {
            filtered = filtered.filter(p => filters.occasions.includes(p.occasion));
        }

        // Apply sorting
        switch (filters.sortBy) {
            case 'newest':
                filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
                break;
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'popular':
            default:
                filtered.sort((a, b) => b.popularity - a.popularity);
                break;
        }

        return filtered;
    }, [subcategory, filters, allProducts]);

    const handleFilterChange = (filterName: string, value: any) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };
    
    const handleCheckboxChange = (filterName: 'metalTypes' | 'occasions', value: string) => {
        const currentValues = filters[filterName];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        handleFilterChange(filterName, newValues);
    };

    const resetFilters = () => {
        setFilters({
            search: '',
            minPrice: 0,
            maxPrice: 30000,
            metalTypes: [],
            occasions: [],
            sortBy: 'popular',
        });
    };

    const FilterContent = () => (
        <div className="space-y-6 text-sm">
            <div>
                <label className="font-semibold block mb-2">Search</label>
                <input type="text" placeholder="Product name..." value={filters.search} onChange={e => handleFilterChange('search', e.target.value)} className="w-full border rounded-md px-3 py-2" />
            </div>
            <div>
                <label className="font-semibold block mb-2">Price Range</label>
                <div className="flex items-center justify-between mb-2">
                    <span>₹{filters.minPrice}</span>
                    <span>₹{filters.maxPrice}</span>
                </div>
                <input type="range" min="0" max="30000" value={filters.maxPrice} onChange={e => handleFilterChange('maxPrice', parseInt(e.target.value))} className="w-full" />
            </div>
            <div>
                <h4 className="font-semibold mb-2">Metal Type</h4>
                <div className="space-y-2">
                {FILTER_OPTIONS.metalTypes.map(metal => (
                    <label key={metal} className="flex items-center">
                        <input type="checkbox" checked={filters.metalTypes.includes(metal)} onChange={() => handleCheckboxChange('metalTypes', metal)} className="mr-2" /> {metal}
                    </label>
                ))}
                </div>
            </div>
            <div>
                <h4 className="font-semibold mb-2">Occasion</h4>
                <div className="space-y-2">
                {FILTER_OPTIONS.occasions.map(occ => (
                    <label key={occ} className="flex items-center">
                        <input type="checkbox" checked={filters.occasions.includes(occ)} onChange={() => handleCheckboxChange('occasions', occ)} className="mr-2" /> {occ}
                    </label>
                ))}
                </div>
            </div>
            <button onClick={resetFilters} className="w-full text-center py-2 border border-gray-400 rounded-md hover:bg-gray-100">Reset Filters</button>
        </div>
    );
    
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-center relative mb-4">
                <button onClick={onBack} className="absolute left-0 text-gray-600 hover:text-black">
                    <ChevronLeft size={28} />
                </button>
                <h2 className="text-xl md:text-2xl font-serif text-center">{subcategory.name}</h2>
            </div>

            <div className="md:hidden flex items-center justify-between mb-4">
                <button onClick={() => setIsFilterOpen(true)} className="flex items-center gap-2 border rounded-md px-4 py-2">
                    <SlidersHorizontal size={16} /> Filter
                </button>
                 <div>
                    <label htmlFor="sort-mobile" className="sr-only">Sort by</label>
                    <select id="sort-mobile" value={filters.sortBy} onChange={e => handleFilterChange('sortBy', e.target.value)} className="border rounded-md px-3 py-2">
                        <option value="popular">Popular</option>
                        <option value="newest">Newest</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Desktop Filter Sidebar */}
                <aside className="hidden md:block w-64 lg:w-72 flex-shrink-0">
                    <h3 className="text-lg font-semibold mb-4">Filters</h3>
                    <FilterContent />
                </aside>

                {/* Products Grid */}
                <div className="flex-grow">
                    <div className="hidden md:flex items-center justify-end mb-4">
                        <label htmlFor="sort-desktop" className="mr-2 text-sm">Sort by:</label>
                        <select id="sort-desktop" value={filters.sortBy} onChange={e => handleFilterChange('sortBy', e.target.value)} className="border rounded-md px-3 py-2 text-sm">
                            <option value="popular">Popular</option>
                            <option value="newest">Newest</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {products.map(product => 
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                onViewDetails={onViewDetails}
                                onAddToCart={onAddToCart}
                                onEnquire={onEnquire}
                            />
                        )}
                    </div>
                    {products.length === 0 && <p className="text-center col-span-full py-12">No products found matching your criteria.</p>}
                </div>
            </div>

            {/* Mobile Filter Modal */}
            {isFilterOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden" onClick={() => setIsFilterOpen(false)}>
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-4 max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Filters</h3>
                            <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
                        </div>
                        <FilterContent />
                    </div>
                </div>
            )}
        </div>
    );
};

interface ShopByCategoryPageProps {
    initialState: any;
    onNavigate: (page: string, state: any) => void;
    allProducts: Product[];
    allCategories: Category[];
    onViewDetails: (productId: string) => void;
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
}


const ShopByCategoryPage: React.FC<ShopByCategoryPageProps> = ({ initialState, onNavigate, allProducts, allCategories, onViewDetails, onAddToCart, onEnquire }) => {
    const [view, setView] = useState(initialState.view || 'categories');
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(
        initialState.categoryId ? allCategories.find(c => c.id === initialState.categoryId) || null : null
    );

    const handleCategorySelect = (category: Category) => {
        onNavigate('shop', { view: 'subcategories', categoryId: category.id });
        setSelectedCategory(category);
        setView('subcategories');
    };
    
    const handleSubcategorySelect = (subcategory: Subcategory) => {
        onNavigate('shop', { view: 'products', subcategoryId: subcategory.id, categoryId: subcategory.categoryId });
        setView('products');
    };

    const handleBack = (targetView: 'categories' | 'subcategories') => {
        const newState = targetView === 'categories' 
            ? { view: 'categories' } 
            : { view: 'subcategories', categoryId: selectedCategory?.id };
        onNavigate('shop', newState);
        setView(targetView);
    };

    if (view === 'products') {
        const category = allCategories.find(c => c.id === initialState.categoryId);
        const subcategory = category?.subcategories.find(sc => sc.id === initialState.subcategoryId);
        if (!subcategory) return <CategoryGrid categories={allCategories} onCategorySelect={handleCategorySelect} />; // Fallback
        return <ProductListPage 
            subcategory={subcategory} 
            allProducts={allProducts} 
            onBack={() => handleBack('subcategories')}
            onViewDetails={onViewDetails}
            onAddToCart={onAddToCart}
            onEnquire={onEnquire}
        />;
    }
    
    if (view === 'subcategories' && selectedCategory) {
        return <SubcategoryGrid category={selectedCategory} onSubcategorySelect={handleSubcategorySelect} onBack={() => handleBack('categories')} />;
    }
    
    return <CategoryGrid categories={allCategories} onCategorySelect={handleCategorySelect} />;
};

export default ShopByCategoryPage;