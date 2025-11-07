
import React, { useState, FC, useEffect, useRef } from 'react';
import { Product, Category, Banner, User, Order, Enquiry, AdminLog, SiteContent, SeoSettings, ProductImage, ProductColor } from '../types';
import { 
    Home, Edit, Trash, PlusCircle, ShoppingBag, Folder as FolderIcon, Image as ImageIcon,
    ChevronLeft, ChevronRight, Menu, X, Users, MessageSquare, Bell, FileText, BarChart2, Settings, Shield, Power, Search, MoreVertical, User as UserIcon, Clock,
    Box, Layers, Sparkles, Mail, Users as UsersIcon, Moon, Sun, Briefcase, Trash2, Eye, UploadCloud, CheckCircle
} from 'lucide-react';

// Define props for the AdminPage component
interface AdminPageProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    categories: Category[];
    setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
    banners: Banner[];
    setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
    siteContent: SiteContent;
    setSiteContent: React.Dispatch<React.SetStateAction<SiteContent>>;
    seoSettings: SeoSettings;
    setSeoSettings: React.Dispatch<React.SetStateAction<SeoSettings>>;
    onLogout: () => void;
}

// #region Dashboard Components (Data and Views)

const sampleDashboardData = {
  summary: [
    { label: 'Total Products', value: '50', icon: Box, color: 'text-blue-500' },
    { label: 'Total Categories', value: '10', icon: FolderIcon, color: 'text-green-500' },
    { label: 'Total Subcategories', value: '13', icon: Layers, color: 'text-yellow-500' },
    { label: 'Total Banners', value: '5', icon: ImageIcon, color: 'text-indigo-500' },
    { label: 'Total Visitors', value: '1,378', icon: UsersIcon, color: 'text-purple-500' },
    { label: 'Total Orders', value: '30', icon: ShoppingBag, color: 'text-teal-500' },
    { label: 'Total Enquiries', value: '50', icon: Mail, color: 'text-orange-500' },
    { label: 'New Orders', value: '10', icon: Sparkles, color: 'text-pink-500' },
    { label: 'Pending Orders', value: '2', icon: Clock, color: 'text-red-500' },
  ],
  sales: [
    { month: 'Jan', sales: 65000 }, { month: 'Feb', sales: 78000 }, { month: 'Mar', sales: 125000 },
    { month: 'Apr', sales: 110000 }, { month: 'May', sales: 150000 }, { month: 'Jun', sales: 135000 },
    { month: 'Jul', sales: 160000 }, { month: 'Aug', sales: 145000 }, { month: 'Sep', sales: 170000 },
    { month: 'Oct', sales: 190000 }, { month: 'Nov', sales: 210000 }, { month: 'Dec', sales: 250000 },
  ],
  categorySales: [
    { name: 'Rings', value: 30, color: '#FF6384' },
    { name: 'Necklaces', value: 25, color: '#36A2EB' },
    { name: 'Earrings', value: 15, color: '#FFCE56' },
    { name: 'Bangles', value: 10, color: '#4BC0C0' },
    { name: 'Anklets', value: 8, color: '#9966FF' },
    { name: 'Others', value: 12, color: '#FF9F40' },
  ],
  enquiries: [
    { id: 1, customer: 'Ronak S.', avatar: UserIcon, product: 'Gold Plated Ring', message: '"Is this available in size 9? Need it urgently..."', date: '2h ago' },
    { id: 2, customer: 'Priya M.', avatar: UserIcon, product: 'Diamond Necklace', message: '"Can you provide certification for the diamonds?"', date: '5h ago' },
    { id: 3, customer: 'Amit K.', avatar: UserIcon, product: 'Silver Bracelet', message: '"What is the purity of the silver used?"', date: '1 day ago' },
  ],
  activities: [
    { id: 0, text: "New Product Added 'Burgur'", actor: 'Admin: Ronak', time: 'Just now', icon: PlusCircle },
    { id: 1, text: "Gold Plated Ring was added", actor: 'Admin: Ronak', time: '1m ago', icon: PlusCircle },
    { id: 2, text: "Edited Product 'Diamond Studs' - Price changed ₹5000 → ₹4500", actor: 'Admin: Ronak', time: '15m ago', icon: Edit },
    { id: 3, text: "Banner 'Summer Sales' Published", actor: 'Admin: Ronak', time: '1h ago', icon: ImageIcon },
    { id: 4, text: "Product 'Silver Anklet' restocked +50 (10 → 60)", actor: 'Admin: Ronak', time: '3h ago', icon: Briefcase },
    { id: 5, text: "Deleted Category 'Temporary'", actor: 'Admin: Ronak', time: '5h ago', icon: Trash2 },
  ],
};

