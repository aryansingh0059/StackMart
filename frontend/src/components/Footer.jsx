import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12 overflow-hidden relative">
            {/* Background Decorative Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-display font-black tracking-tighter text-white/[0.03] select-none pointer-events-none whitespace-nowrap">
                STACKMART
            </div>

            <div className="max-w-[1920px] mx-auto px-4 sm:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center space-x-3 mb-8">
                            <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center">
                                <span className="font-display font-bold text-2xl">S</span>
                            </div>
                            <span className="text-3xl font-display font-black tracking-tighter">STACKMART</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-medium mb-10">
                            Redefining modern fashion with minimalist design and premium quality. Your destination for style that speaks volumes.
                        </p>
                        <div className="flex space-x-4">
                            {['IG', 'TW', 'FB', 'YT'].map(social => (
                                <Link key={social} to="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs font-bold hover:bg-white hover:text-black transition-all">
                                    {social}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Columns */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-primary-400">Shopping</h3>
                        <ul className="space-y-4">
                            {['New Arrivals', 'Best Sellers', 'Sale', 'Accessories'].map(item => (
                                <li key={item}><Link to="/products" className="text-gray-400 hover:text-white transition-colors font-medium">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-primary-400">Support</h3>
                        <ul className="space-y-4">
                            {['Order Tracking', 'Shipping Policy', 'Returns', 'FAQs'].map(item => (
                                <li key={item}><Link to="#" className="text-gray-400 hover:text-white transition-colors font-medium">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 text-primary-400">Company</h3>
                        <ul className="space-y-4">
                            {['About Us', 'Contact', 'Stores', 'Privacy'].map(item => (
                                <li key={item}><Link to="#" className="text-gray-400 hover:text-white transition-colors font-medium">{item}</Link></li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">
                        &copy; {new Date().getFullYear()} STACKMART. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-gray-500">
                        <Link to="#" className="hover:text-white transition-colors">Terms of Use</Link>
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
