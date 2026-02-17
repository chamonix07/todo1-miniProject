// Todo Types
export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// User Types
export interface User {
  id: number;
  name: string;
  email: string;
}

// Auth Types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

// Theme Types
export type ThemeMode = 'light' | 'dark';

export interface ThemeState {
  mode: ThemeMode;
}