const DashboardSummaryCard: FC<{ item: typeof sampleDashboardData.summary[0] }> = ({ item }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all">
        <div className={`p-3 rounded-full bg-opacity-10 ${item.color.replace('text-', 'bg-')}`}>
            <item.icon size={24} className={item.color} />
        </div>
        <div>
            <p className="text-2xl font-bold text-gray-800">{item.value}</p>
            <p className="text-sm text-gray-500">{item.label}</p>
        </div>
    </div>
);

const SalesChart: FC = () => {
    const maxSales = Math.max(...sampleDashboardData.sales.map(s => s.sales));
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm h-full col-span-1 lg:col-span-2">
            <h3 className="font-semibold text-gray-700 mb-4">Monthly Sales</h3>
            <div className="h-64 w-full">
                 <svg width="100%" height="100%" viewBox="0 0 500 200" preserveAspectRatio="none">
                    <g transform="translate(30, 10)">
                        {[0, 0.25, 0.5, 0.75, 1].map(f => (
                            <line key={f} x1="0" x2="470" y1={170 - (f * 170)} y2={170 - (f * 170)} stroke="#e5e7eb" strokeWidth="1" />
                        ))}
                        {sampleDashboardData.sales.map((item, i) => (
                             <rect 
                                key={item.month} 
                                x={(i * 470) / 12 + 5} 
                                y={170 - (item.sales / maxSales) * 170} 
                                width="20" 
                                height={(item.sales / maxSales) * 170} 
                                fill="#d4af37" 
                                className="opacity-70 hover:opacity-100 transition-opacity"
                                rx="2"
                            >
                                <title>{`${item.month}: ₹${item.sales.toLocaleString()}`}</title>
                             </rect>
                        ))}
                        {sampleDashboardData.sales.map((item, i) => (
                             <text key={item.month} x={(i * 470) / 12 + 15} y="185" textAnchor="middle" fontSize="10" fill="#6b7280">{item.month}</text>
                        ))}
                    </g>
                 </svg>
            </div>
        </div>
    );
};

