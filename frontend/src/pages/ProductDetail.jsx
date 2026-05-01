import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addingToCart, setAddingToCart] = useState(false);
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            setProduct(response.data.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        setAddingToCart(true);
        const result = await addToCart(product._id, quantity);
        setAddingToCart(false);
        if (result.success) {
            // Success feedback?
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
                <p className="text-secondary-400 text-lg mb-4">Product not found</p>
                <Link to="/products" className="btn-primary">Back to Shop</Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 pt-40 pb-20">
            <div className="mb-12">
                <nav className="flex items-center text-xs font-bold uppercase tracking-[0.2em] text-secondary-400">
                    <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <Link to="/products" className="hover:text-primary-600 transition-colors">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-secondary-900">{product.name || product.title}</span>
                </nav>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                {/* Product Image Area */}
                <div className="relative group">
                    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-secondary-50 shadow-premium">
                        <img
                            src={product.image}
                            alt={product.name || product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    {product.stock === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-[2rem]">
                            <span className="text-white font-display font-black text-3xl uppercase tracking-tighter">Sold Out</span>
                        </div>
                    )}
                </div>

                {/* Info Area */}
                <div className="flex flex-col">
                    <div className="mb-10">
                        <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-6">
                            {product.category}
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-display font-extrabold text-secondary-950 mb-6 leading-tight uppercase tracking-tighter">
                            {product.name || product.title}
                        </h1>
                        <div className="flex items-center space-x-2 mb-8">
                            <div className="flex text-amber-400 items-center">
                                {[1, 2, 3, 4, 5].map(s => <svg key={s} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                            </div>
                            <span className="text-xs font-bold text-secondary-400 tracking-widest">(1.2K CUSTOMER REVIEWS)</span>
                        </div>
                        <p className="text-secondary-500 text-lg leading-relaxed font-medium">
                            {product.description}
                        </p>
                    </div>

                    <div className="mb-10">
                        <div className="flex items-baseline space-x-3 mb-4">
                            <span className="text-5xl font-display font-black text-secondary-950">
                                {product.price.toLocaleString()} <span className="text-xl font-bold text-secondary-400 tracking-tighter uppercase">DZD</span>
                            </span>
                        </div>
                        <div className={`flex items-center text-xs font-black uppercase tracking-widest ${product.stock > 0 ? 'text-green-600' : 'text-accent'}`}>
                            <span className={`w-2 h-2 rounded-full mr-2 ${product.stock > 0 ? 'bg-green-600' : 'bg-accent'} animate-pulse`}></span>
                            {product.stock > 0 ? `${product.stock} items available` : 'Currently out of stock'}
                        </div>
                    </div>

                    {product.stock > 0 && (
                        <div className="space-y-12">
                            <div>
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400 mb-6">Select Quantity</h4>
                                <div className="flex items-center space-x-6">
                                    <div className="flex items-center bg-secondary-50 rounded-2xl p-1 shadow-sm">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-12 h-12 flex items-center justify-center text-secondary-900 hover:bg-white rounded-xl transition-all font-bold text-xl"
                                        >
                                            -
                                        </button>
                                        <span className="w-14 text-center font-display font-black text-lg text-secondary-950">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="w-12 h-12 flex items-center justify-center text-secondary-900 hover:bg-white rounded-xl transition-all font-bold text-xl"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="text-[10px] font-bold text-secondary-300">MAX {product.stock} ITEMS</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={addingToCart}
                                    className="flex-1 btn-primary py-5 text-sm uppercase tracking-[0.2em] font-black group relative overflow-hidden"
                                >
                                    {addingToCart ? 'ADDING TO BAG...' : 'ADD TO SHOPPING BAG'}
                                    <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 skew-x-[-20deg] transition-transform duration-500" />
                                </button>
                                <button className="w-16 h-16 border-2 border-secondary-100 rounded-full flex items-center justify-center text-secondary-900 hover:bg-secondary-50 hover:border-secondary-200 transition-all group">
                                    <svg className="w-6 h-6 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.364-1.364a4.5 4.5 0 00-6.364 0z" /></svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
