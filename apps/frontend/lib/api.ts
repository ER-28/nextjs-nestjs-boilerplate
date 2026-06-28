let cachedApiUrl: string | null = null;

async function getApiUrl(): Promise<string> {
  if (cachedApiUrl) return cachedApiUrl;
  const res = await fetch('/api/config');
  const data = await res.json();
  cachedApiUrl = data.apiUrl as string;
  return cachedApiUrl;
}

interface RequestConfig extends RequestInit {
  skipAuth?: boolean;
}

async function request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
  const { skipAuth, ...fetchConfig } = config;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchConfig.headers as Record<string, string>),
  };

  if (!skipAuth) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const apiUrl = await getApiUrl();
  const url = endpoint.startsWith('http') ? endpoint : `${apiUrl}/v1${endpoint}`;
  const res = await fetch(url, { ...fetchConfig, headers });

  const body = await res.json();

  if (!res.ok) {
    const msg = Array.isArray(body.message) ? body.message.join(', ') : body.message;
    throw new Error(msg || `Request failed: ${res.status}`);
  }

  if (body && typeof body === 'object' && 'success' in body && 'data' in body) {
    return body.data as T;
  }

  return body as T;
}

export const api = {
  getApiUrl,
  get: <T>(endpoint: string, skipAuth?: boolean) =>
    request<T>(endpoint, { method: 'GET', skipAuth }),

  post: <T>(endpoint: string, body: unknown, skipAuth?: boolean) =>
    request<T>(endpoint, { method: 'POST', body: JSON.stringify(body), skipAuth }),

  patch: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(body) }),

  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
};
