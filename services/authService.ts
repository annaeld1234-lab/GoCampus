import { User, UserRole } from '../types';

const USERS_KEY = 'campus_connect_users_v1';

export const register = (user: User): { success: boolean; message: string } => {
  const usersStr = localStorage.getItem(USERS_KEY);
  const users: User[] = usersStr ? JSON.parse(usersStr) : [];

  if (users.find(u => u.username === user.username)) {
    return { success: false, message: 'Username already exists' };
  }

  // Save user (simulating backend)
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { success: true, message: 'Registration successful! Please login.' };
};

export const login = (username: string, password: string, role: UserRole): { success: boolean; user?: User; message: string } => {
  const usersStr = localStorage.getItem(USERS_KEY);
  const users: User[] = usersStr ? JSON.parse(usersStr) : [];

  const user = users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Invalid username or password' };
  }

  if (user.role !== role) {
    return { success: false, message: `This account is not registered as a ${role.toLowerCase()}.` };
  }

  // Return user without password
  const { password: _, ...safeUser } = user;
  return { success: true, user: safeUser as User, message: 'Login successful' };
};
