import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LoginCredentials {
    username: string;
    password: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const BNC_AUTH_KEY = 'bnc-is-authenticated';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const item = window.localStorage.getItem(BNC_AUTH_KEY);
      return item ? JSON.parse(item) : false;
    } catch (error) {
      console.error(error);
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BNC_AUTH_KEY, JSON.stringify(isAuthenticated));
    } catch (error) {
      console.error(error);
    }
  }, [isAuthenticated]);

  const login = ({ username, password }: LoginCredentials): boolean => {
    // Hardcoded credentials as requested
    if (username.toLowerCase() === 'admin' && password === '123') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};