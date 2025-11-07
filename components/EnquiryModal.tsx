import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { X } from 'lucide-react';

interface EnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
}

const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose, product }) => {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (product) {
            setMessage(`I'm interested in the product: ${product.name} (ID: ${product.id})`);
        }
    }, [product]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send to an API
        console.log({ name, contact, message, productId: product?.id });
        alert('Enquiry submitted successfully!');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 md:p-8 relative transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
                onClick={e => e.stopPropagation()}
                style={{animation: 'fade-in-scale 0.3s forwards cubic-bezier(0.16, 1, 0.3, 1)'}}
            >
                <style>{`
                    @keyframes fade-in-scale {
                        to {
                            transform: scale(1);
                            opacity: 1;
                        }
                    }
                `}</style>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
                    <X size={24} />
                </button>
                <h2 className="text-2xl font-serif text-gray-800 mb-2">Enquire About</h2>
                <p className="text-gray-600 mb-6 font-semibold">{product?.name}</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D1A488] focus:border-[#D1A488]" />
                    </div>
                     <div>
                        <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="contact" value={contact} placeholder="your@email.com" onChange={e => setContact(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D1A488] focus:border-[#D1A488]" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message (Optional)</label>
                        <textarea id="message" rows={4} value={message} onChange={e => setMessage(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D1A488] focus:border-[#D1A488]"></textarea>
                    </div>
                    <div className="pt-2">
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#D1A488] hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D1A488]">
                            Submit Enquiry
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnquiryModal;