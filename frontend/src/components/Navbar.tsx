import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore, useThemeStore } from '@/context/store';
import { apiClient } from '@/services/api';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    apiClient.logout();
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: -180 }}
              animate={{ rotate: 0 }}
              className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center"
            >
              <span className="text-white font-bold">AI</span>
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Resume Pro
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-slate-600 dark:text-slate-400 hover:text-primary-500">
                  Dashboard
                </Link>
                <Link to="/resumes" className="text-slate-600 dark:text-slate-400 hover:text-primary-500">
                  My Resumes
                </Link>
                <Link to="/analyze" className="text-slate-600 dark:text-slate-400 hover:text-primary-500">
                  Analyze
                </Link>
              </>
            ) : (
              <>
                <Link to="/features" className="text-slate-600 dark:text-slate-400 hover:text-primary-500">
                  Features
                </Link>
                <Link to="/pricing" className="text-slate-600 dark:text-slate-400 hover:text-primary-500">
                  Pricing
                </Link>
              </>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-slate-600 dark:text-slate-400">{user?.username}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex gap-4">
                <Link
                  to="/login"
                  className="px-4 py-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950 rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4 space-y-2"
          >
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                  Dashboard
                </Link>
                <Link to="/resumes" className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                  My Resumes
                </Link>
                <Link to="/analyze" className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                  Analyze
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                  Login
                </Link>
                <Link to="/signup" className="block px-4 py-2 bg-primary-500 text-white rounded">
                  Sign Up
                </Link>
              </>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
