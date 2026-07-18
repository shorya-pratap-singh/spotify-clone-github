import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'dark' | 'light' | 'colorful';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themes = {
  dark: {
    background: '#121212',
    surface: '#181818',
    primary: '#1DB954',
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    hover: 'rgba(255, 255, 255, 0.1)',
    playerBg: 'rgba(24, 24, 24, 0.98)',
    sidebarBg: '#000000',
    cardBg: 'rgba(255, 255, 255, 0.05)',
  },
  light: {
    background: '#FFFFFF',
    surface: '#F8F8F8',
    primary: '#1DB954',
    text: '#000000',
    textSecondary: '#6C6C6C',
    hover: 'rgba(0, 0, 0, 0.05)',
    playerBg: 'rgba(248, 248, 248, 0.98)',
    sidebarBg: '#F0F0F0',
    cardBg: 'rgba(0, 0, 0, 0.05)',
  },
  colorful: {
    background: 'linear-gradient(45deg, #8B5CF6, #EC4899)',
    surface: 'rgba(255, 255, 255, 0.1)',
    primary: '#22D3EE',
    text: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    hover: 'rgba(255, 255, 255, 0.15)',
    playerBg: 'rgba(139, 92, 246, 0.95)',
    sidebarBg: 'rgba(0, 0, 0, 0.3)',
    cardBg: 'rgba(255, 255, 255, 0.1)',
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.background = themes[theme].background;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 