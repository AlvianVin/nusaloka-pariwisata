const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || 'Permintaan gagal diproses.');
    error.status = res.status;
    error.detail = data.detail;
    throw error;
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getStats: () => request('/stats'),
  getDestinations: (params = {}) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') search.set(k, v);
    });
    const qs = search.toString();
    return request(`/destinations${qs ? `?${qs}` : ''}`);
  },
  getDestination: (slug) => request(`/destinations/${slug}`),
  createReview: (slug, payload) =>
    request(`/destinations/${slug}/reviews`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getPackages: (params = {}) => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') search.set(k, v);
    });
    const qs = search.toString();
    return request(`/packages${qs ? `?${qs}` : ''}`);
  },
  getPackage: (slug) => request(`/packages/${slug}`),
  createBooking: (payload) =>
    request('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  lookupBookings: (params = {}) => {
    const search = new URLSearchParams(params);
    return request(`/bookings?${search.toString()}`);
  },
  cancelBooking: (code) =>
    request(`/bookings/${encodeURIComponent(code)}/cancel`, {
      method: 'PATCH',
    }),
  getArticles: (category) =>
    request(`/articles${category && category !== 'Semua' ? `?category=${encodeURIComponent(category)}` : ''}`),
  getArticle: (slug) => request(`/articles/${slug}`),
  sendInquiry: (payload) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  subscribeNewsletter: (email) =>
    request('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function formatDateID(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
