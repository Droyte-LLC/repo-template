import { useState } from 'react';

interface AuthUser {
  email: string;
  name?: string;
  token?: string;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const login = (email: string, password: string) => {
    // Dummy login
    setUser({ email });
  };
  return { user, login };
}
