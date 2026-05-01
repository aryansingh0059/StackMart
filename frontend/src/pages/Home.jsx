import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const FALLBACK_CATEGORIES = [
    { name: 'Clothing',     image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80' },
    { name: 'Kids',         image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=400&q=80' },
    { name: 'Electronics',  image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80' },
    { name: 'Home',         image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80' },
    { name: 'Sports',       image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&q=80' },
    { name: 'Beauty',       image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80' },
];

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [catLoading, setCatLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch featured products
    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const response = await api.get('/products?limit=8');
                setFeaturedProducts(response.data.data);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchFeaturedProducts();
    }, []);

    // Fetch categories with images from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/categories');
                if (response.data.success && response.data.data.length > 0) {
                    // Show up to 6 categories that have images
                    setCategories(response.data.data.slice(0, 6));
                } else {
                    setCategories(FALLBACK_CATEGORIES);
                }
            } catch (err) {
                console.warn('Could not load categories from API, using fallback.', err);
                setCategories(FALLBACK_CATEGORIES);
            } finally {
                setCatLoading(false);
            }
        };
        fetchCategories();
    }, []);

    return (
        <div className="pt-32 pb-16"> {/* Spacing for fixed nav */}
            {/* Hero Section - Asymmetric Grid */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[700px]">
                    {/* Main Hero (Left 8 cols) */}
                    <div className="lg:col-span-8 relative bg-[#f5f3ff] rounded-3xl overflow-hidden group">
                        <img
                            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85"
                            alt="Limited Edition"
                            className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 flex flex-col justify-center p-12 lg:p-20 z-10">
                            <div className="mb-8">
                                <div className="inline-block bg-white px-4 py-1 rounded-sm shadow-sm mb-4">
                                    <span className="font-mono text-xs tracking-tighter text-secondary-400">||||||||||||||||| LIMITED EDITION</span>
                                </div>
                                <h1 className="text-7xl lg:text-9xl font-display font-extrabold tracking-tighter text-secondary-950 mb-4 animate-fade-in">
                                    50% <span className="text-3xl lg:text-5xl align-top text-primary-600">OFF</span>
                                </h1>
                                <p className="text-secondary-600 text-lg max-w-md mb-10 leading-relaxed font-medium">
                                    Discover quality fashion that reflects your style and make everyday living more enjoyable.
                                </p>
                                <Link to="/products" className="btn-primary w-fit px-12 py-4">
                                    EXPLORE PRODUCT
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Side Stack (4 cols) */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        {/* Top Promo */}
                        <div className="flex-1 bg-primary-50 rounded-3xl p-10 relative overflow-hidden group">
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-600 bg-white px-3 py-1 rounded-full mb-4 inline-block">For New Commerce</span>
                                    <h2 className="text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-secondary-900 leading-tight">
                                        EXCLUSIVE <br /> OFFER
                                    </h2>
                                    <p className="text-secondary-500 text-sm mt-4 font-medium max-w-[200px]">Welcome for new commerce, we have special offer! claim now!</p>
                                </div>
                                <button className="btn-primary py-2 px-8 text-xs self-start">EXPLORE</button>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80"
                                alt="Promo"
                                className="absolute right-[-10%] bottom-0 h-[80%] object-contain group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        {/* Bottom Promo */}
                        <div className="flex-1 bg-secondary-100 rounded-3xl p-10 relative overflow-hidden group">
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary-400 mb-4 inline-block">New Arrival 2024</span>
                                    <h2 className="text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-secondary-900 leading-tight">
                                        BROWSE <br /> ACCESSORIES
                                    </h2>
                                </div>
                                <div className="flex space-x-2">
                                    <button className="w-10 h-10 border border-secondary-300 rounded-sm flex items-center justify-center hover:bg-black hover:text-white transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                                    <button className="w-10 h-10 bg-black text-white rounded-sm flex items-center justify-center hover:bg-primary-600 transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                                </div>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"
                                alt="Accessories"
                                className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] object-contain group-hover:rotate-12 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Circular Categories */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-display font-bold">Explore Popular Categories</h2>
                    <Link to="/products" className="text-sm font-bold uppercase tracking-widest text-secondary-400 hover:text-primary-600">View All</Link>
                </div>
                <div className="flex flex-wrap justify-between gap-8 sm:gap-4">
                    {catLoading
                        ? [1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="flex flex-col items-center gap-3">
                                <div className="category-circle animate-pulse bg-secondary-100" />
                                <div className="h-3 w-16 bg-secondary-100 rounded animate-pulse" />
                            </div>
                        ))
                        : categories.map((cat) => (
                            <Link key={cat.name} to={`/products?category=${cat.name}`} className="flex flex-col items-center group">
                                <div className="category-circle mb-4 relative">
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80'; }}
                                    />
                                    <div className="absolute inset-0 bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-widest text-secondary-600 group-hover:text-primary-600 transition-colors">{cat.name}</span>
                                {cat.productCount > 0 && (
                                    <span className="text-[10px] text-secondary-400 mt-0.5">{cat.productCount} items</span>
                                )}
                            </Link>
                        ))
                    }
                    <Link to="/products" className="category-circle mb-4 bg-secondary-900 shadow-xl self-start flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </Link>
                </div>
            </section>

            {/* Todays Best Deals */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-display font-bold">Todays Best Deals For You!</h2>
                    <Link to="/products" className="text-xs font-bold uppercase tracking-widest text-secondary-400 flex items-center gap-1 hover:text-primary-600">
                        VIEW ALL <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 4, 5].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="bg-secondary-100 aspect-square rounded-3xl mb-4"></div>
                                <div className="h-4 bg-secondary-100 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-secondary-100 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center py-20 bg-secondary-50 rounded-3xl">
                        <p className="text-secondary-600">{error}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            {/* Newsletter Segment - Reference Style */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20 py-20 border-y border-secondary-50">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="lg:max-w-xl">
                        <h2 className="text-6xl lg:text-7xl font-display font-extrabold tracking-tighter text-secondary-950 mb-4">
                            SUBSCRIBE OUR <br /> NEWSLETTRES
                        </h2>
                    </div>
                    <div className="w-full lg:max-w-2xl flex flex-col sm:flex-row gap-4 items-center">
                        <p className="text-secondary-500 text-sm font-medium mb-4 sm:mb-0 lg:max-w-[300px]">
                            Discover Quality Of Our Brand That Reflects Your Style And Makes Everyday Living More Enjoyable.
                        </p>
                        <div className="flex-grow flex bg-secondary-50 rounded-full p-1 w-full sm:w-auto">
                            <input
                                type="email"
                                placeholder="YOUR EMAIL"
                                className="bg-transparent border-none focus:ring-0 px-6 py-3 flex-grow text-sm font-bold placeholder:text-secondary-300"
                            />
                            <button className="bg-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary-600 transition-colors">
                                CHECK IT NOW
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Banner with Big Typography - Footer Prelude */}
            <section className="max-w-[1920px] mx-auto px-4 sm:px-8 mb-20 overflow-hidden">
                <div className="text-[15rem] font-display font-black tracking-tighter text-secondary-50 leading-none select-none">
                    STACKMART
                </div>
            </section>
        </div>
    );
};

export default Home;
