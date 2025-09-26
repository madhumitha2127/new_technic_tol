import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../hooks/useNotification';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loading from '../../components/ui/Loading';
import NotificationContainer from '../../components/ui/Notification';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { state, login } = useAuth();
  const { notifications, showNotification, hideNotification } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      showNotification('Please enter both email and password', 'error');
      return;
    }

    try {
      const user = await login(email, password);
      showNotification(`Welcome back! Logged in as ${user.role}`, 'success');
      
      // Navigate based on user role
      if (user.role === 'hospital') {
        navigate('/hospital');
      } else {
        navigate('/ambulance');
      }
    } catch (error) {
      showNotification('Login failed. Please try again.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <NotificationContainer notifications={notifications} onClose={hideNotification} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-8">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2 mb-6">
              <Heart className="w-8 h-8 text-teal-600" />
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                PunarJeevan
              </span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome Back
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Sign in to access your dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="text-sm text-teal-600 hover:text-teal-500 transition-colors"
                onClick={() => showNotification('Password reset functionality would be implemented here. For demo purposes, use the provided credentials.', 'info')}
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              loading={state.isLoading}
              className="w-full"
              size="lg"
            >
              Sign In
            </Button>

            <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">
                Demo Credentials:
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                <strong>Hospital:</strong> hospital@demo.com / password
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Ambulance:</strong> ambulance@demo.com / password
              </p>
            </div>

            <div className="text-center">
              <p className="text-slate-600 dark:text-slate-400">
                Don't have an account?{' '}
                <Link to="/auth/register" className="text-teal-600 hover:text-teal-500 font-medium">
                  Create Account
                </Link>
              </p>
            </div>
          </form>
        </div>

        <Link
          to="/"
          className="inline-flex items-center mt-6 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </motion.div>

      {state.isLoading && <Loading message="Authenticating user..." overlay />}
    </div>
  );
};

export default LoginPage;