import { useState, useEffect } from 'react';

export default function ToggleDarkModeButton() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="bg-accent p-2 rounded text-white"
    >
      Toggle Dark Mode
    </button>
  );
}