import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="header-area" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
      <div>Какая-то Соцсеть</div>
      
      <button 
        onClick={toggleTheme}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-main)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          padding: '8px'
        }}
        title="Переключить тему"
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
}