export interface User {
  id: number;
  login: string;
  email?: string;
  role: 'Admin' | 'Developer' | 'Viewer';
  createdAt?: string;
}

export interface LoginRequest {
  login: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface AuthContextType {
  user: User | null;
  login: (login: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isDeveloper: boolean;
  isViewer: boolean;
  loading: boolean;
}

export {};