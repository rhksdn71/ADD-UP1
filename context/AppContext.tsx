
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteData, ThemeConfig, Service, PortfolioItem, BlogPost } from '../types';
import { INITIAL_DATA } from '../constants';

interface AppContextType {
  data: SiteData;
  updateTheme: (updates: Partial<ThemeConfig>) => void;
  updateContent: <K extends keyof Omit<SiteData, 'theme'>>(key: K, newData: SiteData[K]) => void;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('adway_site_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    localStorage.setItem('adway_site_data', JSON.stringify(data));
    
    // Apply theme to DOM
    const root = document.documentElement;
    root.style.setProperty('--primary', data.theme.primaryColor);
    root.style.setProperty('--secondary', data.theme.secondaryColor);
    root.style.setProperty('--accent', data.theme.accentColor);
    root.style.setProperty('--title-color', data.theme.titleColor || data.theme.secondaryColor);
    root.style.setProperty('--body-text-color', data.theme.bodyTextColor || '#4b5563');
    root.style.setProperty('--base-font-size', `${data.theme.fontSizeBase || 16}px`);
    root.style.setProperty('--hero-font-size', `${data.theme.fontSizeHero || 72}px`);
    
    const fontMap = {
      sans: "'Inter', sans-serif",
      serif: "'Playfair Display', serif",
      mono: "'JetBrains Mono', monospace"
    };
    root.style.setProperty('--font-family', fontMap[data.theme.fontFamily]);
  }, [data]);

  const updateTheme = (updates: Partial<ThemeConfig>) => {
    setData(prev => ({
      ...prev,
      theme: { ...prev.theme, ...updates }
    }));
  };

  const updateContent = <K extends keyof Omit<SiteData, 'theme'>>(key: K, newData: SiteData[K]) => {
    setData(prev => ({
      ...prev,
      [key]: newData
    }));
  };

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <AppContext.Provider value={{ data, updateTheme, updateContent, isLoggedIn, login, logout }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
