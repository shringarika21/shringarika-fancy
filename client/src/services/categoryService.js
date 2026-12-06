import api from './api';

export const categoryService = {
  // Get all categories
  getCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  // Create category (admin)
  createCategory: async (categoryData) => {
    const formData = new FormData();
    Object.keys(categoryData).forEach((key) => {
      if (key === 'image' && categoryData[key] instanceof File) {
        formData.append('image', categoryData[key]);
      } else {
        formData.append(key, categoryData[key]);
      }
    });
    const response = await api.post('/categories', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Update category (admin)
  updateCategory: async (id, categoryData) => {
    const formData = new FormData();
    Object.keys(categoryData).forEach((key) => {
      if (key === 'image' && categoryData[key] instanceof File) {
        formData.append('image', categoryData[key]);
      } else {
        formData.append(key, categoryData[key]);
      }
    });
    const response = await api.put(`/categories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Delete category (admin)
  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  },
};
