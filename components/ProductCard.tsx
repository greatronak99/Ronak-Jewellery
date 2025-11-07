import React from 'react';
import { Product } from '../types';
import { Star, Eye, Mail, ShoppingCart } from 'lucide-react';

const StarRating: React.FC<{ rating: number, reviewCount: number }> = ({ rating, reviewCount }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center justify-center space-x-1">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} size={14} className="text-yellow-400 fill-yellow-400" />)}
            {halfStar && <Star key="half" size={14} className="text-yellow-400" />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} size={14} className="text-gray-300" />)}
            <span className="text-xs text-gray-500">({reviewCount})</span>
        </div>
    );
};


interface ProductCardProps {
    product: Product;
    onViewDetails: (productId: string) => void;
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onAddToCart, onEnquire }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const isOutOfStock = product.stock === 0;
    const showEnquireButton = product.productType === 'enquiry' || isOutOfStock;

    return (
        <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                {isOutOfStock && (
                    <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        Out of Stock
                    </span>
                )}
                {product.offerTag && !isOutOfStock && (
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        {product.offerTag}
                    </span>
                )}
            </div>
            <button onClick={() => onViewDetails(product.id)} className="block w-full text-left">
                <div className="aspect-square overflow-hidden">
                    <img 
                        src={product.images[0].src} 
                        alt={product.images[0].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            </button>
            <div className="p-3 text-center">
                <h4 className="text-sm font-medium text-gray-800 truncate mb-1">{product.name}</h4>
                <div className="flex items-center justify-center space-x-2 mb-2">
                    <p className="text-md font-bold text-gray-900">{formatPrice(product.price)}</p>
                    {product.originalPrice && (
                         <p className="text-sm text-gray-500 line-through">{formatPrice(product.originalPrice)}</p>
                    )}
                </div>
                <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            </div>
            {/* Hover actions */}
            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center space-x-3">
                <button onClick={() => onViewDetails(product.id)} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-[#D1A488] hover:text-white transition-all duration-300" aria-label="View Details">
                    <Eye size={18} />
                </button>
                {showEnquireButton ? (
                    <button onClick={() => onEnquire(product)} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-[#D1A488] hover:text-white transition-all duration-300" aria-label="Enquire Now">
                        <Mail size={18} />
                    </button>
                ) : (
                    <button onClick={() => onAddToCart(product)} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-[#D1A488] hover:text-white transition-all duration-300" aria-label="Add to Cart">
                        <ShoppingCart size={18} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;