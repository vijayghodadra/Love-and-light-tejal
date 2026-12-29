// Shared in-memory user store for Next.js API routes
// This is shared between signup and login routes

import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  isEmailVerified: boolean;
  createdAt: string;
}

export const users = new Map<string, User>();

export async function createUser(data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}): Promise<User> {
  const hashedPassword = await bcrypt.hash(data.password, 12);
  
  const user: User = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2),
    email: data.email,
    password: hashedPassword,
    firstName: data.firstName,
    lastName: data.lastName,
    role: 'customer',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
  };
  
  users.set(user.id, user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  return Array.from(users.values()).find((u) => u.email === email);
}

export function validatePassword(user: User, password: string): Promise<boolean> {
  return bcrypt.compare(password, user.password);
}
