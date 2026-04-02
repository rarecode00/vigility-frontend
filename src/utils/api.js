const BASE = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('vg_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  register: (body)      => request('/register', { method: 'POST', body: JSON.stringify(body) }),
  login:    (body)      => request('/login',    { method: 'POST', body: JSON.stringify(body) }),
  track:    (feature_name) => request('/track', { method: 'POST', body: JSON.stringify({ feature_name }) }),
  analytics: (params)   => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v && v !== 'All'))
    ).toString();
    return request(`/analytics${qs ? '?' + qs : ''}`);
  },
};
