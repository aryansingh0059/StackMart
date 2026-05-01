import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const WeddingCatalog = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('all');

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'men', label: "Men's" },
        { id: 'women', label: "Women's" },
        { id: 'kids', label: "Kids'" },
        { id: 'essentials', label: 'Essentials' },
    ];

    const catalog = {
        men: {
            title: "Men's Wedding Collection",
            tagline: "Dress to Impress",
            gradient: 'from-slate-900 to-slate-700',
            accent: '#c9a84c',
            hero: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=900&q=85',
            categories: [
                {
                    title: 'Sherwani & Bandgala',
                    icon: '👑',
                    image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400&q=80',
                    items: ['Embroidered Sherwani', 'Jodhpuri Suit', 'Bandgala Suit', 'Nehru Jacket Sets', 'Achkan'],
                    color: 'from-amber-50 to-amber-100',
                    border: 'border-amber-200',
                    link: '/category/Men?sub=Sherwani'
                },
                {
                    title: 'Wedding Suits',
                    icon: '🎩',
                    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
                    items: ['3-Piece Suits', 'Tuxedo', 'Slim Fit Suits', 'Designer Blazers', 'Indo-Western'],
                    color: 'from-stone-50 to-stone-100',
                    border: 'border-stone-200',
                    link: '/category/Men?sub=Suits'
                },
                {
                    title: 'Kurta & Dhoti Sets',
                    icon: '🌸',
                    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
                    items: ['Kurta Pajama Sets', 'Dhoti Kurta', 'Printed Kurtas', 'Modi Kurtas', 'Festival Kurtas'],
                    color: 'from-rose-50 to-rose-100',
                    border: 'border-rose-200',
                    link: '/category/Men?sub=Kurta'
                },
                {
                    title: 'Footwear',
                    icon: '👞',
                    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
                    items: ['Mojaris', 'Kolhapuri Chappals', 'Wedding Juttis', 'Formal Shoes', 'Nagra Shoes'],
                    color: 'from-yellow-50 to-yellow-100',
                    border: 'border-yellow-200',
                    link: '/category/Men?sub=Footwear'
                },
                {
                    title: 'Accessories',
                    icon: '💎',
                    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4d2f?w=400&q=80',
                    items: ['Pocket Square', 'Cufflinks', 'Brooch', 'Stole & Dupatta', 'Turban (Safa)'],
                    color: 'from-purple-50 to-purple-100',
                    border: 'border-purple-200',
                    link: '/category/Men?sub=Accessories'
                },
                {
                    title: 'Grooming',
                    icon: '🪒',
                    image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&q=80',
                    items: ['Perfumes & Attar', 'Skincare Kits', 'Hair Styling', 'Beard Grooming', 'Gift Sets'],
                    color: 'from-blue-50 to-blue-100',
                    border: 'border-blue-200',
                    link: '/category/Men?sub=Grooming'
                },
            ]
        },
        women: {
            title: "Women's Wedding Collection",
            tagline: "Be Radiant. Be You.",
            gradient: 'from-rose-900 to-pink-700',
            accent: '#e879a0',
            hero: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=900&q=85',
            categories: [
                {
                    title: 'Bridal Lehenga',
                    icon: '👰',
                    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80',
                    items: ['Bridal Lehenga Choli', 'Embroidered Lehenga', 'Zardozi Work', 'Georgette Lehenga', 'Silk Lehenga'],
                    color: 'from-red-50 to-red-100',
                    border: 'border-red-200',
                    link: '/category/Women?sub=Lehenga'
                },
                {
                    title: 'Sarees',
                    icon: '🥻',
                    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80',
                    items: ['Banarasi Silk', 'Kanjivaram', 'Net Saree', 'Georgette Saree', 'Tissue Saree'],
                    color: 'from-pink-50 to-pink-100',
                    border: 'border-pink-200',
                    link: '/category/Women?sub=Sarees'
                },
                {
                    title: 'Suits & Kurta Sets',
                    icon: '✨',
                    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80',
                    items: ['Anarkali Suits', 'Sharara Sets', 'Palazzo Suits', 'Patiala Suits', 'Designer Kurta Sets'],
                    color: 'from-fuchsia-50 to-fuchsia-100',
                    border: 'border-fuchsia-200',
                    link: '/category/Women?sub=Suits'
                },
                {
                    title: 'Jewellery',
                    icon: '💍',
                    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
                    items: ['Bridal Necklace Set', 'Maang Tikka', 'Bangles & Kadas', 'Earrings', 'Nose Ring (Nath)'],
                    color: 'from-amber-50 to-amber-100',
                    border: 'border-amber-200',
                    link: '/category/Women?sub=Jewellery'
                },
                {
                    title: 'Footwear',
                    icon: '👠',
                    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80',
                    items: ['Bridal Heels', 'Embroidered Juttis', 'Block Heels', 'Sandals', 'Bridal Flats'],
                    color: 'from-rose-50 to-rose-100',
                    border: 'border-rose-200',
                    link: '/category/Women?sub=Footwear'
                },
                {
                    title: 'Bridal Beauty',
                    icon: '💄',
                    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
                    items: ['Bridal Makeup Kit', 'Long-Stay Foundation', 'Kajal & Lipstick', 'Skincare Sets', 'Fragrance'],
                    color: 'from-purple-50 to-purple-100',
                    border: 'border-purple-200',
                    link: '/category/Women?sub=Beauty'
                },
            ]
        },
        kids: {
            title: "Kids' Wedding Collection",
            tagline: "Little Stars, Big Moments",
            gradient: 'from-violet-900 to-indigo-700',
            accent: '#a78bfa',
            hero: 'https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?w=900&q=85',
            categories: [
                {
                    title: "Boys' Wedding Wear",
                    icon: '🤵',
                    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80',
                    items: ['Mini Sherwani', 'Boys Kurta Pajama', 'Jodhpuri Sets', 'Nehru Jacket Sets', 'Boys Blazer Sets'],
                    color: 'from-indigo-50 to-indigo-100',
                    border: 'border-indigo-200',
                    link: '/category/Kids?sub=Boys-Wedding'
                },
                {
                    title: "Girls' Wedding Wear",
                    icon: '👗',
                    image: 'https://images.unsplash.com/photo-1576182353842-b4ea71ee71d3?w=400&q=80',
                    items: ['Lehenga Choli', 'Anarkali Frocks', 'Sharara Sets', 'Salwar Kameez', 'Gown Dresses'],
                    color: 'from-violet-50 to-violet-100',
                    border: 'border-violet-200',
                    link: '/category/Kids?sub=Girls-Wedding'
                },
                {
                    title: 'Kids Footwear',
                    icon: '👟',
                    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
                    items: ['Boys Juttis', 'Girls Heeled Sandals', 'Embroidered Flats', 'Party Shoes', 'Fancy Sneakers'],
                    color: 'from-pink-50 to-pink-100',
                    border: 'border-pink-200',
                    link: '/category/Kids?sub=Footwear'
                },
                {
                    title: 'Kids Accessories',
                    icon: '🌟',
                    image: 'https://images.unsplash.com/photo-1607348240583-e3a6a9ba8e04?w=400&q=80',
                    items: ['Kids Jewellery Sets', 'Hair Accessories', 'Turbans for Boys', 'Clutch & Bags', 'Stoles'],
                    color: 'from-amber-50 to-amber-100',
                    border: 'border-amber-200',
                    link: '/category/Kids?sub=Accessories'
                },
            ]
        },
        essentials: {
            title: "Wedding Essentials",
            tagline: "Everything for the Perfect Day",
            gradient: 'from-emerald-900 to-teal-700',
            accent: '#34d399',
            hero: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=85',
            categories: [
                {
                    title: 'Decoration & Decor',
                    icon: '🌹',
                    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80',
                    items: ['Flower Arrangements', 'Table Centerpieces', 'Fairy Lights', 'Backdrop Curtains', 'Balloon Decor'],
                    color: 'from-rose-50 to-rose-100',
                    border: 'border-rose-200',
                    link: '/category/Wedding?sub=Decoration'
                },
                {
                    title: 'Invitations & Stationery',
                    icon: '📜',
                    image: 'https://images.unsplash.com/photo-1434082033009-b81d41d32e1a?w=400&q=80',
                    items: ['Wedding Cards', 'Digital Invites', 'Save-the-Date', 'Menu Cards', 'Thank You Cards'],
                    color: 'from-yellow-50 to-yellow-100',
                    border: 'border-yellow-200',
                    link: '/category/Wedding?sub=Invitations'
                },
                {
                    title: 'Gifts & Favors',
                    icon: '🎁',
                    image: 'https://images.unsplash.com/photo-1513201099705-a9746072231e?w=400&q=80',
                    items: ['Personalized Gift Boxes', 'Dry Fruit Boxes', 'Couple Gifts', 'Return Gifts', 'Shagun Envelopes'],
                    color: 'from-green-50 to-green-100',
                    border: 'border-green-200',
                    link: '/category/Wedding?sub=Gifts'
                },
                {
                    title: 'Photography & Video',
                    icon: '📸',
                    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80',
                    items: ['Photo Albums', 'Wedding Frames', 'Candid Packages', 'Drone Shoots', 'Video Highlights'],
                    color: 'from-blue-50 to-blue-100',
                    border: 'border-blue-200',
                    link: '/category/Wedding?sub=Photography'
                },
                {
                    title: 'Catering & Food',
                    icon: '🍽️',
                    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400&q=80',
                    items: ['Wedding Cakes', 'Mithai & Sweets', 'Catering Sets', 'Beverage Service', 'Dessert Tables'],
                    color: 'from-orange-50 to-orange-100',
                    border: 'border-orange-200',
                    link: '/category/Wedding?sub=Catering'
                },
                {
                    title: 'Mehndi & Beauty',
                    icon: '🪷',
                    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80',
                    items: ['Mehndi Kits', 'Bridal Henna Cones', 'Mehndi Accessories', 'Pre-Bridal Kits', 'Beauty Hampers'],
                    color: 'from-teal-50 to-teal-100',
                    border: 'border-teal-200',
                    link: '/category/Wedding?sub=Mehndi'
                },
                {
                    title: 'Venue & Event',
                    icon: '🏛️',
                    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80',
                    items: ['Stage Decoration', 'Mandap Setup', 'Chair Covers & Sashes', 'Aisle Runner', 'Floral Arches'],
                    color: 'from-purple-50 to-purple-100',
                    border: 'border-purple-200',
                    link: '/category/Wedding?sub=Venue'
                },
                {
                    title: 'Honeymoon & Travel',
                    icon: '✈️',
                    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80',
                    items: ['Honeymoon Kits', 'Travel Bags', 'Couple Accessories', 'Luxury Hampers', 'Memory Books'],
                    color: 'from-cyan-50 to-cyan-100',
                    border: 'border-cyan-200',
                    link: '/category/Wedding?sub=Honeymoon'
                },
            ]
        }
    };

    const allCategories = [
        ...catalog.men.categories.slice(0, 2),
        ...catalog.women.categories.slice(0, 2),
        ...catalog.kids.categories.slice(0, 2),
        ...catalog.essentials.categories.slice(0, 2),
    ];

    const activeData = activeTab === 'all'
        ? { categories: allCategories, title: 'Complete Wedding Catalog', tagline: 'Everything for your Big Day' }
        : catalog[activeTab];

    const handleShopNow = (link) => {
        navigate(link);
    };

    return (
        <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
            {/* ── Hero Banner ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-16">
                <div className="relative rounded-3xl overflow-hidden h-[420px] lg:h-[520px] bg-gradient-to-br from-rose-900 via-pink-800 to-amber-700 shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=85"
                        alt="Wedding Catalog"
                        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
                    />
                    {/* Decorative elements */}
                    <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white/10 rounded-full" />
                    <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/10 rounded-full" />
                    <div className="absolute top-1/2 right-20 -translate-y-1/2 w-24 h-24 bg-white/5 rounded-full blur-3xl" />

                    {/* Floating badges */}
                    <div className="absolute top-8 right-8 bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2">
                        <span className="text-white font-bold text-sm">✨ 2026 Collection</span>
                    </div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
                        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-6">
                            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Wedding Special</span>
                        </div>
                        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-4 leading-none">
                            WEDDING
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-300">
                                CATALOG
                            </span>
                        </h1>
                        <p className="text-white/70 text-base sm:text-lg max-w-xl font-medium mb-8">
                            Complete collections for Men, Women, Kids & all Wedding Essentials — curated for your perfect day.
                        </p>
                        <div className="flex gap-4 flex-wrap justify-center">
                            <button
                                onClick={() => setActiveTab('women')}
                                className="bg-white text-gray-900 font-bold px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-amber-300 transition-colors"
                            >
                                Shop Bridal
                            </button>
                            <button
                                onClick={() => setActiveTab('men')}
                                className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-white/20 transition-colors"
                            >
                                Shop Groom
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Tab Navigation ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-12">
                <div className="flex items-center gap-3 flex-wrap">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 ${activeTab === tab.id
                                ? 'bg-gray-900 text-white shadow-xl scale-105'
                                : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-900 hover:text-gray-900'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* ── Section Header ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter mb-2">
                            {activeData.title}
                        </h2>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">
                            {activeData.tagline}
                        </p>
                    </div>
                    <Link
                        to={activeTab === 'all' ? '/category/Wedding' : `/category/${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
                        className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors"
                    >
                        View All
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* ── Categories Grid ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {activeData.categories.map((cat, idx) => (
                        <div
                            key={idx}
                            className={`bg-white border ${cat.border} rounded-3xl overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
                        >
                            {/* Card Image */}
                            <div className="relative overflow-hidden h-48">
                                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-60`} />
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply"
                                />
                                <div className="absolute top-4 left-4 text-3xl bg-white/90 rounded-2xl w-12 h-12 flex items-center justify-center shadow-sm">
                                    {cat.icon}
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6">
                                <h3 className="text-lg font-black text-gray-900 tracking-tight mb-3">
                                    {cat.title}
                                </h3>
                                <ul className="space-y-1.5 mb-5">
                                    {cat.items.map((item, i) => (
                                        <li key={i}>
                                            <Link
                                                to={cat.link}
                                                className="text-gray-500 hover:text-rose-600 text-sm font-medium transition-colors flex items-center gap-1.5"
                                            >
                                                <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    onClick={() => handleShopNow(cat.link)}
                                    className="w-full bg-gray-900 text-white text-xs font-black uppercase tracking-widest py-3 rounded-xl hover:bg-rose-600 transition-colors"
                                >
                                    Shop Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Section Banners (Men / Women / Kids / Essentials) shown only in 'all' tab ── */}
            {activeTab === 'all' && (
                <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-8">Browse by Category</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                label: "Men's Wedding",
                                sub: 'Sherwanis, Suits & More',
                                tab: 'men',
                                bg: 'from-slate-800 to-slate-600',
                                img: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=500&q=80',
                                emoji: '🤵'
                            },
                            {
                                label: "Women's Wedding",
                                sub: 'Lehengas, Sarees & More',
                                tab: 'women',
                                bg: 'from-rose-700 to-pink-500',
                                img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=80',
                                emoji: '👰'
                            },
                            {
                                label: "Kids' Wedding",
                                sub: 'Adorable Ethnic Wear',
                                tab: 'kids',
                                bg: 'from-violet-700 to-indigo-500',
                                img: 'https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?w=500&q=80',
                                emoji: '🌟'
                            },
                            {
                                label: "Wedding Essentials",
                                sub: 'Decor, Gifts & More',
                                tab: 'essentials',
                                bg: 'from-emerald-700 to-teal-500',
                                img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&q=80',
                                emoji: '🎊'
                            },
                        ].map((section) => (
                            <button
                                key={section.tab}
                                onClick={() => setActiveTab(section.tab)}
                                className={`relative rounded-3xl overflow-hidden h-64 group text-left bg-gradient-to-br ${section.bg} hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
                            >
                                <img
                                    src={section.img}
                                    alt={section.label}
                                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 group-hover:scale-105 transition-all duration-500"
                                />
                                <div className="absolute inset-0 flex flex-col justify-end p-6">
                                    <span className="text-4xl mb-2 block">{section.emoji}</span>
                                    <h3 className="text-white font-black text-xl tracking-tight">{section.label}</h3>
                                    <p className="text-white/70 text-xs font-semibold mt-1">{section.sub}</p>
                                    <div className="mt-4 flex items-center gap-1 text-white/80 text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                                        Explore
                                        <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>
            )}

            {/* ── Why Shop With Us ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 lg:p-16">
                    <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tighter text-center mb-12">
                        Why Shop Your Wedding With Us?
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: '🚚', title: 'Free Delivery', desc: 'Free shipping on all wedding orders above ₹999' },
                            { icon: '↩️', title: 'Easy Returns', desc: '15-day hassle-free return policy on all items' },
                            { icon: '💎', title: 'Premium Quality', desc: 'Curated products from trusted brands & designers' },
                            { icon: '🔒', title: 'Secure Payment', desc: '100% safe checkout with multiple payment options' },
                        ].map((feat) => (
                            <div key={feat.title} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:bg-white/20 transition-colors">
                                    {feat.icon}
                                </div>
                                <h3 className="text-white font-black text-base mb-2">{feat.title}</h3>
                                <p className="text-white/50 text-sm font-medium">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Newsletter ── */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8">
                <div className="bg-gradient-to-br from-rose-50 to-pink-100 border border-rose-100 rounded-3xl p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-black text-gray-900 tracking-tighter mb-2">
                            Get Wedding Inspiration
                        </h2>
                        <p className="text-gray-500 font-medium">Subscribe for exclusive deals, style guides & wedding tips.</p>
                    </div>
                    <div className="flex bg-white rounded-full p-1.5 w-full lg:max-w-md shadow-sm border border-rose-100">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow bg-transparent border-none outline-none px-5 text-sm font-medium text-gray-700 placeholder:text-gray-400"
                        />
                        <button className="bg-gray-900 text-white px-7 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-rose-600 transition-colors whitespace-nowrap">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WeddingCatalog;
