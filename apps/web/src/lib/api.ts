// Use relative URLs to leverage Next.js proxy (no CORS issues)
const API_URL = '';

interface FetchOptions extends RequestInit {
  token?: string;
}

class ApiError extends Error {
  status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };
  
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...fetchOptions,
      headers,
      credentials: 'include',
    });
  } catch (networkError: any) {
    // Network error - server not running or unreachable
    console.error('Network error:', networkError);
    throw new ApiError(
      'Unable to connect to server. Please ensure the API server is running on port 4000.',
      0
    );
  }
  
  let data;
  try {
    data = await response.json();
  } catch {
    // Invalid JSON response
    throw new ApiError(
      'Invalid response from server. Please try again.',
      response.status
    );
  }
  
  if (!response.ok) {
    throw new ApiError(data.error || 'Something went wrong', response.status);
  }
  
  return data;
}

// Auth API
export const authApi = {
  signup: (data: { email: string; password: string; firstName?: string; lastName?: string }) =>
    fetchApi<{ success: boolean; data: { user: any; accessToken: string } }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  login: (data: { email: string; password: string }) =>
    fetchApi<{ success: boolean; data: { user: any; accessToken: string } }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  logout: (token: string) =>
    fetchApi<{ success: boolean }>('/api/auth/logout', {
      method: 'POST',
      token,
    }),
  
  verifyEmail: (token: string) =>
    fetchApi<{ success: boolean }>('/api/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),
  
  forgotPassword: (email: string) =>
    fetchApi<{ success: boolean }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  
  resetPassword: (token: string, password: string) =>
    fetchApi<{ success: boolean }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    }),
  
  refreshToken: (token: string) =>
    fetchApi<{ success: boolean; data: { accessToken: string } }>('/api/auth/refresh-token', {
      method: 'POST',
      body: JSON.stringify({ refreshToken: token }),
    }),
  
  me: (token: string) =>
    fetchApi<{ success: boolean; data: any }>('/api/auth/me', { token }),
};

// Programs API
export const programsApi = {
  getAll: () => fetchApi<{ success: boolean; data: any[] }>('/api/programs'),
  
  getBySlug: (slug: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/programs/${slug}`),
};

// Cohorts API
export const cohortsApi = {
  getAll: (programId?: string) => {
    const query = programId ? `?programId=${programId}` : '';
    return fetchApi<{ success: boolean; data: any[] }>(`/api/cohorts${query}`);
  },
  
  getById: (id: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/cohorts/${id}`),
  
  getUpcoming: (programId: string) =>
    fetchApi<{ success: boolean; data: any[] }>(`/api/cohorts/program/${programId}/upcoming`),
};

// Checkout API
export const checkoutApi = {
  createSession: (token: string, data: { programId: string; tierId: string; cohortId: string }) =>
    fetchApi<{ success: boolean; data: { sessionId: string; url: string } }>('/api/checkout/create-session', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),
  
  createProductSession: (token: string, productId: string) =>
    fetchApi<{ success: boolean; data: { sessionId: string; url: string } }>('/api/checkout/product-session', {
      method: 'POST',
      token,
      body: JSON.stringify({ productId }),
    }),
  
  getOrders: (token: string) =>
    fetchApi<{ success: boolean; data: any[] }>('/api/checkout/orders', { token }),
  
  getOrder: (token: string, orderId: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/checkout/order/${orderId}`, { token }),
};

// Sessions API
export const sessionsApi = {
  getMySessions: (token: string) =>
    fetchApi<{ success: boolean; data: any[] }>('/api/sessions/my-sessions', { token }),
  
  getById: (token: string, id: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/sessions/${id}`, { token }),
};

// Community API
export const communityApi = {
  getPosts: (token: string, cohortId?: string) => {
    const query = cohortId ? `?cohortId=${cohortId}` : '';
    return fetchApi<{ success: boolean; data: any[] }>(`/api/community/posts${query}`, { token });
  },
  
  getPost: (token: string, id: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/community/posts/${id}`, { token }),
  
  createPost: (token: string, data: { title: string; content: string; cohortId?: string }) =>
    fetchApi<{ success: boolean; data: any }>('/api/community/posts', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),
  
  createComment: (token: string, data: { postId: string; content: string; parentId?: string }) =>
    fetchApi<{ success: boolean; data: any }>('/api/community/comments', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),
  
  likePost: (token: string, postId: string) =>
    fetchApi<{ success: boolean }>(`/api/community/posts/${postId}/like`, {
      method: 'POST',
      token,
    }),
};

// Users API
export const usersApi = {
  getProfile: (token: string) =>
    fetchApi<{ success: boolean; data: any }>('/api/users/profile', { token }),
  
  updateProfile: (token: string, data: { firstName?: string; lastName?: string; bio?: string; avatar?: string }) =>
    fetchApi<{ success: boolean; data: any }>('/api/users/profile', {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),
  
  getEnrollments: (token: string) =>
    fetchApi<{ success: boolean; data: any[] }>('/api/users/enrollments', { token }),
  
  getNotifications: (token: string, unreadOnly?: boolean) => {
    const query = unreadOnly ? '?unreadOnly=true' : '';
    return fetchApi<{ success: boolean; data: any[] }>(`/api/users/notifications${query}`, { token });
  },
  
  markNotificationRead: (token: string, id: string) =>
    fetchApi<{ success: boolean }>(`/api/users/notifications/${id}/read`, {
      method: 'PUT',
      token,
    }),
  
  markAllNotificationsRead: (token: string) =>
    fetchApi<{ success: boolean }>('/api/users/notifications/read-all', {
      method: 'PUT',
      token,
    }),
};

// Products API
export const productsApi = {
  getAll: (type?: string) => {
    const query = type ? `?type=${type}` : '';
    return fetchApi<{ success: boolean; data: any[] }>(`/api/products${query}`);
  },
  
  getFeatured: () =>
    fetchApi<{ success: boolean; data: any[] }>('/api/products/featured'),
  
  getBySlug: (slug: string) =>
    fetchApi<{ success: boolean; data: any }>(`/api/products/${slug}`),
  
  getMyPurchases: (token: string) =>
    fetchApi<{ success: boolean; data: any[] }>('/api/products/my-purchases', { token }),
};

// VIP API
export const vipApi = {
  apply: (token: string, data: { goals: string; situation: string; budget?: string }) =>
    fetchApi<{ success: boolean; data: any }>('/api/vip/apply', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),
  
  getMyApplication: (token: string) =>
    fetchApi<{ success: boolean; data: any }>('/api/vip/my-application', { token }),
};

export default {
  auth: authApi,
  programs: programsApi,
  cohorts: cohortsApi,
  checkout: checkoutApi,
  sessions: sessionsApi,
  community: communityApi,
  users: usersApi,
  products: productsApi,
  vip: vipApi,
};
