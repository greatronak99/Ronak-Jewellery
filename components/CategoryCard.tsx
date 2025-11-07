import React from 'react';
import { Category } from '../types';

interface CategoryCardProps {
    category: Category;
    onNavigate: (page: string, state: any) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onNavigate }) => {
    
    const handleNavigation = () => {
        onNavigate('shop', { view: 'subcategories', categoryId: category.id });
    };

    return (
        <button onClick={handleNavigation} className="flex flex-col items-center text-center group w-full flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1A488] rounded-2xl">
            <div className="relative w-full aspect-square bg-[#FDECF2] rounded-2xl p-3 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg overflow-hidden">
                {/* Decorative background shapes */}
                <div className="absolute -top-4 -left-10 w-24 h-24 bg-white/40 rounded-full transform rotate-45" />
                <div className="absolute -bottom-8 -right-4 w-28 h-28 bg-white/40 rounded-full transform rotate-12" />
                
                <div className="relative w-full h-full flex items-center justify-center">
                    <img 
                        src={category.imageSrc} 
                        alt={category.name}
                        className="max-w-[85%] max-h-[85%] object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110" 
                    />
                </div>
            </div>
            <div className="mt-3 w-full overflow-hidden text-center">
                <h3 className="relative inline-block text-sm md:text-base font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap animate-gentle-slide">
                    {category.name}
                </h3>
            </div>
        </button>
    );
};

export default CategoryCard;