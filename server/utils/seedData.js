import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';

import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

dotenv.config();

const categories = [
  {
    name: 'Makeup',
    slug: 'makeup',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    description: 'Premium makeup products for every look',
  },
  {
    name: 'Skincare',
    slug: 'skincare',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop',
    description: 'Nourishing skincare for radiant skin',
  },
  {
    name: 'Hair Care',
    slug: 'hair-care',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop',
    description: 'Professional hair care essentials',
  },
  {
    name: 'Beauty Accessories',
    slug: 'beauty-accessories',
    image: 'https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=400&h=400&fit=crop',
    description: 'Essential beauty tools & accessories',
  },
  {
    name: 'Jewellery & Fancy Items',
    slug: 'jewellery-fancy-items',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
    description: 'Elegant jewellery and fancy accessories',
  },
  {
    name: 'Personal Care',
    slug: 'personal-care',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop',
    description: 'Daily personal care essentials',
  },
];

const products = [
  // Makeup Products
  {
    name: 'Velvet Matte Lipstick - Ruby Red',
    slug: 'velvet-matte-lipstick-ruby-red',
    description: 'Luxurious matte lipstick with intense pigmentation and long-lasting wear. Enriched with vitamin E for smooth application.',
    price: 499,
    discountPrice: 399,
    category: 'Makeup',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=500&h=500&fit=crop',
    ],
    stock: 50,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: 'Glow Foundation SPF 30 - Natural Beige',
    slug: 'glow-foundation-spf-30-natural-beige',
    description: 'Lightweight foundation with buildable coverage and sun protection. Gives a natural, radiant finish all day.',
    price: 899,
    discountPrice: 749,
    category: 'Makeup',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
    ],
    stock: 30,
    isFeatured: true,
    isNewArrival: true,
    rating: 4.8,
  },
  {
    name: 'Eyeshadow Palette - Rose Gold Dreams',
    slug: 'eyeshadow-palette-rose-gold-dreams',
    description: '12 highly pigmented shades in matte, shimmer, and metallic finishes. Perfect for day to night looks.',
    price: 1299,
    discountPrice: 999,
    category: 'Makeup',
    images: [
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop',
    ],
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: 'Waterproof Mascara - Volume & Length',
    slug: 'waterproof-mascara-volume-length',
    description: 'Smudge-proof, clump-free formula that adds dramatic volume and length. Lasts all day without flaking.',
    price: 349,
    discountPrice: 299,
    category: 'Makeup',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
    ],
    stock: 60,
    isNewArrival: true,
    rating: 4.7,
  },
  {
    name: 'Blush & Highlighter Duo - Peach Glow',
    slug: 'blush-highlighter-duo-peach-glow',
    description: 'Two-in-one compact with a silky blush and luminous highlighter. Creates a fresh, radiant complexion.',
    price: 599,
    discountPrice: 499,
    category: 'Makeup',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
    ],
    stock: 40,
    isBestSeller: true,
    rating: 4.8,
  },

  // Skincare Products
  {
    name: 'Vitamin C Brightening Serum',
    slug: 'vitamin-c-brightening-serum',
    description: 'Powerful antioxidant serum with 20% Vitamin C, hyaluronic acid, and ferulic acid. Brightens and evens skin tone.',
    price: 1499,
    discountPrice: 1199,
    category: 'Skincare',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1620916566398-79f84c57dc90?w=500&h=500&fit=crop',
    ],
    stock: 35,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: 'Hyaluronic Acid Moisturizer',
    slug: 'hyaluronic-acid-moisturizer',
    description: 'Deeply hydrating moisturizer with 3 molecular weights of hyaluronic acid. Locks in moisture for plump, supple skin.',
    price: 899,
    discountPrice: 749,
    category: 'Skincare',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop',
    ],
    stock: 45,
    isNewArrival: true,
    rating: 4.8,
  },
  {
    name: 'Retinol Night Cream',
    slug: 'retinol-night-cream',
    description: 'Anti-aging night cream with encapsulated retinol, peptides, and ceramides. Reduces fine lines while you sleep.',
    price: 1799,
    discountPrice: 1499,
    category: 'Skincare',
    images: [
      'https://images.unsplash.com/photo-1620916566398-79f84c57dc90?w=500&h=500&fit=crop',
    ],
    stock: 20,
    isFeatured: true,
    rating: 4.9,
  },
  {
    name: 'Gentle Foaming Cleanser',
    slug: 'gentle-foaming-cleanser',
    description: 'pH-balanced cleanser that removes impurities without stripping natural oils. Suitable for all skin types.',
    price: 449,
    discountPrice: 379,
    category: 'Skincare',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop',
    ],
    stock: 55,
    isBestSeller: true,
    rating: 4.7,
  },
  {
    name: 'Rose Water Toner',
    slug: 'rose-water-toner',
    description: 'Pure rose water toner to soothe, hydrate, and prep skin. Alcohol-free formula suitable for sensitive skin.',
    price: 299,
    discountPrice: 249,
    category: 'Skincare',
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=500&fit=crop',
    ],
    stock: 70,
    isNewArrival: true,
    rating: 4.6,
  },

  // Hair Care Products
  {
    name: 'Argan Oil Hair Serum',
    slug: 'argan-oil-hair-serum',
    description: 'Lightweight serum with Moroccan argan oil. Tames frizz, adds shine, and protects from heat styling.',
    price: 649,
    discountPrice: 549,
    category: 'Hair Care',
    images: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop',
    ],
    stock: 40,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    name: 'Keratin Repair Shampoo & Conditioner Set',
    slug: 'keratin-repair-shampoo-conditioner-set',
    description: 'Professional salon formula with keratin proteins. Strengthens damaged hair and restores natural shine.',
    price: 1199,
    discountPrice: 999,
    category: 'Hair Care',
    images: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop',
    ],
    stock: 25,
    isNewArrival: true,
    rating: 4.7,
  },
  {
    name: 'Scalp Revitalizing Oil',
    slug: 'scalp-revitalizing-oil',
    description: 'Ayurvedic blend of bhringraj, amla, and brahmi oils. Promotes healthy hair growth and reduces hair fall.',
    price: 599,
    discountPrice: 499,
    category: 'Hair Care',
    images: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop',
    ],
    stock: 30,
    isBestSeller: true,
    rating: 4.9,
  },

  // Beauty Accessories
  {
    name: 'Professional Makeup Brush Set - 12 Pcs',
    slug: 'professional-makeup-brush-set-12-pcs',
    description: 'Complete face and eye brush set with synthetic bristles. Includes storage case for travel.',
    price: 1499,
    discountPrice: 1199,
    category: 'Beauty Accessories',
    images: [
      'https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=500&h=500&fit=crop',
    ],
    stock: 20,
    isFeatured: true,
    rating: 4.8,
  },
  {
    name: 'LED Lighted Makeup Mirror',
    slug: 'led-lighted-makeup-mirror',
    description: 'Hollywood-style vanity mirror with adjustable LED brightness. 1x, 2x, 3x magnification panels.',
    price: 2499,
    discountPrice: 1999,
    category: 'Beauty Accessories',
    images: [
      'https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=500&h=500&fit=crop',
    ],
    stock: 15,
    isNewArrival: true,
    rating: 4.9,
  },
  {
    name: 'Jade Roller & Gua Sha Set',
    slug: 'jade-roller-gua-sha-set',
    description: 'Authentic jade facial massage tools. Reduces puffiness, improves circulation, enhances product absorption.',
    price: 799,
    discountPrice: 649,
    category: 'Beauty Accessories',
    images: [
      'https://images.unsplash.com/photo-1629022839877-61f0869e3a11?w=500&h=500&fit=crop',
    ],
    stock: 35,
    isBestSeller: true,
    rating: 4.7,
  },

  // Jewellery & Fancy Items
  {
    name: 'Pearl Drop Earrings - Gold Plated',
    slug: 'pearl-drop-earrings-gold-plated',
    description: 'Elegant freshwater pearl earrings with 18k gold plating. Perfect for weddings and special occasions.',
    price: 1299,
    discountPrice: 999,
    category: 'Jewellery & Fancy Items',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop',
    ],
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    name: 'Kundan Choker Necklace Set',
    slug: 'kundan-choker-necklace-set',
    description: 'Traditional Kundan choker with matching earrings. Intricate craftsmanship for festive celebrations.',
    price: 3499,
    discountPrice: 2799,
    category: 'Jewellery & Fancy Items',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop',
    ],
    stock: 10,
    isNewArrival: true,
    rating: 4.9,
  },
  {
    name: 'Designer Bangles Set - Gold & Rose Gold',
    slug: 'designer-bangles-set-gold-rose-gold',
    description: 'Set of 12 lightweight designer bangles in mixed finishes. Stackable for versatile styling.',
    price: 899,
    discountPrice: 699,
    category: 'Jewellery & Fancy Items',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop',
    ],
    stock: 30,
    isBestSeller: true,
    rating: 4.7,
  },

  // Personal Care
  {
    name: 'Luxury Perfume - Midnight Rose',
    slug: 'luxury-perfume-midnight-rose',
    description: 'Enchanting fragrance with notes of rose, jasmine, vanilla, and sandalwood. Long-lasting EDP concentration.',
    price: 2199,
    discountPrice: 1799,
    category: 'Personal Care',
    images: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop',
    ],
    stock: 20,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
  },
  {
    name: 'Hand & Nail Cream Set - 3 Fragrances',
    slug: 'hand-nail-cream-set-3-fragrances',
    description: 'Set of 3 nourishing hand creams with shea butter and vitamin E. Non-greasy, quick-absorbing formula.',
    price: 549,
    discountPrice: 449,
    category: 'Personal Care',
    images: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop',
    ],
    stock: 40,
    isNewArrival: true,
    rating: 4.6,
  },
  {
    name: 'Body Lotion - Almond & Honey',
    slug: 'body-lotion-almond-honey',
    description: 'Rich body lotion with sweet almond oil and honey extract. 24-hour moisture for soft, glowing skin.',
    price: 399,
    discountPrice: 329,
    category: 'Personal Care',
    images: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&h=500&fit=crop',
    ],
    stock: 50,
    isBestSeller: true,
    rating: 4.7,
  },
];

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    console.log('🗑️  Previous data cleared');

    // Small delay to ensure deletes are complete
    await new Promise(resolve => setTimeout(resolve, 500));

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@shringarika.com',
      password: 'admin123',
      role: 'admin',
      phone: '8962881014',
    });

    console.log('👤 Admin user created:', adminUser.email);

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`📁 ${createdCategories.length} categories created`);

    // Map category names to IDs
    const categoryMap = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });

    // Create products with category references
    const productsWithCategories = products.map((product) => ({
      ...product,
      category: categoryMap[product.category],
    }));

    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`📦 ${createdProducts.length} products created`);

    // Update category item counts
    for (const category of createdCategories) {
      const count = await Product.countDocuments({ category: category._id });
      await Category.findByIdAndUpdate(category._id, { itemCount: count });
    }

    console.log('✅ Seed data imported successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Email: admin@shringarika.com');
    console.log('   Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('🗑️  All data destroyed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error destroying data:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
