import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { SiteContent } from '../types';

const ICONS: { [key: string]: React.ElementType } = {
    Instagram,
    Facebook,
    MessageCircle
};

interface FooterProps {
    onNavigate: (page: string) => void;
    siteContent: SiteContent;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, siteContent }) => {
    
    const footerLinksConfig = {
        quickLinks: {
            title: 'QUICK LINKS',
            links: [
                { name: 'Home', action: () => onNavigate('home') },
                { name: 'Shop by Category', action: () => onNavigate('shop') },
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

    return (
        <footer className="bg-[#FCE7F3] text-gray-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase border-b border-gray-400 pb-2 mb-4">{footerLinksConfig.quickLinks.title}</h3>
                        <ul className="space-y-2">
                            {footerLinksConfig.quickLinks.links.map(link => (
                                <li key={link.name}>
                                    {link.action ? (
                                        <button onClick={link.action} className="text-gray-600 hover:text-black text-sm transition-colors text-left">{link.name}</button>
                                    ) : (
                                        <a href={link.url} className="text-gray-600 hover:text-black text-sm transition-colors">{link.name}</a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* Info */}
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase border-b border-gray-400 pb-2 mb-4">{footerLinksConfig.info.title}</h3>
                        <ul className="space-y-2">
                            {footerLinksConfig.info.links.map(link => (
                                <li key={link.name}>
                                    <a href={link.url} className="text-gray-600 hover:text-black text-sm transition-colors">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* Get in Touch */}
                    <div className="col-span-2 md:col-span-2">
                        <h3 className="text-sm font-bold tracking-wider uppercase border-b border-gray-400 pb-2 mb-4">Get In Touch</h3>
                        <div className="text-sm text-gray-700 space-y-3">
                            <p>
                                <strong>Address:</strong> {siteContent.contact.address}
                            </p>
                            <p>
                                <strong>Email:</strong> <a href={`mailto:${siteContent.contact.email}`} className="text-purple-600 hover:underline">{siteContent.contact.email}</a>
                            </p>
                             <p>
                                <strong>Phone:</strong> <a href={`tel:${siteContent.contact.phone}`} className="text-purple-600 hover:underline">{siteContent.contact.phone}</a>
                            </p>
                        </div>
                        <div className="flex space-x-4 mt-6">
                            {SOCIAL_LINKS.map(social => {
                                const Icon = ICONS[social.icon];
                                return (
                                    <a key={social.name} href={social.url} aria-label={social.name} className="text-gray-600 hover:text-black transition-colors">
                                        <Icon size={24} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-300 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Khushbu Jewellers. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
