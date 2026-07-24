import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLogin } from '@/hooks/useApi';
import { useAuthStore } from '@/context/store';
import { Button } from '@/components/Button';
import { TextInput } from '@/components/TextInput';
import { Card } from '@/components/Card';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useAuthStore();
  const login = useLogin();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await login.mutateAsync(formData);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (error: any) {
      setErrors({ submit: error.response?.data?.detail || 'Login failed' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-slate-600 dark:text-slate-400">Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <TextInput
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
            />

            <TextInput
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="••••••••"
            />

            {errors.submit && <p className="text-red-500 text-sm">{errors.submit}</p>}

            <Button type="submit" className="w-full" loading={login.isPending}>
              Login
            </Button>
          </form>

          <p className="text-center text-slate-600 dark:text-slate-400 mt-4">
            Don't have an account?{' '}
            <a href="/signup" className="text-primary-500 hover:text-primary-600 font-medium">
              Sign up
            </a>
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default LoginPage;
