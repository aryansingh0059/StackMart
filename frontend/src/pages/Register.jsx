import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        const result = await register(formData.name, formData.email, formData.password);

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
                JOIN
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
                        <h2 className="text-4xl font-display font-black text-secondary-950 uppercase tracking-tighter mb-2">Create Account</h2>
                        <p className="text-secondary-400 text-[10px] font-bold uppercase tracking-[0.3em]">Join the StackMart inner circle</p>
                    </div>

                    {error && (
                        <div className="bg-accent/5 border border-accent/10 text-accent px-4 py-3 rounded-2xl mb-6 text-xs font-bold uppercase tracking-widest text-center animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400 mb-3 ml-2">
                                Full Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-secondary-50 border-none rounded-2xl px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-secondary-200"
                                placeholder="John Doe"
                            />
                        </div>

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
                                placeholder="name@example.com"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="password" className="block text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400 mb-3 ml-2">
                                    Password
                                </label>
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
                            <div>
                                <label htmlFor="confirmPassword" className="block text-[10px] font-black uppercase tracking-[0.3em] text-secondary-400 mb-3 ml-2">
                                    Confirm
                                </label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full bg-secondary-50 border-none rounded-2xl px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-secondary-200"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full btn-primary py-4 text-xs font-black uppercase tracking-[0.2em] relative group overflow-hidden"
                            >
                                {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 skew-x-[-20deg] transition-transform duration-500" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-secondary-400 text-xs font-bold uppercase tracking-widest">
                            Already have an account?{' '}
                            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-black ml-1 transition-colors">
                                SIGN IN
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
