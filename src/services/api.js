import axios from 'axios';
import { API_BASE_URL } from '../config/env';
import {
  defaultCategories,
  defaultProducts,
  defaultCustomOrders,
  defaultInquiries,
  defaultGallery,
  defaultQuotations,
  defaultSettings,
} from '../data/seedData';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

const getStored = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    if (!val) return fallback;
    const parsed = JSON.parse(val);
    const raw = JSON.stringify(parsed);
    if (
      raw.includes('unsplash.com') ||
      raw.includes('Beds & Bedroom') ||
      raw.includes('banner_crafts') ||
      raw.includes('Dining & Kitchen') ||
      raw.includes('Doors & Windows')
    ) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return parsed;
  } catch {
    return fallback;
  }
};

const setStored = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('Storage save error', e);
  }
};

export const api = {
  // Authentication
  login: async (username, password) => {
    try {
      const res = await apiClient.post('/auth/login', { username, password });
      return res.data;
    } catch {
      if (username === 'admin' && (password === 'admin123' || password === 'admin')) {
        return {
          token: 'mock-jwt-token-12345',
          username: 'admin',
          fullName: 'Dhara Gajanayaka (Master Carpenter)',
          role: 'ROLE_ADMIN',
        };
      }
      throw new Error('Invalid username or password. Use demo: admin / admin123');
    }
  },

  // Categories
  getCategories: async () => {
    try {
      const res = await apiClient.get('/categories');
      return res.data;
    } catch {
      return getStored('woodcraft_categories', defaultCategories);
    }
  },

  // Products CRUD
  getProducts: async (params = {}) => {
    try {
      const res = await apiClient.get('/products', { params });
      return res.data;
    } catch {
      let products = getStored('woodcraft_products', defaultProducts);
      if (params.categoryId) {
        products = products.filter((p) => p.categoryId === Number(params.categoryId));
      }
      if (params.search) {
        products = products.filter((p) =>
          p.productName.toLowerCase().includes(params.search.toLowerCase())
        );
      }
      return products;
    }
  },

  createProduct: async (product) => {
    try {
      const res = await apiClient.post('/products', product);
      return res.data;
    } catch {
      const current = getStored('woodcraft_products', defaultProducts);
      const newP = {
        ...product,
        id: Date.now(),
        available: product.available !== false,
      };
      const updated = [newP, ...current];
      setStored('woodcraft_products', updated);
      return newP;
    }
  },

  updateProduct: async (id, updatedFields) => {
    try {
      const res = await apiClient.put(`/products/${id}`, updatedFields);
      return res.data;
    } catch {
      const current = getStored('woodcraft_products', defaultProducts);
      const updated = current.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
      setStored('woodcraft_products', updated);
      return updated.find((p) => p.id === id);
    }
  },

  deleteProduct: async (id) => {
    try {
      await apiClient.delete(`/products/${id}`);
    } catch {
      const current = getStored('woodcraft_products', defaultProducts);
      const updated = current.filter((p) => p.id !== id);
      setStored('woodcraft_products', updated);
    }
  },

  // Custom Orders
  getCustomOrders: async () => {
    return getStored('woodcraft_custom_orders', defaultCustomOrders);
  },

  createCustomOrder: async (orderData) => {
    const current = getStored('woodcraft_custom_orders', defaultCustomOrders);
    const newOrder = {
      id: Date.now(),
      orderNumber: orderData.orderNumber || 'WM-ORD-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Pending Review',
      createdAt: new Date().toLocaleString(),
      ...orderData,
    };
    const updated = [newOrder, ...current];
    setStored('woodcraft_custom_orders', updated);
    return newOrder;
  },

  updateCustomOrderStatus: async (id, newStatus) => {
    const current = getStored('woodcraft_custom_orders', defaultCustomOrders);
    const updated = current.map((o) => (o.id === id ? { ...o, status: newStatus } : o));
    setStored('woodcraft_custom_orders', updated);
    return updated.find((o) => o.id === id);
  },

  deleteCustomOrder: async (id) => {
    const current = getStored('woodcraft_custom_orders', defaultCustomOrders);
    const updated = current.filter((o) => o.id !== id);
    setStored('woodcraft_custom_orders', updated);
  },

  // Inquiries CRUD
  getInquiries: async () => {
    try {
      const res = await apiClient.get('/inquiries');
      return res.data;
    } catch {
      return getStored('woodcraft_inquiries', defaultInquiries);
    }
  },

  createInquiry: async (inquiry) => {
    try {
      const res = await apiClient.post('/inquiries', inquiry);
      return res.data;
    } catch {
      const current = getStored('woodcraft_inquiries', defaultInquiries);
      const newInq = {
        ...inquiry,
        id: Date.now(),
        status: 'NEW',
        createdAt: new Date().toLocaleString(),
      };
      const updated = [newInq, ...current];
      setStored('woodcraft_inquiries', updated);
      return newInq;
    }
  },

  updateInquiryStatus: async (id, status) => {
    try {
      const res = await apiClient.patch(`/inquiries/${id}/status`, { status });
      return res.data;
    } catch {
      const current = getStored('woodcraft_inquiries', defaultInquiries);
      const updated = current.map((i) => (i.id === id ? { ...i, status } : i));
      setStored('woodcraft_inquiries', updated);
      return updated.find((i) => i.id === id);
    }
  },

  deleteInquiry: async (id) => {
    try {
      await apiClient.delete(`/inquiries/${id}`);
    } catch {
      const current = getStored('woodcraft_inquiries', defaultInquiries);
      const updated = current.filter((i) => i.id !== id);
      setStored('woodcraft_inquiries', updated);
    }
  },

  // Gallery Showcase CRUD
  getGallery: async (category = '') => {
    try {
      const res = await apiClient.get('/gallery', { params: { category } });
      return res.data;
    } catch {
      let items = getStored('woodcraft_gallery', defaultGallery);
      if (category && category !== 'ALL') {
        items = items.filter((g) => g.category.toLowerCase() === category.toLowerCase());
      }
      return items;
    }
  },

  createGalleryItem: async (item) => {
    try {
      const res = await apiClient.post('/gallery', item);
      return res.data;
    } catch {
      const current = getStored('woodcraft_gallery', defaultGallery);
      const newItem = {
        ...item,
        id: Date.now(),
        completedDate: item.completedDate || new Date().toISOString().split('T')[0],
      };
      const updated = [newItem, ...current];
      setStored('woodcraft_gallery', updated);
      return newItem;
    }
  },

  deleteGalleryItem: async (id) => {
    try {
      await apiClient.delete(`/gallery/${id}`);
    } catch {
      const current = getStored('woodcraft_gallery', defaultGallery);
      const updated = current.filter((g) => g.id !== id);
      setStored('woodcraft_gallery', updated);
    }
  },

  // Quotations CRUD
  getQuotations: async () => {
    try {
      const res = await apiClient.get('/quotations');
      return res.data;
    } catch {
      return getStored('woodcraft_quotations', defaultQuotations);
    }
  },

  createQuotation: async (quotation) => {
    try {
      const res = await apiClient.post('/quotations', quotation);
      return res.data;
    } catch {
      const current = getStored('woodcraft_quotations', defaultQuotations);
      const newQ = {
        ...quotation,
        id: Date.now(),
        quotationNumber: 'WCP-QT-' + Math.floor(1000 + Math.random() * 9000),
        status: quotation.status || 'DRAFT',
      };
      const updated = [newQ, ...current];
      setStored('woodcraft_quotations', updated);
      return newQ;
    }
  },

  updateQuotationStatus: async (id, status) => {
    try {
      const res = await apiClient.patch(`/quotations/${id}/status`, { status });
      return res.data;
    } catch {
      const current = getStored('woodcraft_quotations', defaultQuotations);
      const updated = current.map((q) => (q.id === id ? { ...q, status } : q));
      setStored('woodcraft_quotations', updated);
      return updated.find((q) => q.id === id);
    }
  },

  deleteQuotation: async (id) => {
    try {
      await apiClient.delete(`/quotations/${id}`);
    } catch {
      const current = getStored('woodcraft_quotations', defaultQuotations);
      const updated = current.filter((q) => q.id !== id);
      setStored('woodcraft_quotations', updated);
    }
  },

  // Settings
  getSettings: async () => {
    return getStored('woodcraft_settings', defaultSettings);
  },

  saveSettings: async (settings) => {
    setStored('woodcraft_settings', settings);
    return settings;
  },

  // Reset Demo Data
  resetDemoData: () => {
    setStored('woodcraft_custom_orders', defaultCustomOrders);
    setStored('woodcraft_products', defaultProducts);
    setStored('woodcraft_inquiries', defaultInquiries);
    setStored('woodcraft_gallery', defaultGallery);
    setStored('woodcraft_quotations', defaultQuotations);
    setStored('woodcraft_settings', defaultSettings);
  },

  // Dashboard Stats
  getStats: async () => {
    const orders = getStored('woodcraft_custom_orders', defaultCustomOrders);
    const inquiries = getStored('woodcraft_inquiries', defaultInquiries);
    const products = getStored('woodcraft_products', defaultProducts);
    const quotations = getStored('woodcraft_quotations', defaultQuotations);

    const totalOrderVolume = orders.reduce((sum, o) => sum + (Number(o.estimatedPrice) || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === 'Pending Review').length;
    const completedOrders = orders.filter((o) => o.status === 'Completed').length;
    const newInquiries = inquiries.filter((i) => i.status === 'NEW').length;

    return {
      totalOrders: orders.length,
      pendingOrders,
      completedOrders,
      totalInquiries: inquiries.length,
      newInquiries,
      totalProducts: products.length,
      totalQuotations: quotations.length,
      totalRevenue: totalOrderVolume,
    };
  },
};
