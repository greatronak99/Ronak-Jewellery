
import React, { useState, useMemo, useEffect } from 'react';
import { Product, ProductImage } from '../types';
import { Star, ChevronLeft, Minus, Plus } from 'lucide-react';

const StarRating: React.FC<{ rating: number, reviewCount: number }> = ({ rating, reviewCount }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center space-x-1">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} size={16} className="text-yellow-400 fill-yellow-400" />)}
            {halfStar && <Star key="half" size={16} className="text-yellow-400" />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} size={16} className="text-gray-300" />)}
            <span className="text-sm text-gray-500 ml-2">({reviewCount} reviews)</span>
        </div>
    );
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
    }).format(price);
};

interface ProductDetailPageProps {
    productId: string;
    allProducts: Product[];
    onAddToCart: (product: Product) => void;
    onEnquire: (product: Product) => void;
    onBack: () => void;
    onBuyNow: (product: Product) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, allProducts, onAddToCart, onEnquire, onBack, onBuyNow }) => {
    const product = useMemo(() => allProducts.find(p => p.id === productId), [productId, allProducts]);

    const [selectedImage, setSelectedImage] = useState<ProductImage | null>(null);
    const [imageKey, setImageKey] = useState(0);

    useEffect(() => {
        if (product && product.images.length > 0) {
            setSelectedImage(product.images[0]);
        }
    }, [product]);
    
    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-serif">Product not found</h2>
                <button onClick={onBack} className="mt-4 text-[#D1A488] hover:underline">Go Back</button>
            </div>
        );
    }
    
    const handleImageSelect = (image: ProductImage) => {
        setSelectedImage(image);
        setImageKey(prev => prev + 1); // Force re-render for animation
    }

    const handleColorSelect = (colorName: string) => {
        const imageForColor = product.images.find(img => img.colorName === colorName) || product.images[0];
        handleImageSelect(imageForColor);
    };
    
    const isOutOfStock = product.stock === 0;
    const showEnquireButton = product.productType === 'enquiry' || isOutOfStock;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <button onClick={onBack} className="flex items-center text-sm text-gray-600 hover:text-black mb-6">
                <ChevronLeft size={20} className="mr-1" />
                Back to products
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {/* Image Gallery */}
                <div>
                    <div className="aspect-square w-full bg-white rounded-lg border border-gray-200 overflow-hidden group mb-4 relative">
                         {selectedImage && (
                            <img
                                key={imageKey}
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 image-fade-in"
                            />
                        )}
                    </div>
                    <div className="flex space-x-3 overflow-x-auto pb-2">
                        {product.images.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => handleImageSelect(image)}
                                className={`w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors ${selectedImage?.src === image.src ? 'border-[#D1A488]' : 'border-gray-200 hover:border-gray-400'}`}
                            >
                                <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-2">{product.name}</h1>
                    <div className="mb-4">
                        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
                    </div>
                    <div className="flex items-baseline space-x-3 mb-4">
                        <p className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</p>
                        {product.originalPrice && (
                            <p className="text-xl text-gray-500 line-through">{formatPrice(product.originalPrice)}</p>
                        )}
                    </div>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    
                    {product.colors && product.colors.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-sm font-medium text-gray-800 mb-2">Color</h3>
                            <div className="flex items-center space-x-3">
                                {product.colors.map(color => {
                                     const imageForColor = product.images.find(img => img.colorName === color.name);
                                     const isSelected = selectedImage?.colorName === color.name || (imageForColor && selectedImage?.src === imageForColor.src);
                                     return(
                                        <button 
                                            key={color.name}
                                            onClick={() => handleColorSelect(color.name)}
                                            className={`w-8 h-8 rounded-full border-2 transition-all ${isSelected ? 'border-gray-800 scale-110' : 'border-gray-300'}`}
                                            style={{ backgroundColor: color.hex }}
                                            aria-label={`Select color ${color.name}`}
                                        />
                                     );
                                })}
                            </div>
                        </div>
                    )}
                    
                    <div className="mt-auto pt-6">
                         {showEnquireButton ? (
                            <button onClick={() => onEnquire(product)} className="w-full bg-[#3B82F6] text-white py-3 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors shadow-lg">
                                Enquire Now
                            </button>
                        ) : (
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <button onClick={() => onAddToCart(product)} className="w-full sm:w-1/2 bg-white text-[#D1A488] border-2 border-[#D1A488] py-3 rounded-lg font-semibold text-lg hover:bg-[#FFF7F2] transition-colors">
                                    Add to Cart
                                </button>
                                <button onClick={() => onBuyNow(product)} className="w-full sm:w-1/2 bg-[#D1A488] text-white py-3 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors shadow-lg shadow-amber-200">
                                    Buy Now
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 border-t pt-6">
                        <h3 className="font-semibold text-lg mb-4 font-serif">Product Details</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.detailedDescription}</p>

                        <h4 className="font-semibold text-md mb-3 font-serif">Specifications</h4>
                        <ul className="text-sm text-gray-600 space-y-2">
                             <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">Metal Type</span> <span>{product.metalType}</span></li>
                             <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">Gender</span> <span>{product.gender}</span></li>
                             <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">Occasion</span> <span>{product.occasion}</span></li>
                             {product.weight && <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">Weight</span> <span>{product.weight}g</span></li>}
                             <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">Stock Status</span> <span className={isOutOfStock ? 'font-semibold text-red-500' : 'font-semibold text-green-600'}>{isOutOfStock ? 'Out of Stock' : 'In Stock'}</span></li>
                             <li className="flex justify-between border-b pb-2"><span className="font-medium text-gray-800">SKU</span> <span>{product.id}</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
