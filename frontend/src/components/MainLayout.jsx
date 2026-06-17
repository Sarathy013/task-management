import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  User,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Moon,
  Sun,
  ChevronRight,
  Play,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR_OPTIONS = [
  { name: 'Indigo', value: 'indigo', class: 'bg-indigo-500' },
  { name: 'Violet', value: 'violet', class: 'bg-violet-500' },
  { name: 'Emerald', value: 'emerald', class: 'bg-emerald-500' },
  { name: 'Sky', value: 'sky', class: 'bg-sky-500' },
  { name: 'Rose', value: 'rose', class: 'bg-rose-500' },
  { name: 'Amber', value: 'amber', class: 'bg-amber-500' },
];

const MainLayout = () => {
  const { user, logout } = useAuth();
  const { updateFilter, filters } = useTasks();
  const { theme, toggleTheme, color, setColor } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      action: () => {
        navigate('/dashboard');
        setIsMobileOpen(false);
      },
    },
    {
      name: 'My Tasks',
      icon: CheckSquare,
      path: '/dashboard/tasks',
      action: () => {
        updateFilter('status', '');
        navigate('/dashboard/tasks');
        setIsMobileOpen(false);
      },
    },
    {
      name: 'Completed Tasks',
      icon: CheckSquare,
      path: '/dashboard/tasks?status=Completed',
      action: () => {
        updateFilter('status', 'Completed');
        navigate('/dashboard/tasks');
        setIsMobileOpen(false);
      },
      color: 'text-emerald-400',
    },
    {
      name: 'Pending Tasks',
      icon: Clock,
      path: '/dashboard/tasks?status=Pending',
      action: () => {
        updateFilter('status', 'Pending');
        navigate('/dashboard/tasks');
        setIsMobileOpen(false);
      },
      color: 'text-amber-400',
    },
    {
      name: 'In Progress',
      icon: Play,
      path: '/dashboard/tasks?status=In%20Progress',
      action: () => {
        updateFilter('status', 'In Progress');
        navigate('/dashboard/tasks');
        setIsMobileOpen(false);
      },
      color: 'text-sky-400',
    },
    {
      name: 'Profile',
      icon: User,
      path: '/dashboard/profile',
      action: () => {
        navigate('/dashboard/profile');
        setIsMobileOpen(false);
      },
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard Overview';
    if (path === '/dashboard/tasks') {
      if (filters.status) return `${filters.status} Tasks`;
      return 'My Workspace Tasks';
    }
    if (path === '/dashboard/profile') return 'Profile Settings';
    return 'Taskly';
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card text-muted border-r border-border">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
            T
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">
            Task<span className="text-primary">ly</span>
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          className="hidden md:flex p-1.5 rounded-lg hover:bg-card-hover border border-border text-muted hover:text-foreground transition"
        >
          <ChevronRight className={`w-4 h-4 transform transition-transform ${isSidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isSidebarOpen && (
        <div className="mx-4 mb-6 p-4 rounded-xl bg-card-hover border border-border flex items-center space-x-3">
          <img
            src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
            alt={user?.name}
            className="w-10 h-10 rounded-full border border-primary/30 object-cover bg-card"
          />
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-foreground truncate">{user?.name}</h4>
            <span className="text-xs text-primary font-medium">{user?.role}</span>
          </div>
        </div>
      )}

      <nav className="flex-1 px-4 space-y-1.5">
        {menuItems.map((item, idx) => {
          const isActive =
            location.pathname === item.path.split('?')[0] &&
            (!item.path.includes('status') ||
              filters.status === new URLSearchParams(item.path.split('?')[1]).get('status'));

          return (
            <button
              key={idx}
              onClick={item.action}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group text-left ${
                isActive
                  ? 'bg-primary/20 text-foreground border border-primary/20 shadow-md shadow-primary/5'
                  : 'hover:bg-card-hover hover:text-foreground border border-transparent'
              }`}
            >
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? 'text-primary' : item.color || 'text-muted group-hover:text-foreground'
                }`}
              />
              {isSidebarOpen && (
                <span className="text-sm font-medium transition-opacity duration-300">{item.name}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 hover:text-rose-400 border border-transparent transition-all group text-left"
        >
          <LogOut className="w-5 h-5 text-muted group-hover:text-rose-400 transition-colors" />
          {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface flex overflow-hidden">
      <div className={`hidden md:block transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <SidebarContent />
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="relative flex flex-col w-64 max-w-xs h-full bg-card shadow-2xl"
            >
              <div className="absolute top-4 right-4 z-50">
                <button
                  onClick={toggleMobile}
                  className="p-1.5 rounded-lg hover:bg-card-hover text-muted hover:text-foreground transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 h-full overflow-y-auto">
                <SidebarContent />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen">
        <header className="glass-panel border-x-0 border-t-0 sticky top-0 z-40 bg-surface/85 backdrop-blur-md px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleMobile}
              className="md:hidden p-2 rounded-xl border border-border hover:bg-card-hover text-muted transition"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-foreground leading-none hidden sm:block">{getPageTitle()}</h1>
          </div>

          <div className="flex items-center space-x-4">
            {location.pathname === '/dashboard/tasks' && (
              <div className="relative max-w-xs w-48 sm:w-60 md:w-80">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className="w-full glass-input py-1.5 pl-10 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary bg-card-hover text-foreground border-border placeholder-muted rounded-xl"
                />
              </div>
            )}

            <div className="relative">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="p-2 rounded-xl border border-border hover:bg-card-hover text-muted hover:text-foreground transition"
                title="Change Color"
              >
                <Palette className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {showColorPicker && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowColorPicker(false)}></div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 glass-panel z-50 rounded-2xl p-4 shadow-2xl"
                    >
                      <span className="text-xs font-semibold text-foreground block mb-3">Theme Color</span>
                      <div className="flex space-x-2">
                        {COLOR_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => setColor(opt.value)}
                            className={`w-7 h-7 rounded-full ${opt.class} ${
                              color === opt.value ? 'ring-2 ring-offset-2 ring-offset-transparent ring-foreground scale-110' : ''
                            } transition-all`}
                            title={opt.name}
                          ></button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-border hover:bg-card-hover text-muted hover:text-foreground transition"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl border border-border hover:bg-card-hover text-muted hover:text-foreground transition"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-80 glass-panel z-50 rounded-2xl p-4 shadow-2xl"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-sm text-foreground">Notifications</span>
                        <button
                          type="button"
                          onClick={() => setShowNotifications(false)}
                          className="text-xs text-primary hover:text-primary-hover transition"
                        >
                          Mark all as read
                        </button>
                      </div>
                      <div className="space-y-2.5 max-h-60 overflow-y-auto">
                        <div className="p-2.5 rounded-xl bg-card-hover hover:bg-card-hover border border-border text-xs transition">
                          <p className="text-muted font-medium">Socket Connection Active</p>
                          <span className="text-subtle text-[10px]">Real-time board synchronization initialized.</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-card-hover hover:bg-card-hover border border-border text-xs transition">
                          <p className="text-muted font-medium">Welcome to Taskly!</p>
                          <span className="text-subtle text-[10px]">Manage work, log progress and customize settings.</span>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center space-x-2 border-l border-border pl-4 cursor-pointer" onClick={() => navigate('/dashboard/profile')}>
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
                alt={user?.name}
                className="w-8 h-8 rounded-full border border-primary/20 bg-card object-cover"
              />
              <span className="text-xs font-semibold text-foreground hidden md:block max-w-[80px] truncate">{user?.name}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
