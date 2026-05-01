import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        setLoading(true);
        const result = await addToCart(product._id);
        setLoading(false);
        if (result.success) {
            // Optional: Show toast or success indicator
        }
    };

    // Helper for currency
    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'DZD', // Using reference currency or default
            maximumFractionDigits: 0
        }).format(price).replace('DZD', '').trim();
    };

    return (
        <div className="group relative bg-white">
            {/* Wishlist Button */}
            <button
                onClick={(e) => { e.preventDefault(); setIsWishlisted(!isWishlisted); }}
                className={`card-wishlist ${isWishlisted ? 'text-accent opacity-100 scale-110 shadow-lg' : 'opacity-0 group-hover:opacity-100'}`}
            >
                <svg className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.364-1.364a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>

            {/* Image Container */}
            <Link to={`/products/${product._id}`} className="block aspect-[4/5] bg-secondary-50 rounded-2xl overflow-hidden mb-6 relative">
                <img
                    src={product.image}
                    alt={product.title || product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Quick Buy Overlay */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0 || loading}
                        className="w-full bg-white text-secondary-900 py-3 rounded-xl text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-secondary-900 hover:text-white transition-all transform active:scale-95"
                    >
                        {loading ? 'ADDING...' : product.stock === 0 ? 'OUT OF STOCK' : 'QUICK ADD'}
                    </button>
                </div>
            </Link>

            {/* Product Info */}
            <div className="px-2">
                <Link to={`/products/${product._id}`}>
                    <h3 className="text-sm font-bold text-secondary-900 uppercase tracking-tight mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
                        {product.title || product.name}
                    </h3>
                </Link>

                {/* Rating & Price row */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                        <div className="flex text-amber-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            ))}
                        </div>
                        <span className="text-[10px] font-bold text-secondary-300">(1.2K)</span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-black text-secondary-950">
                            {formatPrice(product.price)} <span className="text-[10px] font-bold text-secondary-400">DZD</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
