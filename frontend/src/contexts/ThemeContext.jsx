import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Cek localStorage terlebih dahulu
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      // Jika tidak ada di localStorage, cek preferensi sistem
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    // Default ke light mode
    return 'light';
  });

  // Update DOM ketika theme berubah
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const html = document.documentElement;
      const body = document.body;
      
      // Hapus class dark
      html.classList.remove('dark');
      body.classList.remove('dark');
      
      // Tambahkan class dark jika theme adalah dark
      if (theme === 'dark') {
        html.classList.add('dark');
        body.classList.add('dark');
        // Force update background color
        body.style.backgroundColor = '';
        html.style.backgroundColor = '';
      } else {
        // Light mode
        body.style.backgroundColor = '';
        html.style.backgroundColor = '';
      }
      
      // Simpan ke localStorage
      localStorage.setItem('theme', theme);
      
      // Force reflow untuk memastikan CSS ter-update
      void html.offsetHeight;
      
      // Debug log
      console.log('✅ Theme updated:', theme);
      console.log('✅ HTML has dark class:', html.classList.contains('dark'));
      console.log('✅ All HTML classes:', html.classList.toString());
      console.log('✅ Body background:', window.getComputedStyle(body).backgroundColor);
    }
  }, [theme]);

  // Toggle function dengan useCallback untuk stabilitas
  const toggleTheme = useCallback(() => {
    console.log('🔄 Toggle called, current theme:', theme);
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      console.log('🔄 Changing theme from', prevTheme, 'to', newTheme);
      return newTheme;
    });
  }, [theme]);

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

