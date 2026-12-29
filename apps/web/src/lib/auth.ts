// Simple client-side authentication using localStorage
// No database required!

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role: string;
}

const USERS_KEY = 'app_users';
const CURRENT_USER_KEY = 'app_current_user';

// Generate unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get all users from localStorage
function getUsers(): User[] {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users: User[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Auth functions
export const auth = {
  // Signup
  signup: async (data: { email: string; password: string; firstName: string; lastName: string }) => {
    const users = getUsers();
    
    // Check if user exists
    const existingUser = users.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    
    // Create new user
    const newUser: User = {
      id: generateId(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      password: data.password, // In production, hash this!
      role: 'customer',
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Save current user
    const { password, ...userWithoutPassword } = newUser;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ ...userWithoutPassword, token: generateId() }));
    
    // Return user without password
    return {
      success: true,
      data: {
        user: userWithoutPassword,
        accessToken: generateId(), // Simple token for demo
      },
    };
  },

  // Login
  login: async (data: { email: string; password: string }) => {
    const users = getUsers();
    
    // Find user
    const user = users.find(u => u.email === data.email && u.password === data.password);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    // Return user without password
    const { password, ...userWithoutPassword } = user;
    return {
      success: true,
      data: {
        user: userWithoutPassword,
        accessToken: generateId(),
      },
    };
  },

  // Logout
  logout: async () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  },

  // Get current user
  getCurrentUser: async (token: string) => {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  // Save current user
  saveCurrentUser: (user: User, token: string) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ ...user, token }));
  },

  // Check if user is logged in
  isLoggedIn: () => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem(CURRENT_USER_KEY);
  },
};

export default auth;
