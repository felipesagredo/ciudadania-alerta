import { useState, useEffect } from 'react';
import { User } from '../types/user';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('citizen_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData: User) => {
    localStorage.setItem('citizen_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('citizen_user');
    setUser(null);
  };

  const updateUser = (userData: User) => {
    localStorage.setItem('citizen_user', JSON.stringify(userData));
    setUser(userData);
  };

  return { user, login, logout, updateUser, isAuthenticated: !!user };
}
