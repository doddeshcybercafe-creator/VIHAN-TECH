
import { CreditPlan, UserRole } from './types';

export const CREDIT_PLANS: CreditPlan[] = [
  { id: 'p1', name: 'Starter', credits: 50, price: 199, isActive: true },
  { id: 'p2', name: 'Pro', credits: 150, price: 499, isActive: true },
  { id: 'p3', name: 'Premium', credits: 500, price: 999, isActive: true },
];

export const INITIAL_FREE_CREDITS = 25;

export const STYLE_PRESETS = [
  'Realistic',
  'Anime',
  'Oil Painting',
  'Cyberpunk',
  'Cinematic',
  'Digital Art',
  'Sketch',
  '3D Render',
  'Vaporwave',
  'Minimalist'
];

export const ASPECT_RATIOS = ['1:1', '3:4', '4:3', '9:16', '16:9'];
