const TOKEN_KEY = 'placemate-session-token';
const configuredApiBase = (import.meta.env.VITE_API_BASE_URL || '/api').trim().replace(/\/+$/, '');
const apiBase = /\/api$/i.test(configuredApiBase) ? configuredApiBase : `${configuredApiBase}/api`;

export function getToken() { return window.sessionStorage.getItem(TOKEN_KEY); }
export function saveToken(token) {
  if (token) window.sessionStorage.setItem(TOKEN_KEY, token);
  else window.sessionStorage.removeItem(TOKEN_KEY);
}

export async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  if (options.body && !isFormData) headers.set('Content-Type', 'application/json');
  const route = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${apiBase}${route}`, {
    ...options,
    headers,
    body: options.body && typeof options.body !== 'string' && !isFormData ? JSON.stringify(options.body) : options.body,
  });
  if (response.status === 204) return null;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || 'The request could not be completed');
    error.status = response.status;
    error.details = payload.details;
    throw error;
  }
  return payload;
}
