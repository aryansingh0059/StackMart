require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected');

    // Update the existing t-shirt with a working image URL
    const updated = await Product.findByIdAndUpdate(
        '69da2d2c0078bad6bc2dfe5b',
        {
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
            description: "A comfortable and stylish round neck t-shirt for men. Perfect for casual outings, made from 100% premium cotton with a relaxed fit. Available in multiple colors."
        },
        { new: true }
    );

    if (updated) {
        console.log('Updated product image:');
        console.log('  Title:', updated.title);
        console.log('  Image:', updated.image);
        console.log('  Category:', updated.category);
    } else {
        console.log('Product not found!');
    }

    await mongoose.disconnect();
    console.log('Done');
}

run().catch(err => { console.error(err); process.exit(1); });
