import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.style.backgroundColor = '#1a1a1a';
      document.body.style.color = '#f1f1f1';
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.style.backgroundColor = '#f4f7f6';
      document.body.style.color = '#333';
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <header style={{ 
      padding: '20px', 
      borderBottom: '3px solid #0056b3', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#2c2c2c' : '#ffffff'
    }}>
      <h2 style={{ margin: 0 }}>Volniton | Radar News</h2>
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={{ padding: '8px 16px', cursor: 'pointer', borderRadius: '5px' }}
      >
        {isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
      </button>
    </header>
  );
};

export default Header;