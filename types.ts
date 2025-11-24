
import { LucideIcon } from 'lucide-react';

export interface ToolCard {
  id: string;
  title: string;
  description: string;
  iconName?: string; // Changed from component to string identifier for persistence
  url?: string;
  color?: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  subtitle?: string;
  tools: ToolCard[];
}

export interface NewsItem {
  id: number;
  title: string;
  hotness: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  location: string;
  high: number;
  low: number;
}

export type ThemeOption = 'light' | 'dark' | 'cyberpunk';
