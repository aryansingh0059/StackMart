import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 5000 // 5 second timeout
});

// Mock data for fallback
const MOCK_PRODUCTS = [
    {
        _id: '1',
        title: 'Premium Wireless Headphones',
        description: 'High-fidelity sound with noise cancellation technology.',
        price: 12999,
        category: 'Electronics',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'
    },
    {
        _id: '2',
        title: 'Ergonomic Office Chair',
        description: 'Comfortable mesh chair with lumbar support for long hours.',
        price: 8999,
        category: 'Furniture',
        stock: 8,
        image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80'
    },
    {
        _id: '3',
        title: 'Smart Fitness Watch',
        description: 'Track your health metrics and workout progress 24/7.',
        price: 4999,
        category: 'Electronics',
        stock: 25,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'
    },
    {
        _id: '4',
        title: 'Minimalist Backpack',
        description: 'Durable and stylish backpack for daily commute.',
        price: 2499,
        category: 'Fashion',
        stock: 50,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'
    },
    {
        _id: '5',
        title: 'Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with blue switches.',
        price: 6499,
        category: 'Electronics',
        stock: 12,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=500&q=80'
    },
    {
        _id: '6',
        title: 'running Shoes',
        description: 'Lightweight and breathable running shoes for athletes.',
        price: 3999,
        category: 'Sports',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'
    }
];

// Add a request interceptor
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle network errors or server unreachable
        if (!error.response && error.config) {
            console.warn('Network error or backend unreachable. Using mock data if applicable.');

            // Mock response for products endpoint
            if (error.config.url && error.config.url.includes('/products')) {
                return Promise.resolve({
                    data: {
                        success: true,
                        data: MOCK_PRODUCTS,
                        pagination: {
                            total: MOCK_PRODUCTS.length,
                            page: 1,
                            pages: 1
                        }
                    }
                });
            }
        }

        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
