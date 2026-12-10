import React from 'react';
import { Sun, Moon, Palette } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './Header.css'; 

const THEME_NAMES = { dark: 'Темная', light: 'Светлая', blue: 'Синяя' };

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  const getIcon = () => {<Moon size={20} />
    if (theme === 'light') return <Sun size={20} />;
    if (theme === 'blue') return <Palette size={20} />;
    return <Sun size={20} />;
  };

  return (
    <div className="header-area">
      <div>Какая-то Соцсеть</div>
      <button onClick={toggleTheme} className="theme-toggle" >
        {getIcon()}
      </button>
    </div>
  );
}