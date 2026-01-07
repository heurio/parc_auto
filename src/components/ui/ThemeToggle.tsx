import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
    >
      <span className="flex items-center">
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
        <span className="ml-3">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
      </span>
      
      <div className={`
        w-10 h-5 flex items-center rounded-full p-1
        ${theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}
      `}>
        <div className={`
          bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300
          ${theme === 'dark' ? 'translate-x-4' : 'translate-x-0'}
        `} />
      </div>
    </button>
  );
};

export default ThemeToggle;