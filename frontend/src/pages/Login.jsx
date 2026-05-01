import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(formData.email, formData.password);

        if (result.success) {
            navigate('/products');
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 bg-white relative overflow-hidden">
            {/* Decorative background text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-display font-black text-secondary-50 select-none pointer-events-none opacity-50">
                AUTH
            </div>

            <div className="max-w-md w-full relative z-10">
                <div className="bg-white rounded-[2.5rem] shadow-premium p-10 lg:p-12 border border-secondary-50">
                    <div className="text-center mb-10">
                        <Link to="/" className="inline-flex items-center space-x-2 mb-8">
                            <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center">
                                <span className="font-display font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-display font-extrabold tracking-tighter text-secondary-900 uppercase">
                                STACKMART
                            </span>
                        </Link>
                        <h2 className="text-4xl font-display font-black text-secondary-950 uppercase tracking-tighter mb-2">Welcome Back</h2>
                        <p className="text-secondary-400 text-[10px] font-bold uppercase tracking-[0.3em]">Sign in to your account</p>
                    </div>

                    {error && (
                        <div className="bg-accent/5 border border-accent/10 text-accent px-4 py-3 rounded-2xl mb-6 text-xs font-bold uppercase tracking-widest text-center animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400 mb-3 ml-2">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-secondary-50 border-none rounded-2xl px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-secondary-200"
                                placeholder="name@stackmart.com"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-3 px-2">
                                <label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400">
                                    Password
                                </label>
                                <Link to="#" className="text-[10px] font-bold text-primary-600 uppercase tracking-widest hover:underline">Forgot?</Link>
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-secondary-50 border-none rounded-2xl px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-secondary-200"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 text-xs font-black uppercase tracking-[0.2em] relative group overflow-hidden"
                        >
                            {loading ? 'SIGNING IN...' : 'SIGN IN TO ACCOUNT'}
                            <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 skew-x-[-20deg] transition-transform duration-500" />
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-secondary-400 text-xs font-bold uppercase tracking-widest">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-black ml-1 transition-colors">
                                JOIN THE FAMILY
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
