import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Megaphone, Phone, FileText, BarChart2, Settings } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Members', path: '/members', icon: Users },
  { name: 'Campaigns', path: '/campaigns', icon: Megaphone },
  { name: 'Calling', path: '/calling', icon: Phone },
  { name: 'Scripts', path: '/scripts', icon: FileText },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 },
];

const Sidebar: React.FC = () => {
  return (
    <div className="w-[240px] flex-shrink-0 h-full flex flex-col border-r border-[var(--border-color)] bg-[var(--surface-color)] transition-colors duration-200">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[var(--accent-color)] flex items-center justify-center text-[var(--color-surface-light)] font-bold shadow-[0_0_15px_rgba(201,168,76,0.3)]">
            A
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">Antigravity</span>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                isActive
                  ? 'bg-[var(--accent-color)]/10 text-[var(--accent-color)] border-l-2 border-[var(--accent-color)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text-color)]'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Area */}
      <div className="p-4 border-t border-[var(--border-color)] space-y-1">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
              isActive
                ? 'bg-[var(--accent-color)]/10 text-[var(--accent-color)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text-color)]'
            }`
          }
        >
          <Settings className="w-5 h-5" />
          Settings
        </NavLink>
        <div className="flex items-center gap-3 px-3 py-3 mt-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-medium">
            ED
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none mb-1 text-[var(--text-color)]">Admin User</span>
            <span className="text-xs text-[var(--text-muted)] leading-none">admin@antigravity.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
