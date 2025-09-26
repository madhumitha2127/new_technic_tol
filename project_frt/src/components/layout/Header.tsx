import React from 'react';
import { motion } from 'framer-motion';
import { Heart, LogIn, UserPlus, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-8 h-8 text-teal-600" />
            </motion.div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              PunarJeevan
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-slate-600 hover:text-teal-600 transition-colors">About</a>
            <a href="#features" className="text-slate-600 hover:text-teal-600 transition-colors">Features</a>
            <a href="#contact" className="text-slate-600 hover:text-teal-600 transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            <Link to="/auth/login">
              <Button variant="outline" size="sm">
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button>
            </Link>
            <Link to="/auth/register">
              <Button size="sm">
                <UserPlus className="w-4 h-4 mr-2" />
                Register
              </Button>
            </Link>
          </div>

          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Menu className="w-6 h-6 text-slate-600 dark:text-slate-400" />
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;