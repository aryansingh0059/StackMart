import { useEffect, useState } from 'react';
import { useSearchParams, Link, useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const { categoryName } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [filters, setFilters] = useState({
        category: categoryName || searchParams.get('category') || 'All',
        search: searchParams.get('sub') || searchParams.get('search') || ''
    });
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
    const [totalPages, setTotalPages] = useState(1);
    const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(filters.search);
        }, 500);
        return () => clearTimeout(timer);
    }, [filters.search]);

    // Full category list matching the DB enum
    const categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home', 'Kids', 'Sports', 'Toys', 'Men', 'Women', 'Accessories', 'Sneakers', 'Beauty', 'Wedding', 'Other'];

    // Sync URL params → filters state (runs on navigation, e.g. Navbar or Home category click)
    useEffect(() => {
        const urlSearch = searchParams.get('search') || '';
        const urlCategory = categoryName || searchParams.get('category') || 'All';
        setFilters(prev => {
            if (urlSearch !== prev.search || urlCategory !== prev.category) {
                return { category: urlCategory, search: urlSearch };
            }
            return prev;
        });
        setPage(parseInt(searchParams.get('page')) || 1);
    }, [searchParams, categoryName]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            let url = `/products?page=${page}&limit=12`;
            if (filters.category !== 'All') url += `&category=${filters.category}`;
            if (debouncedSearch) url += `&search=${debouncedSearch}`;

            const response = await api.get(url);

            if (response.data && response.data.data) {
                setProducts(response.data.data);
                if (response.data.pagination) {
                    setTotalPages(response.data.pagination.pages);
                }
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    // Fetch products whenever filters or page change
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchProducts();
    }, [filters.category, debouncedSearch, page]);



    const handleCategoryChange = (category) => {
        setPage(1);
        if (category === 'All') {
            navigate('/products');
        } else {
            navigate(`/products?category=${category}`);
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 pt-40 pb-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 px-4">
                <div>
                    <h1 className="text-5xl lg:text-6xl font-display font-extrabold tracking-tighter text-secondary-950 uppercase mb-4">
                        {filters.category === 'All' ? 'Our Collections' : filters.category}
                    </h1>
                    <p className="text-secondary-400 font-bold uppercase tracking-[0.3em] text-[10px]">
                        Showing {products.length} of items
                    </p>
                </div>

                {/* Categories Pills */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => handleCategoryChange(category)}
                            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${filters.category === category
                                ? 'bg-secondary-900 text-white shadow-xl scale-105'
                                : 'bg-transparent text-secondary-400 border border-secondary-100 hover:border-secondary-900 hover:text-secondary-900'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Status bar if searching */}
            {debouncedSearch && (
                <div className="mb-10 px-4 flex items-center space-x-4">
                    <span className="text-xs font-bold text-secondary-400 uppercase tracking-widest">Search results for:</span>
                    <span className="bg-primary-50 text-primary-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">"{debouncedSearch}"</span>
                    <button onClick={() => setFilters({ ...filters, search: '' })} className="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline">Clear Search</button>
                </div>
            )}

            {/* Products Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="animate-pulse">
                            <div className="bg-secondary-50 aspect-[4/5] rounded-3xl mb-6"></div>
                            <div className="h-4 bg-secondary-50 rounded w-3/4 mb-3"></div>
                            <div className="h-4 bg-secondary-50 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
            ) : products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-32 bg-secondary-50 rounded-[3rem]">
                    <svg className="w-12 h-12 mx-auto text-secondary-200 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <h3 className="text-xl font-display font-black text-secondary-950 uppercase tracking-tighter mb-2">No items found</h3>
                    <p className="text-secondary-400 text-xs font-bold uppercase tracking-widest">Try adjusting your filters or search terms.</p>
                </div>
            )}

            {/* Pagination */}
            {products.length > 0 && totalPages > 1 && (
                <div className="flex justify-center items-center mt-24 space-x-1">
                    <button
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 1}
                        className="w-12 h-12 flex items-center justify-center text-secondary-400 hover:text-secondary-900 disabled:opacity-30 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                        const pNum = index + 1;
                        return (
                            <button
                                key={pNum}
                                onClick={() => handlePageChange(pNum)}
                                className={`w-12 h-12 rounded-full text-xs font-black transition-all duration-300 ${page === pNum
                                    ? 'bg-secondary-900 text-white shadow-lg scale-110'
                                    : 'text-secondary-400 hover:bg-secondary-50 hover:text-secondary-900'}`}
                            >
                                {pNum.toString().padStart(2, '0')}
                            </button>
                        );
                    })}

                    <button
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page === totalPages}
                        className="w-12 h-12 flex items-center justify-center text-secondary-400 hover:text-secondary-900 disabled:opacity-30 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            )}
        </div>
    );
};

export default Products;
