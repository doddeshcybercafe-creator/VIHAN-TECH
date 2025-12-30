
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Transaction, PromptHistory } from '../types';
import { INITIAL_FREE_CREDITS } from '../constants';

interface AuthContextType {
  user: User | null;
  history: PromptHistory[];
  login: (email: string) => void;
  logout: () => void;
  deductCredit: () => boolean;
  addCredits: (amount: number, method: 'RAZORPAY' | 'UPI') => void;
  addToHistory: (entry: Omit<PromptHistory, 'id' | 'timestamp'>) => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<PromptHistory[]>([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('vt_user');
    const savedHistory = localStorage.getItem('vt_history');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (user) localStorage.setItem('vt_user', JSON.stringify(user));
    else localStorage.removeItem('vt_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('vt_history', JSON.stringify(history));
  }, [history]);

  const login = (email: string) => {
    // Simple mock auth
    const isMockAdmin = email.includes('admin');
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      credits: INITIAL_FREE_CREDITS,
      role: isMockAdmin ? UserRole.ADMIN : UserRole.USER,
      createdAt: new Date().toISOString()
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const deductCredit = (): boolean => {
    if (!user || user.credits <= 0) return false;
    setUser(prev => prev ? { ...prev, credits: prev.credits - 1 } : null);
    return true;
  };

  const addCredits = (amount: number, method: 'RAZORPAY' | 'UPI') => {
    if (!user) return;
    setUser(prev => prev ? { ...prev, credits: prev.credits + amount } : null);
    
    // In a real app, this would hit a server endpoint
    console.log(`Credits added: ${amount} via ${method}`);
  };

  const addToHistory = (entry: Omit<PromptHistory, 'id' | 'timestamp'>) => {
    const newEntry: PromptHistory = {
      ...entry,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    setHistory(prev => [newEntry, ...prev].slice(0, 50)); // Keep last 50
  };

  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <AuthContext.Provider value={{ 
      user, 
      history, 
      login, 
      logout, 
      deductCredit, 
      addCredits, 
      addToHistory, 
      isAdmin 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
