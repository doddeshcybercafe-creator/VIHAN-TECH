
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  credits: number;
  role: UserRole;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  credits: number;
  amount: number;
  paymentMethod: 'RAZORPAY' | 'UPI';
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'VERIFIED';
  createdAt: string;
}

export interface CreditPlan {
  id: string;
  name: string;
  credits: number;
  price: number;
  isActive: boolean;
}

export interface PromptHistory {
  id: string;
  prompt: string;
  style: string;
  aspectRatio: string;
  timestamp: string;
}

export interface GenerationSettings {
  prompt: string;
  style: string;
  aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
  quality: 'standard' | 'high';
}
