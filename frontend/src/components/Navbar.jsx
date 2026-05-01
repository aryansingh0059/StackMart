import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const { getCartCount } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    const navLinks = [
        { id: 'men', name: 'Men', path: '/category/Men' },
        { id: 'women', name: 'Women', path: '/category/Women' },
        { id: 'kids', name: 'Kids', path: '/category/Kids' },
        { id: 'home', name: 'Home', path: '/category/Home' },
        { id: 'wedding', name: 'Wedding', path: '/wedding-catalog' }
    ];

    const megaMenuData = {
        men: [
            {
                title: 'Topwear',
                items: ['T-Shirts', 'Casual Shirts', 'Formal Shirts', 'Sweatshirts', 'Sweaters', 'Jackets', 'Blazers & Coats', 'Suits', 'Rain Jackets']
            },
            {
                title: 'Bottomwear',
                items: ['Jeans', 'Casual Trousers', 'Formal Trousers', 'Shorts', 'Track Pants & Joggers']
            },
            {
                title: 'Innerwear & Sleepwear',
                items: ['Briefs & Trunks', 'Boxers', 'Vests', 'Sleepwear & Loungewear', 'Thermals']
            },
            {
                title: 'Footwear',
                items: ['Casual Shoes', 'Sports Shoes', 'Formal Shoes', 'Sneakers', 'Sandals & Floaters', 'Flip Flops', 'Socks']
            },
            {
                title: 'Personal Care & Grooming',
                items: ['Fragrances', 'Hair Care', 'Skin Care', 'Shaving & Grooming Tools']
            }
        ],
        women: [
            {
                title: 'Indian & Fusion Wear',
                items: ['Kurtas & Suits', 'Kurtis, Tunics & Tops', 'Sarees', 'Ethnic Wear', 'Leggings, Salwars & Churidars', 'Skirts & Palazzos', 'Dress Materials', 'Lehenga Cholis', 'Dupattas & Shawls', 'Jackets']
            },
            {
                title: 'Western Wear',
                items: ['Dresses', 'Tops', 'Tshirts', 'Jeans', 'Trousers & Capris', 'Shorts & Skirts', 'Co-ords', 'Playsuits', 'Jumpsuits', 'Shrugs', 'Sweaters & Sweatshirts', 'Jackets & Coats', 'Blazers & Waistcoats']
            },
            {
                title: 'Footwear',
                items: ['Flats', 'Casual Shoes', 'Heels', 'Boots', 'Sports Shoes & Sneakers']
            },
            {
                title: 'Beauty & Personal Care',
                items: ['Makeup', 'Skincare', 'Premium Beauty', 'Lipsticks', 'Fragrances']
            },
            {
                title: 'Jewellery',
                items: ['Fashion Jewellery', 'Fine Jewellery', 'Earrings']
            }
        ],
        kids: [
            {
                title: 'Boys Clothing',
                items: ['T-Shirts', 'Shirts', 'Shorts', 'Jeans', 'Trousers', 'Clothing Sets', 'Ethnic Wear', 'Track Pants & Pyjamas', 'Jacket, Sweater & Sweatshirts', 'Party Wear', 'Innerwear & Nightwear']
            },
            {
                title: 'Girls Clothing',
                items: ['Dresses', 'Tops', 'Tshirts', 'Clothing Sets', 'Lehenga choli', 'Kurta Sets', 'Party wear', 'Dungarees & Jumpsuits', 'Skirts & Shorts', 'Tight & Leggings', 'Jeans, Trousers & Capris', 'Jacket, Sweater & Sweatshirts', 'Innerwear & Nightwear']
            },
            {
                title: 'Footwear',
                items: ['Casual Shoes', 'Flipflops', 'Sports Shoes', 'Flats', 'Sandals', 'Heels', 'School Shoes']
            },
            {
                title: 'Toys & Games',
                items: ['Learning & Development', 'Activity Kits', 'Soft Toys', 'Action Figure & Collectibles', 'Dolls & Doll Houses', 'Educational Toys', 'Indoor Games & Puzzles']
            }
        ],
        wedding: [
            {
                title: "Bridal Wear",
                items: ['Bridal Lehenga Choli', 'Banarasi Silk Saree', 'Kanjivaram Saree', 'Anarkali Suits', 'Sharara Sets', 'Bridal Gowns', 'Dupatta & Odhni', 'Lehenga Blouses']
            },
            {
                title: "Groom's Attire",
                items: ['Embroidered Sherwani', 'Jodhpuri Suit', 'Bandgala Suit', 'Nehru Jacket Sets', 'Wedding Kurta Sets', 'Tuxedo & Suits', 'Dhoti Kurta', 'Achkan']
            },
            {
                title: "Kids Wedding Wear",
                items: ['Boys Mini Sherwani', 'Girls Lehenga Choli', 'Kids Anarkali Frocks', 'Boys Kurta Pajama', 'Girls Sharara Sets', 'Kids Footwear', 'Kids Jewellery', 'Hair Accessories']
            },
            {
                title: "Beauty & Accessories",
                items: ['Bridal Jewellery Set', 'Maang Tikka', 'Bangles & Kadas', 'Bridal Heels', 'Embroidered Juttis', 'Bridal Makeup Kit', 'Perfumes & Attar', 'Mens Mojaris']
            }
        ]
    };

    const [activeMenu, setActiveMenu] = useState(null);

    return (
        <header className="fixed w-full z-50 bg-white shadow-sm transition-all duration-300 px-4 sm:px-8" onMouseLeave={() => setActiveMenu(null)}>
            <div className="max-w-[1920px] mx-auto h-[80px] flex items-center justify-between gap-4 lg:gap-12 relative">
                {/* Logo Section */}
                <Link to="/" className="flex items-center flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff3f6c] to-[#ff634a] text-white rounded-lg flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                        <span className="font-display font-black text-2xl">M</span>
                    </div>
                </Link>

                {/* Main Navigation - Categories */}
                <nav className="hidden xl:flex items-center space-x-8 flex-shrink-0 h-full">
                    {navLinks.map((link) => (
                        <div
                            key={link.id}
                            className="h-full flex items-center"
                            onMouseEnter={() => setActiveMenu(link.id)}
                        >
                            <Link
                                to={link.path}
                                className={`text-sm font-bold uppercase tracking-widest h-full flex items-center px-1 border-b-4 transition-all ${activeMenu === link.id ? 'border-primary-500 text-primary-600' : 'border-transparent text-secondary-800'}`}
                            >
                                {link.name}
                            </Link>
                        </div>
                    ))}
                </nav>

                {/* Mega Menu Dropdown */}
                {activeMenu && megaMenuData[activeMenu] && (
                    <div
                        className="absolute top-[80px] left-[-32px] right-[-32px] bg-white border-t border-secondary-50 shadow-2xl z-50 py-10 px-10 animate-in fade-in slide-in-from-top-2 duration-200"
                        onMouseEnter={() => setActiveMenu(activeMenu)}
                    >
                        <div className="max-w-[1400px] mx-auto grid grid-cols-5 gap-8">
                            {megaMenuData[activeMenu].map((section, idx) => (
                                <div key={idx} className="space-y-4">
                                    <h3 className="text-primary-500 font-bold text-[14px] uppercase tracking-widest border-b border-secondary-50 pb-2">
                                        {section.title}
                                    </h3>
                                    <ul className="space-y-1.5">
                                        {section.items.map((item, itemIdx) => (
                                            <li key={itemIdx}>
                                                <Link
                                                    to={`/products?category=${activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)}&search=${encodeURIComponent(item)}`}
                                                    className="text-secondary-500 hover:text-primary-600 hover:font-medium text-[14px] transition-all block"
                                                    onClick={() => setActiveMenu(null)}
                                                >
                                                    {item}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-xl relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-400 group-focus-within:text-primary-600 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search for products, brands and more"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-secondary-50 border border-transparent rounded-lg pl-12 pr-6 py-2.5 text-sm font-medium focus:bg-white focus:border-secondary-100 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none placeholder:text-secondary-400"
                    />
                </form>

                {/* Actions */}
                <div className="flex items-center space-x-2 lg:space-x-8 flex-shrink-0">
                    {/* Profile */}
                    <div className="relative group">
                        <Link to={isAuthenticated ? "/orders" : "/login"} className="flex flex-col items-center group">
                            <div className="p-2 text-secondary-600 group-hover:text-primary-600 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                        </Link>
                    </div>

                    {/* Wishlist */}
                    <Link to="/wishlist" className="hidden sm:flex flex-col items-center group">
                        <div className="p-2 text-secondary-600 group-hover:text-primary-600 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </div>
                    </Link>

                    {/* Bag */}
                    <Link to="/cart" className="flex flex-col items-center group">
                        <div className="p-2 text-secondary-600 group-hover:text-primary-600 transition-colors relative">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                            {getCartCount() > 0 && (
                                <span className="absolute top-1 right-1 bg-primary-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white animate-pulse">
                                    {getCartCount()}
                                </span>
                            )}
                        </div>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="xl:hidden p-2 text-secondary-900">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />) : (<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />)}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar Navigation */}
            <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 xl:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setMobileMenuOpen(false)}>
                <div
                    className={`fixed left-0 top-0 bottom-0 w-[80%] max-w-xs bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
                    onClick={e => e.stopPropagation()}
                >
                    <div className="p-6 border-b border-secondary-50 flex items-center justify-between">
                        <div className="w-10 h-10 bg-primary-600 text-white rounded flex items-center justify-center font-bold">M</div>
                        <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-secondary-400"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>

                    <div className="flex-grow overflow-y-auto p-6">
                        <nav className="space-y-6 text-center">
                            {navLinks.map(link => (
                                <Link key={link.name} to={link.path} onClick={() => setMobileMenuOpen(false)} className="block text-xl font-bold uppercase tracking-wider text-secondary-900 border-b border-secondary-50 pb-4">
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
