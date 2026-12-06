import api from './api';

export const contactService = {
  // Submit contact form
  submitContact: async (contactData) => {
    const response = await api.post('/contact', contactData);
    return response.data;
  },

  // Get contact messages (admin)
  getMessages: async () => {
    const response = await api.get('/contact');
    return response.data;
  },

  // Update message status (admin)
  updateStatus: async (id, status) => {
    const response = await api.put(`/contact/${id}`, { status });
    return response.data;
  },
};
