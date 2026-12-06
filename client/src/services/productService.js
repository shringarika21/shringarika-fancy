import api from './api';

export const productService = {
  // Get all products with filters
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/products?${queryString}`);
    return response.data;
  },

  // Get single product by ID
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Create product (admin)
  createProduct: async (productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach((key) => {
      if (key === 'images' && Array.isArray(productData[key])) {
        productData[key].forEach((image) => formData.append('images', image));
      } else if (key !== 'images') {
        formData.append(key, productData[key]);
      }
    });
    const response = await api.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Update product (admin)
  updateProduct: async (id, productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach((key) => {
      if (key === 'images' && Array.isArray(productData[key])) {
        productData[key].forEach((image) => formData.append('images', image));
      } else if (key !== 'images') {
        formData.append(key, productData[key]);
      }
    });
    const response = await api.put(`/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Delete product (admin)
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
