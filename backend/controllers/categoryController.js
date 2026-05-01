const Product = require('../models/Product');

// Category image mapping — curated Unsplash photos per category
const CATEGORY_IMAGES = {
    Electronics:  'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80',
    Clothing:     'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80',
    Books:        'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80',
    Home:         'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80',
    Kids:         'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&q=80',
    Sports:       'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80',
    Toys:         'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    Men:          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80',
    Women:        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    Accessories:  'https://images.unsplash.com/photo-1534643960519-11ad79bc19df?w=600&q=80',
    Sneakers:     'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    Beauty:       'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    Wedding:      'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
    Other:        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
};

// @desc    Get all categories with image and product count
// @route   GET /api/categories
// @access  Public
exports.getCategories = async (req, res) => {
    try {
        // Aggregate product counts per category from DB
        const counts = await Product.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        const countMap = {};
        counts.forEach(c => { countMap[c._id] = c.count; });

        const categories = Object.entries(CATEGORY_IMAGES).map(([name, image]) => ({
            name,
            image,
            productCount: countMap[name] || 0,
        }));

        res.status(200).json({
            success: true,
            data: categories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
