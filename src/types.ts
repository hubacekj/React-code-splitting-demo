export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string | null;
}

export interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}
