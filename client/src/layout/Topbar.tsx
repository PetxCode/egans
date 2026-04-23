import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Topbar: React.FC = () => {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  // Basic title mapping
  const titles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/members': 'Members Directory',
    '/campaigns': 'Campaigns',
    '/calling': 'Live Operations',
    '/scripts': 'Script Library',
    '/analytics': 'Analytics & Reports',
    '/settings': 'Platform Settings',
  };

  const currentTitle = titles[pathname] || 'Dashboard';

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-[var(--border-color)] bg-[var(--surface-color)]/80 backdrop-blur-md sticky top-0 z-10">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-color)]">{currentTitle}</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="relative w-14 h-8 flex items-center bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-full p-1 transition-colors"
          aria-label="Toggle theme"
        >
          <div
            className={`absolute w-6 h-6 rounded-full shadow-md bg-white flex items-center justify-center transition-transform duration-300 ease-out ${
              theme === 'dark' ? 'translate-x-6 bg-[var(--brand-deep)]' : 'translate-x-0'
            }`}
          >
            {theme === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-white" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-yellow-500" />
            )}
          </div>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-error)] border border-[var(--surface-color)]" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
