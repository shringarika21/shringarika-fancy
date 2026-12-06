import Product from '../models/Product.js';
import Category from '../models/Category.js';
import path from 'path';

// @desc    Get all products with filters, search, sorting, pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const pageSize = 12;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? {
          $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { description: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    // Handle category filter - can be slug or ObjectId
    let categoryFilter = {};
    if (req.query.category) {
      // Check if it's a valid ObjectId
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.query.category);
      if (isObjectId) {
        categoryFilter = { category: req.query.category };
      } else {
        // Look up category by slug
        const category = await Category.findOne({ slug: req.query.category });
        if (category) {
          categoryFilter = { category: category._id };
        }
      }
    }

    const featuredFilter = req.query.featured === 'true' ? { isFeatured: true } : {};
    const newArrivalFilter = req.query.newArrival === 'true' ? { isNewArrival: true } : {};
    const bestSellerFilter = req.query.bestSeller === 'true' ? { isBestSeller: true } : {};

    let sortOption = { createdAt: -1 }; // Default: newest

    if (req.query.sortBy) {
      switch (req.query.sortBy) {
        case 'price_asc':
          sortOption = { price: 1 };
          break;
        case 'price_desc':
          sortOption = { price: -1 };
          break;
        case 'newest':
          sortOption = { createdAt: -1 };
          break;
        case 'best_selling':
          sortOption = { isBestSeller: -1, rating: -1 };
          break;
        default:
          sortOption = { createdAt: -1 };
      }
    }

    const count = await Product.countDocuments({
      ...keyword,
      ...categoryFilter,
      ...featuredFilter,
      ...newArrivalFilter,
      ...bestSellerFilter,
    });

    const products = await Product.find({
      ...keyword,
      ...categoryFilter,
      ...featuredFilter,
      ...newArrivalFilter,
      ...bestSellerFilter,
    })
      .populate('category', 'name slug')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort(sortOption);

    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');

    if (product) {
      // Get related products (same category, excluding current)
      const relatedProducts = await Product.find({
        category: product.category._id,
        _id: { $ne: product._id },
      })
        .limit(4)
        .populate('category', 'name slug');

      res.json({ product, relatedProducts });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    // Handle both JSON and FormData
    const body = req.body;
    const { name, description, price, discountPrice, category, stock, isFeatured, isNewArrival, isBestSeller } = body;

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ success: false, message: 'Category not found' });
    }

    // Process uploaded images if any
    const imagePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const product = new Product({
      name,
      description,
      price,
      discountPrice: discountPrice || 0,
      category,
      images: imagePaths,
      stock: stock || 10,
      isFeatured: isFeatured || false,
      isNewArrival: isNewArrival || false,
      isBestSeller: isBestSeller || false,
    });

    const createdProduct = await product.save();
    const populatedProduct = await Product.findById(createdProduct._id).populate('category', 'name slug');

    res.status(201).json(populatedProduct);
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, discountPrice, category, stock, isFeatured, isNewArrival, isBestSeller } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.discountPrice = discountPrice !== undefined ? discountPrice : product.discountPrice;
      product.category = category || product.category;
      product.stock = stock !== undefined ? stock : product.stock;
      product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
      product.isNewArrival = isNewArrival !== undefined ? isNewArrival : product.isNewArrival;
      product.isBestSeller = isBestSeller !== undefined ? isBestSeller : product.isBestSeller;

      // Process uploaded images if any
      if (req.files && req.files.length > 0) {
        const newImagePaths = req.files.map(file => `/uploads/${file.filename}`);
        product.images = [...product.images, ...newImagePaths];
      }

      const updatedProduct = await product.save();
      const populatedProduct = await Product.findById(updatedProduct._id).populate('category', 'name slug');

      res.json(populatedProduct);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
