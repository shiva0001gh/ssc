import React, { createContext, useState, useContext, ReactNode } from 'react';
import { mockData } from '../data/mockData';

type User = typeof mockData.currentUser | typeof mockData.coordinatorUser;

interface AuthContextType {
  user: User | null;
  role: 'student' | 'coordinator' | null;
  login: (role: 'student' | 'coordinator') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<'student' | 'coordinator' | null>(null);

  const login = (selectedRole: 'student' | 'coordinator') => {
    setRole(selectedRole);
    if (selectedRole === 'coordinator') {
      setUser(mockData.coordinatorUser);
    } else {
      setUser(mockData.currentUser);
    }
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