const CategoryPieChart: FC = () => {
    const total = sampleDashboardData.categorySales.reduce((acc, curr) => acc + curr.value, 0);
    let cumulative = 0;
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm h-full">
            <h3 className="font-semibold text-gray-700 mb-4">Category-wise Sales</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="relative w-40 h-40">
                    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                        {sampleDashboardData.categorySales.map(cat => {
                            const percentage = (cat.value / total) * 100;
                            const offset = cumulative;
                            cumulative += percentage;
                            return (
                                <circle 
                                    key={cat.name}
                                    cx="18" cy="18" r="15.915" 
                                    fill="transparent"
                                    stroke={cat.color}
                                    strokeWidth="3.8"
                                    strokeDasharray={`${percentage} ${100 - percentage}`}
                                    strokeDashoffset={-offset}
                                >
                                    <title>{`${cat.name}: ${cat.value}%`}</title>
                                </circle>
                            )
                        })}
                    </svg>
                </div>
                <ul className="text-sm space-y-2">
                    {sampleDashboardData.categorySales.map(cat => (
                        <li key={cat.name} className="flex items-center">
                            <span className="w-3 h-3 rounded-full mr-2" style={{backgroundColor: cat.color}}></span>
                            <span>{cat.name} ({cat.value}%)</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const LatestEnquiriesTable: FC<{ enquiries: typeof sampleDashboardData.enquiries }> = ({ enquiries }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm col-span-1 lg:col-span-3">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Latest Enquiries</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-4 py-3">Customer</th>
                        <th scope="col" className="px-4 py-3">Product</th>
                        <th scope="col" className="px-4 py-3">Message Snippet</th>
                        <th scope="col" className="px-4 py-3">Date</th>
                        <th scope="col" className="px-4 py-3"><span className="sr-only">Action</span></th>
                    </tr>
                </thead>
                <tbody>
                    {enquiries.map(enquiry => (
                        <tr key={enquiry.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-4 py-4 font-medium text-gray-900 whitespace-nowrap">
                                <div className="flex items-center gap-3">
                                    <enquiry.avatar className="w-6 h-6 text-gray-400" />
                                    <span>{enquiry.customer}</span>
                                </div>
                            </td>
                            <td className="px-4 py-4">{enquiry.product}</td>
                            <td className="px-4 py-4 italic text-gray-500">{enquiry.message}</td>
                            <td className="px-4 py-4">{enquiry.date}</td>
                            <td className="px-4 py-4">
                                <button className="text-gray-500 hover:text-gray-800">
                                    <MoreVertical size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const RecentActivityFeed: FC<{ activities: typeof sampleDashboardData.activities }> = ({ activities }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm col-span-1 lg:col-span-2">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
            {activities.map(activity => (
                <div key={activity.id} className="flex items-start gap-4">
                    <div className="bg-gray-100 rounded-full p-2">
                        <activity.icon size={18} className="text-gray-500" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-800" dangerouslySetInnerHTML={{ __html: activity.text.replace(/₹\d+ → ₹\d+/, match => `<span class="font-semibold">${match}</span>`).replace(/'[^']+'/, match => `<span class="font-semibold">${match}</span>`) }} />
                        <p className="text-xs text-gray-500">{activity.actor} • {activity.time}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const DashboardView: FC = () => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-4">
            {sampleDashboardData.summary.map(item => (
                <DashboardSummaryCard key={item.label} item={item} />
            ))}
        </div>
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SalesChart />
            <CategoryPieChart />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <LatestEnquiriesTable enquiries={sampleDashboardData.enquiries} />
            <RecentActivityFeed activities={sampleDashboardData.activities} />
        </div>
    </div>
);

// #endregion

// #region Product Management Components

const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

const StepIndicator: FC<{ currentStep: number }> = ({ currentStep }) => {
    const steps = ['Product Details', 'Color Management', 'Review & Submit'];
    return (
        <div className="flex items-center justify-between w-full mb-8">
            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isCompleted = currentStep > stepNumber;
                const isActive = currentStep === stepNumber;
                return (
                    <React.Fragment key={step}>
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                                isActive ? 'bg-orange-500 text-white scale-110' : isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                                {isCompleted ? <CheckCircle size={16} /> : stepNumber}
                            </div>
                            <p className={`mt-2 text-xs text-center transition-colors ${isActive ? 'text-orange-600 font-semibold' : 'text-gray-500'}`}>{step}</p>
                        </div>
                        {index < steps.length - 1 && <div className={`flex-grow h-0.5 mx-4 transition-colors ${currentStep > stepNumber ? 'bg-green-500' : 'bg-gray-200'}`}></div>}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

const AddProductModal: FC<{
    isOpen: boolean;
    onClose: () => void;
    onAddProduct: (product: Product) => void;
    categories: Category[];
}> = ({ isOpen, onClose, onAddProduct, categories }) => {
    
    type FormData = Omit<Product, 'id' | 'rating' | 'reviewCount' | 'popularity' | 'dateAdded' | 'isNew'> & { salePrice?: number };
    const initialFormData: FormData = {
        name: '', description: '', detailedDescription: '', images: [], price: 0, salePrice: undefined,
        metalType: 'Gold', occasion: 'Wedding', gender: 'Unisex', categoryId: '', subcategoryId: '', stock: 0,
        isVisible: true, weight: 0, colors: [], productType: 'sale'
    };

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>(initialFormData);

    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setFormData(initialFormData);
        }
    }, [isOpen]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, colorName?: string) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const base64Images = await Promise.all(files.map(toBase64));
            const newImages: ProductImage[] = base64Images.map(b64 => ({
                src: b64,
                alt: formData.name || 'New Product Image',
                colorName: colorName
            }));
            
            setFormData(prev => ({
                ...prev,
                images: [...prev.images, ...newImages]
            }));
        }
    };

    const removeImage = (src: string) => {
        setFormData(prev => ({ ...prev, images: prev.images.filter(img => img.src !== src) }));
    };

    const handleAddColor = () => {
        const newColor: ProductColor = { name: 'New Color', hex: '#000000'};
        setFormData(prev => ({ ...prev, colors: [...(prev.colors || []), newColor] }));
    };
    
    const updateColor = (index: number, updatedColor: ProductColor) => {
        setFormData(prev => ({
            ...prev,
            colors: (prev.colors || []).map((c, i) => i === index ? updatedColor : c)
        }));
    };
    
    const removeColor = (index: number) => {
        const colorToRemove = formData.colors?.[index];
        setFormData(prev => ({
            ...prev,
            colors: (prev.colors || []).filter((_, i) => i !== index),
            images: colorToRemove ? prev.images.filter(img => img.colorName !== colorToRemove.name) : prev.images
        }));
    };
    
    const handleSubmit = () => {
        const finalProduct: Product = {
            id: `prod${Date.now()}`,
            ...formData,
            originalPrice: formData.salePrice ? formData.price : undefined,
            price: formData.salePrice || formData.price,
            rating: 0, reviewCount: 0, popularity: 0, isNew: true, dateAdded: new Date().toISOString(),
        };
        onAddProduct(finalProduct);
    };
    
    if (!isOpen) return null;

    const GENDERS: Product['gender'][] = ['Unisex', 'Men', 'Women'];
    const METAL_TYPES: Product['metalType'][] = ['Gold', 'Silver', 'Diamond', 'Platinum', 'Rose Gold'];
    const OCCASIONS: Product['occasion'][] = ['Wedding', 'Casual', 'Traditional', 'Office Wear'];
    
    const renderStepContent = () => {
        switch (step) {
            case 1: // Product Details
                return (
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Item Name" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} className="p-2 border rounded" />
                            <input type="number" placeholder="Weight (grams)" value={formData.weight || ''} onChange={e => setFormData(p => ({...p, weight: parseFloat(e.target.value)}))} className="p-2 border rounded" />
                        </div>
                        <textarea placeholder="Description" value={formData.description} onChange={e => setFormData(p => ({...p, description: e.target.value}))} className="p-2 border rounded w-full h-24" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <select value={formData.categoryId} onChange={e => setFormData(p => ({...p, categoryId: e.target.value, subcategoryId: ''}))} className="p-2 border rounded">
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                             <select value={formData.subcategoryId} disabled={!formData.categoryId} onChange={e => setFormData(p => ({...p, subcategoryId: e.target.value}))} className="p-2 border rounded">
                                <option value="">Select Subcategory</option>
                                {categories.find(c => c.id === formData.categoryId)?.subcategories.map(sc => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <select value={formData.metalType} onChange={e => setFormData(p => ({...p, metalType: e.target.value as Product['metalType']}))} className="p-2 border rounded">
                                <option value="">Select Metal Type</option>
                                {METAL_TYPES.map(m => <option key={m} value={m}>{m}</option>)}
                            </select>
                             <select value={formData.gender} onChange={e => setFormData(p => ({...p, gender: e.target.value as Product['gender']}))} className="p-2 border rounded">
                                <option value="">Select Gender</option>
                                {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                            <select value={formData.occasion} onChange={e => setFormData(p => ({...p, occasion: e.target.value as Product['occasion']}))} className="p-2 border rounded">
                                <option value="">Select Occasion</option>
                                {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="pt-2">
                            <h4 className="text-sm font-medium mb-2">Product Type</h4>
                            <div className="flex items-center gap-6 p-2 border rounded-md bg-gray-50">
                                <label className="flex items-center cursor-pointer text-sm text-gray-700">
                                    <input 
                                        type="radio" 
                                        name="productType" 
                                        value="sale" 
                                        checked={formData.productType === 'sale'} 
                                        onChange={e => setFormData(p => ({...p, productType: e.target.value as 'sale' | 'enquiry'}))}
                                        className="mr-2"
                                    />
                                    For Sale (shows 'Add to Cart' button)
                                </label>
                                <label className="flex items-center cursor-pointer text-sm text-gray-700">
                                    <input 
                                        type="radio" 
                                        name="productType" 
                                        value="enquiry" 
                                        checked={formData.productType === 'enquiry'}
                                        onChange={e => setFormData(p => ({...p, productType: e.target.value as 'sale' | 'enquiry'}))}
                                        className="mr-2"
                                    />
                                    For Enquiry (shows 'Send Enquiry' button)
                                </label>
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input type="number" placeholder="Price (MRP)" value={formData.price || ''} onChange={e => setFormData(p => ({...p, price: parseFloat(e.target.value)}))} className="p-2 border rounded" />
                            <input type="number" placeholder="Sales Price (Optional)" value={formData.salePrice || ''} onChange={e => setFormData(p => ({...p, salePrice: parseFloat(e.target.value)}))} className="p-2 border rounded" />
                            <input type="number" placeholder="Stock Quantity" value={formData.stock || ''} onChange={e => setFormData(p => ({...p, stock: parseInt(e.target.value, 10)}))} className="p-2 border rounded" />
                        </div>
                        <div>
                             <h4 className="text-sm font-medium mb-2">Product Images (up to 5)</h4>
                             <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                                {formData.images.filter(i => !i.colorName).map(image => (
                                    <div key={image.src} className="relative aspect-square">
                                        <img src={image.src} alt="upload preview" className="w-full h-full object-cover rounded-md" />
                                        <button onClick={() => removeImage(image.src)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"><X size={12}/></button>
                                    </div>
                                ))}
                                {formData.images.filter(i => !i.colorName).length < 5 && (
                                     <label className="relative aspect-square border-2 border-dashed rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-50">
                                        <PlusCircle size={24} className="text-gray-400" />
                                        <input type="file" multiple accept="image/*" className="hidden" onChange={e => handleFileChange(e)} />
                                    </label>
                                )}
                             </div>
                        </div>
                    </div>
                );
            case 2: // Color Management
                return (
                    <div className="space-y-4">
                        <h3 className="font-semibold">Color Management</h3>
                        <p className="text-sm text-gray-500">Add different color variants for this product. Customers will be able to see images for each color.</p>
                        <div className="space-y-3">
                        {(formData.colors || []).map((color, index) => (
                            <div key={index} className="flex items-center gap-4 p-2 border rounded-md">
                                <input type="color" value={color.hex} onChange={e => updateColor(index, {...color, hex: e.target.value})} className="w-10 h-10 border-none p-0" />
                                <input type="text" placeholder="Color Name" value={color.name} onChange={e => updateColor(index, {...color, name: e.target.value})} className="p-2 border rounded flex-grow" />
                                <label className="cursor-pointer text-sm text-blue-600 hover:underline">
                                    <UploadCloud size={18} className="inline-block mr-1"/>
                                    Upload Image
                                    <input type="file" accept="image/*" className="hidden" onChange={e => handleFileChange(e, color.name)} />
                                </label>
                                {formData.images.find(i => i.colorName === color.name) && <img src={formData.images.find(i => i.colorName === color.name)!.src} className="w-10 h-10 object-cover rounded" />}
                                <button onClick={() => removeColor(index)} className="text-red-500"><Trash2 size={18}/></button>
                            </div>
                        ))}
                        </div>
                        <button onClick={handleAddColor} className="text-sm text-blue-600 font-semibold">+ Add Color</button>
                    </div>
                );
            case 3: // Review & Submit
                 const generalImages = formData.images.filter(i => !i.colorName);
                 return (
                     <div className="space-y-6">
                        <h3 className="font-semibold text-lg border-b pb-2">Review Product Details</h3>
                        <div className="space-y-4 text-sm">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2">
                                <div className="md:col-span-2"><strong className="block text-gray-500">Name:</strong> {formData.name}</div>
                                <div><strong className="block text-gray-500">Weight:</strong> {formData.weight}g</div>
                                <div><strong className="block text-gray-500">Gender:</strong> {formData.gender}</div>
                                <div><strong className="block text-gray-500">Category:</strong> {categories.find(c=>c.id === formData.categoryId)?.name}</div>
                                <div><strong className="block text-gray-500">Subcategory:</strong> {categories.find(c=>c.id === formData.categoryId)?.subcategories.find(sc=>sc.id===formData.subcategoryId)?.name}</div>
                                <div><strong className="block text-gray-500">Metal Type:</strong> {formData.metalType}</div>
                                <div><strong className="block text-gray-500">Occasion:</strong> {formData.occasion}</div>
                            </div>
                            <div><strong className="block text-gray-500">Description:</strong> {formData.description}</div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div><strong className="block text-gray-500">Price (MRP):</strong> ₹{formData.price.toLocaleString()}</div>
                                {formData.salePrice && <div><strong className="block text-gray-500">Sales Price:</strong> <span className="line-through text-gray-400">₹{formData.price.toLocaleString()}</span> ₹{formData.salePrice.toLocaleString()}</div>}
                                <div><strong className="block text-gray-500">Stock:</strong> {formData.stock} units</div>
                                <div className="md:col-span-3"><strong className="block text-gray-500">Product Type:</strong> {formData.productType === 'sale' ? 'For Sale' : 'For Enquiry Only'}</div>
                            </div>
                            
                            <div>
                                <strong className="block text-gray-500 mb-2">Images:</strong>
                                <div className="flex gap-2 flex-wrap">
                                    {generalImages.map(img => <img key={img.src} src={img.src} className="w-16 h-16 object-cover rounded-md" />)}
                                </div>
                            </div>
                             <div>
                                <strong className="block text-gray-500 mb-2">Colors & Variants:</strong>
                                <div className="space-y-2">
                                {(formData.colors || []).map(color => {
                                    const colorImage = formData.images.find(i => i.colorName === color.name);
                                    return (
                                    <div key={color.name} className="flex items-center gap-3 p-1 border rounded-md">
                                        <div className="w-6 h-6 rounded" style={{backgroundColor: color.hex}}></div>
                                        <span className="font-semibold">{color.name}</span>
                                        {colorImage && <img src={colorImage.src} className="w-10 h-10 object-cover rounded-md ml-auto" />}
                                    </div>
                                    )
                                })}
                                </div>
                            </div>
                        </div>
                     </div>
                 );
            default: return null;
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-semibold">Add New Product</h2>
                    <button onClick={onClose}><X size={20} /></button>
                </div>
                <div className="p-6">
                    <StepIndicator currentStep={step} />
                    <div className="min-h-[300px] max-h-[60vh] overflow-y-auto pr-2">
                        {renderStepContent()}
                    </div>
                </div>
                <div className="flex justify-between p-4 border-t bg-gray-50 rounded-b-lg">
                    <button disabled={step === 1} onClick={() => setStep(s => s-1)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md disabled:opacity-50">Back</button>
                    {step < 3 ? (
                        <button onClick={() => setStep(s => s+1)} className="px-4 py-2 bg-orange-500 text-white rounded-md">Next</button>
                    ) : (
                        <button onClick={handleSubmit} className="px-4 py-2 bg-green-600 text-white rounded-md">Add Product</button>
                    )}
                </div>
            </div>
        </div>
    );
};


const ProductManagementView: FC<{ products: Product[]; setProducts: (products: Product[]) => void; categories: Category[] }> = ({ products, setProducts, categories }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setActiveMenu(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleAddProduct = (newProduct: Product) => {
        setProducts([newProduct, ...products]);
        setIsModalOpen(false);
        // Here you would also likely trigger a toast notification
    };
    
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        
        const isGenderFilter = ['Men', 'Women', 'Unisex'].includes(filter);

        const matchesFilter = filter === 'All' || 
                              (filter === 'In Stock' && p.stock > 0) ||
                              (filter === 'Out of Stock' && p.stock === 0) ||
                              (isGenderFilter && p.gender === filter);

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <AddProductModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddProduct={handleAddProduct}
                categories={categories}
            />
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div className="relative w-full md:w-auto md:flex-grow">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-full bg-gray-50 focus:bg-white" />
                </div>
                <div className="flex items-center gap-2 flex-wrap justify-center">
                    {['All', 'In Stock', 'Out of Stock', 'Men', 'Women', 'Unisex'].map(f => (
                        <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-sm rounded-full transition-colors ${filter === f ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>{f}</button>
                    ))}
                </div>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors shadow-sm shrink-0">
                    <PlusCircle size={18} />
                    Add Product
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 text-gray-600 uppercase">
                        <tr>
                            <th className="p-3">Item No.</th>
                            <th className="p-3">Product Name</th>
                            <th className="p-3">Category</th>
                            <th className="p-3 text-center">Stock</th>
                            <th className="p-3">Metal</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Weight</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(p => (
                            <tr key={p.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-mono text-xs">{p.id}</td>
                                <td className="p-3 font-medium flex items-center gap-3">
                                    <img src={p.images[0].src} alt={p.name} className="w-10 h-10 object-cover rounded-md" />
                                    <span>{p.name}</span>
                                </td>
                                <td className="p-3 text-gray-600">{categories.find(c => c.id === p.categoryId)?.name}</td>
                                <td className="p-3 text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs ${p.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{p.stock > 0 ? `${p.stock} In Stock` : 'Out of Stock'}</span>
                                </td>
                                <td className="p-3 text-gray-600">{p.metalType}</td>
                                <td className="p-3 font-semibold">₹{p.price.toLocaleString()}</td>
                                <td className="p-3 text-gray-600">{p.weight}g</td>
                                <td className="p-3 text-center">
                                    <div className="relative">
                                        <button onClick={() => setActiveMenu(activeMenu === p.id ? null : p.id)}>
                                            <MoreVertical size={18} />
                                        </button>
                                        {activeMenu === p.id && (
                                            <div ref={menuRef} className="absolute right-0 top-full mt-1 w-40 bg-white border rounded-md shadow-lg z-10">
                                                <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm hover:bg-gray-100"><Eye size={14}/> View Details</button>
                                                <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm hover:bg-gray-100"><Edit size={14}/> Edit Product</button>
                                                <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"><Trash2 size={14}/> Delete Product</button>
                                            </div>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// #endregion

const PlaceholderView: FC<{ title: string }> = ({ title }) => (
     <div className="bg-white p-12 rounded-lg shadow-sm text-center">
        <h2 className="text-2xl font-semibold font-serif text-gray-800 mb-4">{title}</h2>
        <p className="text-gray-500">Functionality for this section is under construction. This is a visual demonstration.</p>
    </div>
);

const SIDEBAR_ITEMS = [
    { name: 'dashboard', label: 'Dashboard', icon: Home },
    { name: 'products', label: 'Product Management', icon: ShoppingBag },
    { name: 'banners', label: 'Banner Management', icon: ImageIcon },
    { name: 'categories', label: 'Category Management', icon: FolderIcon },
    { name: 'orders', label: 'Orders & Enquiries', icon: MessageSquare },
    { name: 'users', label: 'User Management', icon: Users },
    { name: 'notifications', label: 'Notifications', icon: Bell },
    { name: 'content', label: 'Content & SEO', icon: FileText },
    { name: 'settings', label: 'Settings', icon: Settings },
    { name: 'analytics', label: 'Analytics & Reports', icon: BarChart2 },
    { name: 'logs', label: 'Logs', icon: FileText },
    { name: 'security', label: 'Security', icon: Shield },
];


const Sidebar: FC<{ 
    isOpen: boolean; 
    setIsOpen: (isOpen: boolean) => void;
    activeTab: string;
    setActiveTab: (tab: string) => void;
    onLogout: () => void;
}> = ({ isOpen, setIsOpen, activeTab, setActiveTab, onLogout }) => (
    <>
        {/* Overlay for mobile */}
        <div 
            className={`fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsOpen(false)}
        ></div>

        <aside className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-40 flex flex-col transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0 md:relative ${isOpen ? 'w-60' : 'w-20'}`}>
            
            <div className={`flex items-center p-4 h-16 border-b shrink-0 ${isOpen ? 'justify-between' : 'justify-center'}`}>
                {isOpen && <span className="font-serif font-bold text-lg">Khushbu Jewellers</span>}
                <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-gray-800 hidden md:block">
                    {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
            </div>
            
            <nav className="flex-grow overflow-y-auto overflow-x-hidden p-2 space-y-1">
                {SIDEBAR_ITEMS.map(item => (
                    <button 
                        key={item.name}
                        onClick={() => setActiveTab(item.name)}
                        className={`group relative flex items-center p-3 rounded-lg transition-colors w-full text-left text-sm font-medium
                            ${activeTab === item.name 
                                ? 'bg-yellow-50 text-yellow-800' 
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className={`overflow-hidden transition-all ${isOpen ? 'w-full ml-3' : 'w-0'}`}>{item.label}</span>
                        {!isOpen && (
                            <div className="absolute left-full rounded-md px-2 py-1 ml-6 bg-gray-800 text-white text-xs invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                                {item.label}
                            </div>
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-2 border-t">
                <div className={`flex items-center p-2 rounded-lg ${isOpen ? 'bg-gray-50' : ''}`}>
                     <img 
                        src="https://i.pravatar.cc/40?u=admin" 
                        alt="Admin" 
                        className="w-10 h-10 rounded-full shrink-0"
                     />
                    <div className={`overflow-hidden transition-all ${isOpen ? 'w-full ml-3' : 'w-0'}`}>
                        <p className="font-semibold text-sm text-gray-800">Ronak Soni</p>
                        <p className="text-xs text-gray-500">(Admin)</p>
                    </div>
                </div>
                 <button 
                    onClick={onLogout}
                    className={`group relative flex items-center p-3 mt-1 rounded-lg transition-colors w-full text-left text-sm font-medium text-gray-600 hover:bg-gray-100`}
                >
                    <Power size={20} />
                    <span className={`overflow-hidden transition-all ${isOpen ? 'w-full ml-3' : 'w-0'}`}>Logout</span>
                    {!isOpen && (
                        <div className="absolute left-full rounded-md px-2 py-1 ml-6 bg-gray-800 text-white text-xs invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                            Logout
                        </div>
                    )}
                </button>
            </div>
        </aside>
    </>
);

const Header: FC<{
    activeTabLabel: string;
    onLogout: () => void;
    onMenuClick: () => void;
}> = ({ activeTabLabel, onLogout, onMenuClick }) => (
    <header className="sticky top-0 bg-white border-b h-16 flex items-center justify-between px-6 z-20 shrink-0">
        <div className="flex items-center gap-4">
            <button onClick={onMenuClick} className="md:hidden text-gray-600">
                <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold text-gray-800">{activeTabLabel}</h1>
        </div>
        <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-800"><Sun size={20}/></button>
            <button className="text-gray-500 hover:text-gray-800 relative">
                <Bell size={20}/>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="text-gray-500 hover:text-gray-800">
                <img src="https://i.pravatar.cc/40?u=admin" alt="Admin" className="w-8 h-8 rounded-full"/>
            </button>
        </div>
    </header>
);

const AdminPage: React.FC<AdminPageProps> = (props) => {
    const { onLogout, products, setProducts, categories } = props;
    const [activeTab, setActiveTab] = useState('products');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Effect to control page-level scrolling
    useEffect(() => {
        // When the admin page mounts, hide overflow on the body and html to prevent page-level scrolling
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        // Cleanup function to run when the component unmounts
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, []); // Empty dependency array ensures this runs only once on mount and cleanup on unmount

    // Close sidebar on small screens initially
    useEffect(() => {
        if (window.innerWidth < 768) {
            setIsSidebarOpen(false);
        }
    }, []);

    const renderContent = () => {
        switch(activeTab) {
            case 'dashboard':
                return <DashboardView />;
            case 'products':
                return <ProductManagementView products={products} setProducts={setProducts} categories={categories} />;
            default:
                const activeItem = SIDEBAR_ITEMS.find(item => item.name === activeTab);
                return <PlaceholderView title={activeItem?.label || "Admin Section"} />;
        }
    };

    const activeTabLabel = SIDEBAR_ITEMS.find(item => item.name === activeTab)?.label || 'Dashboard';
    
    return (
        <div className="flex h-screen bg-gray-50 font-sans text-gray-800 overflow-hidden">
            <Sidebar 
                isOpen={isSidebarOpen} 
                setIsOpen={setIsSidebarOpen}
                onLogout={onLogout}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header 
                    activeTabLabel={activeTabLabel}
                    onLogout={onLogout}
                    onMenuClick={() => setIsSidebarOpen(true)}
                />
                <main className="flex-1 p-6 overflow-y-auto scroll-smooth">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminPage;