export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://recipe-house-api.onrender.com').replace(/\/$/, '');

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) {
    const message = typeof data === 'object' && data?.message ? data.message : 'Something went wrong. Please try again.';
    throw new Error(message);
  }
  return data;
}
