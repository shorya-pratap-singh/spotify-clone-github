import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext.tsx';
import { FaSun, FaMoon, FaPalette } from 'react-icons/fa';

const ThemeButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.3);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    transform: scale(1.1);
    background: rgba(0, 0, 0, 0.5);
  }
`;

const ThemeMenu = styled.div`
  position: fixed;
  top: 70px;
  right: 20px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1000;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const ThemeOption = styled.button`
  background: none;
  border: none;
  color: white;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleThemeChange = (newTheme: 'dark' | 'light' | 'colorful') => {
    setTheme(newTheme);
    setIsOpen(false);
  };

  return (
    <>
      <ThemeButton onClick={toggleMenu}>
        {theme === 'light' ? <FaSun /> : theme === 'dark' ? <FaMoon /> : <FaPalette />}
      </ThemeButton>
      
      {isOpen && (
        <ThemeMenu>
          <ThemeOption onClick={() => handleThemeChange('dark')}>
            <FaMoon /> Dark
          </ThemeOption>
          <ThemeOption onClick={() => handleThemeChange('light')}>
            <FaSun /> Light
          </ThemeOption>
          <ThemeOption onClick={() => handleThemeChange('colorful')}>
            <FaPalette /> Colorful
          </ThemeOption>
        </ThemeMenu>
      )}
    </>
  );
} 