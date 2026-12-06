import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, Truck, Star, Box, Heart, Sparkles, Loader2, ChevronDown, LogOut, Users, Package, MessageSquare, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import { contactService } from '../services/contactService';
import { Modal, ConfirmDialog } from '../components/common/Modal';
import { AdminTableSkeleton, StatCardSkeleton } from '../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const tabs = [
  { id: 'overview', label: 'Overview', icon: TrendingUp },
  { id: 'products', label: 'Products', icon: Box },
  { id: 'categories', label: 'Categories', icon: Star },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
];

export default function AdminDashboardPage() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  // Redirect if not admin
  useEffect(() => {
    if (!isAdmin) navigate('/admin/login');
  }, [isAdmin, navigate]);

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ products: 0, categories: 0, inquiries: 0, lowStock: 0 });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: '', name: '' });
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', discountPrice: '', category: '', stock: '',
    isFeatured: false, isNewArrival: false, isBestSeller: false, images: []
  });
  const [categoryForm, setCategoryForm] = useState({
    name: '', description: '', image: ''
  });
  const [submitting, setSubmitting] = useState(false);

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, categoriesRes, inquiriesRes] = await Promise.all([
        productService.getProducts({ page: 1, limit: 1000 }),
        categoryService.getCategories(),
        contactService.getMessages(),
      ]);

      setProducts(productsRes.products || []);
      setCategories(categoriesRes || []);
      setInquiries(inquiriesRes || []);

      // Calculate stats
      const lowStockCount = (productsRes.products || []).filter(p => p.stock > 0 && p.stock <= 10).length;
      setStats({
        products: productsRes.total || productsRes.products?.length || 0,
        categories: categoriesRes?.length || 0,
        inquiries: inquiriesRes?.length || 0,
        lowStock: lowStockCount,
      });
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Product Form Handlers
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = {
        ...productForm,
        price: parseFloat(productForm.price),
        discountPrice: parseFloat(productForm.discountPrice) || 0,
        stock: parseInt(productForm.stock) || 0,
      };

      if (editingProduct) {
        await productService.updateProduct(editingProduct._id, data);
        toast.success('Product updated successfully');
      } else {
        await productService.createProduct(data);
        toast.success('Product created successfully');
      }
      setShowProductModal(false);
      resetProductForm();
      fetchData();
    } catch (error) {
      toast.error(error.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = { ...categoryForm };
      if (editingCategory) {
        await categoryService.updateCategory(editingCategory._id, data);
        toast.success('Category updated successfully');
      } else {
        await categoryService.createCategory(data);
        toast.success('Category created successfully');
      }
      setShowCategoryModal(false);
      resetCategoryForm();
      fetchData();
    } catch (error) {
      toast.error(error.message || 'Failed to save category');
    } finally {
      setSubmitting(false);
    }
  };

  const resetProductForm = () => {
    setProductForm({
      name: '', description: '', price: '', discountPrice: '', category: '', stock: '',
      isFeatured: false, isNewArrival: false, isBestSeller: false, images: [], imageFiles: []
    });
    setEditingProduct(null);
  };

  const resetCategoryForm = () => {
    setCategoryForm({ name: '', description: '', image: '' });
    setEditingCategory(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      discountPrice: (product.discountPrice || 0).toString(),
      category: product.category?._id || product.category,
      stock: product.stock.toString(),
      isFeatured: product.isFeatured || false,
      isNewArrival: product.isNewArrival || false,
      isBestSeller: product.isBestSeller || false,
      images: product.images || [],
    });
    setShowProductModal(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description || '',
      image: category.image || '',
    });
    setShowCategoryModal(true);
  };

  const handleDelete = async () => {
    try {
      if (deleteConfirm.type === 'product') {
        await productService.deleteProduct(deleteConfirm.id);
        toast.success('Product deleted');
      } else if (deleteConfirm.type === 'category') {
        await categoryService.deleteCategory(deleteConfirm.id);
        toast.success('Category deleted');
      }
      setDeleteConfirm({ open: false, type: '', id: '', name: '' });
      fetchData();
    } catch (error) {
      toast.error(error.message || 'Failed to delete');
    }
  };

  const openDeleteConfirm = (type, id, name) => {
    setDeleteConfirm({ open: true, type, id, name });
  };

  // Filter products based on search
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stats cards
  const statCards = [
    { label: 'Total Products', value: stats.products, icon: Box, color: 'accent', trend: '+12%' },
    { label: 'Categories', value: stats.categories, icon: Star, color: 'gold', trend: '+3' },
    { label: 'Inquiries', value: stats.inquiries, icon: MessageSquare, color: 'secondary', trend: '+5 new' },
    { label: 'Low Stock Alerts', value: stats.lowStock, icon: AlertTriangle, color: 'danger', trend: stats.lowStock > 0 ? 'Check now' : 'All good' },
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{stat.label}</p>
                <p className="font-serif text-3xl font-bold text-text mt-1">{stat.value}</p>
                <p className={`text-sm mt-2 ${stat.color === 'danger' ? 'text-red-500' : 'text-green-600'}`}>
                  {stat.trend}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-${stat.color === 'gold' ? 'gold' : stat.color === 'danger' ? 'red' : stat.color}/15 flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color === 'gold' ? 'gold' : stat.color === 'danger' ? 'red' : stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="font-serif text-xl font-semibold text-accent mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button onClick={() => { setActiveTab('products'); handleAddProduct(); }} className="p-4 rounded-xl bg-primary/50 border border-primary/50 hover:border-secondary hover:bg-primary text-left transition-all">
            <Plus className="w-6 h-6 text-accent mb-2" />
            <p className="font-medium text-text">Add Product</p>
            <p className="text-sm text-muted">Create new product listing</p>
          </button>
          <button onClick={() => { setActiveTab('categories'); handleAddCategory(); }} className="p-4 rounded-xl bg-primary/50 border border-primary/50 hover:border-secondary hover:bg-primary text-left transition-all">
            <Plus className="w-6 h-6 text-gold mb-2" />
            <p className="font-medium text-text">Add Category</p>
            <p className="text-sm text-muted">Create new category</p>
          </button>
          <button onClick={() => setActiveTab('inquiries')} className="p-4 rounded-xl bg-primary/50 border border-primary/50 hover:border-secondary hover:bg-primary text-left transition-all">
            <MessageSquare className="w-6 h-6 text-secondary mb-2" />
            <p className="font-medium text-text">View Inquiries</p>
            <p className="text-sm text-muted">Check customer messages</p>
          </button>
          <button onClick={() => setActiveTab('products')} className="p-4 rounded-xl bg-primary/50 border border-primary/50 hover:border-secondary hover:bg-primary text-left transition-all">
            <Truck className="w-6 h-6 text-accent mb-2" />
            <p className="font-medium text-text">Manage Stock</p>
            <p className="text-sm text-muted">Update inventory levels</p>
          </button>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="font-serif text-2xl font-semibold text-accent">Products Management</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="input pl-10 w-64"
            />
          </div>
          <button onClick={handleAddProduct} className="btn-primary group">
            <Plus className="w-5 h-5 mr-2" />
            Add Product
          </button>
        </div>
      </div>

      {loading ? (
        <AdminTableSkeleton />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-muted bg-primary/30">
                  <th className="p-4">Product</th>
                  <th className="p-4 hidden md:table-cell">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-muted">No products found</td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product._id} className="border-t border-primary/30 hover:bg-primary/30">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <img src={product.images?.[0] || '/images/product-placeholder.jpg'} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium text-text">{product.name}</p>
                            <p className="text-sm text-muted truncate max-w-xs">{product.description?.substring(0, 50)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell">
                        <span className="badge bg-primary text-accent border border-secondary/30">
                          {product.category?.name || product.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="font-semibold text-accent">₹{product.discountPrice > 0 ? product.discountPrice : product.price}</p>
                          {product.discountPrice > 0 && <p className="text-sm text-muted line-through">₹{product.price}</p>}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={product.stock === 0 ? 'text-red-500' : product.stock <= 10 ? 'text-orange-500' : 'text-green-600'}>
                          {product.stock === 0 ? 'Out of Stock' : product.stock <= 10 ? `Low: ${product.stock}` : product.stock}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {product.isFeatured && <span className="badge-pink">Featured</span>}
                          {product.isBestSeller && <span className="badge-gold">Best Seller</span>}
                          {product.isNewArrival && <span className="badge-new">New</span>}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <button onClick={() => handleEditProduct(product)} className="p-2 text-muted hover:text-accent hover:bg-primary rounded-lg transition-colors" aria-label="Edit product"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => openDeleteConfirm('product', product._id, product.name)} className="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Delete product"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const renderCategories = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="font-serif text-2xl font-semibold text-accent">Categories Management</h2>
        <button onClick={handleAddCategory} className="btn-primary group">
          <Plus className="w-5 h-5 mr-2" />
          Add Category
        </button>
      </div>

      {loading ? (
        <AdminTableSkeleton />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-muted bg-primary/30">
                  <th className="p-4">Category</th>
                  <th className="p-4">Products</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-muted">No categories found</td>
                  </tr>
                ) : (
                  categories.map((category) => (
                    <tr key={category._id} className="border-t border-primary/30 hover:bg-primary/30">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <img src={category.image || '/images/category-placeholder.jpg'} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <p className="font-medium text-text">{category.name}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-text">{category.itemCount || 0}</span>
                      </td>
                      <td className="p-4 text-muted max-w-xs truncate">{category.description || 'No description'}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <button onClick={() => handleEditCategory(category)} className="p-2 text-muted hover:text-accent hover:bg-primary rounded-lg" aria-label="Edit category"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => openDeleteConfirm('category', category._id, category.name)} className="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-lg" aria-label="Delete category"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const renderInquiries = () => (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-semibold text-accent">Customer Inquiries</h2>

      {loading ? (
        <AdminTableSkeleton />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-muted bg-primary/30">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted">No inquiries yet</td>
                  </tr>
                ) : (
                  inquiries.map((inquiry) => (
                    <tr key={inquiry._id} className="border-t border-primary/30 hover:bg-primary/30">
                      <td className="p-4 font-medium text-text">{inquiry.name}</td>
                      <td className="p-4 text-muted">{inquiry.email}</td>
                      <td className="p-4">
                        <span className="badge bg-primary text-accent border border-secondary/30 capitalize">{inquiry.subject}</span>
                      </td>
                      <td className="p-4 text-muted max-w-xs truncate">{inquiry.message}</td>
                      <td className="p-4">
                        <span className={`badge ${inquiry.status === 'new' ? 'bg-blue-100 text-blue-800' : inquiry.status === 'read' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                          {inquiry.status}
                        </span>
                      </td>
                      <td className="p-4 text-muted text-sm">{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <button onClick={() => contactService.updateStatus(inquiry._id, inquiry.status === 'new' ? 'read' : 'replied')} className="p-2 text-muted hover:text-accent hover:bg-primary rounded-lg" aria-label="Update status">
                          {inquiry.status === 'new' ? 'Mark Read' : 'Mark Replied'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const handleAddProduct = () => {
    resetProductForm();
    setShowProductModal(true);
  };

  const handleAddCategory = () => {
    resetCategoryForm();
    setShowCategoryModal(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="fixed top-25 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-primary/30">
        <div className="container-padding">
          <div className="flex items-center justify-between h-16">
            {/* Centered Tabs Navigation */}
            <nav className="flex flex-1 justify-center space-x-1" role="tablist" aria-label="Admin navigation">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-accent text-white'
                      : 'text-text hover:bg-primary hover:text-accent'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* User Info & Logout */}
            <div className="flex items-center space-x-4">
              <span className="hidden sm:block text-sm text-muted">Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors" aria-label="Logout">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-padding pt-24 pb-12">
        {loading && activeTab !== 'overview' ? (
          <div className="space-y-6">
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <AdminTableSkeleton />
          </div>
        ) : (
          <>
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'products' && renderProducts()}
            {activeTab === 'categories' && renderCategories()}
            {activeTab === 'inquiries' && renderInquiries()}
          </>
        )}
      </main>

      {/* Product Modal */}
      <Modal
        isOpen={showProductModal}
        onClose={() => { setShowProductModal(false); resetProductForm(); }}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        size="xl"
      >
        <form onSubmit={handleProductSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="p-name" className="label">Product Name *</label>
              <input id="p-name" type="text" value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})} className="input" required />
            </div>
            <div>
              <label htmlFor="p-category" className="label">Category *</label>
              <select id="p-category" value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})} className="input" required>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="p-price" className="label">Price (₹) *</label>
              <input id="p-price" type="number" step="0.01" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} className="input" required />
            </div>
            <div>
              <label htmlFor="p-discount" className="label">Discount Price (₹)</label>
              <input id="p-discount" type="number" step="0.01" value={productForm.discountPrice} onChange={(e) => setProductForm({...productForm, discountPrice: e.target.value})} className="input" />
            </div>
            <div>
              <label htmlFor="p-stock" className="label">Stock Quantity *</label>
              <input id="p-stock" type="number" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})} className="input" required />
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={productForm.isFeatured} onChange={(e) => setProductForm({...productForm, isFeatured: e.target.checked})} className="w-4 h-4 rounded border-primary/50 text-accent" />
              <span className="text-sm">Featured</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={productForm.isBestSeller} onChange={(e) => setProductForm({...productForm, isBestSeller: e.target.checked})} className="w-4 h-4 rounded border-primary/50 text-accent" />
              <span className="text-sm">Best Seller</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={productForm.isNewArrival} onChange={(e) => setProductForm({...productForm, isNewArrival: e.target.checked})} className="w-4 h-4 rounded border-primary/50 text-accent" />
              <span className="text-sm">New Arrival</span>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-primary/30">
            <button type="button" onClick={() => { setShowProductModal(false); resetProductForm(); }} className="btn-outline">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Product'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Category Modal */}
      <Modal
        isOpen={showCategoryModal}
        onClose={() => { setShowCategoryModal(false); resetCategoryForm(); }}
        title={editingCategory ? 'Edit Category' : 'Add New Category'}
        size="md"
      >
        <form onSubmit={handleCategorySubmit} className="space-y-6">
          <div>
            <label htmlFor="c-name" className="label">Category Name *</label>
            <input id="c-name" type="text" value={categoryForm.name} onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})} className="input" required />
          </div>
          <div>
            <label htmlFor="c-desc" className="label">Description</label>
            <textarea id="c-desc" value={categoryForm.description} onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})} rows={3} className="input resize-y" />
          </div>
          <div>
            <label htmlFor="c-image" className="label">Image URL</label>
            <input id="c-image" type="url" value={categoryForm.image} onChange={(e) => setCategoryForm({...categoryForm, image: e.target.value})} className="input" placeholder="https://..." />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-primary/30">
            <button type="button" onClick={() => { setShowCategoryModal(false); resetCategoryForm(); }} className="btn-outline">Cancel</button>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Category'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, type: '', id: '', name: '' })}
        onConfirm={handleDelete}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${deleteConfirm.name}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}
