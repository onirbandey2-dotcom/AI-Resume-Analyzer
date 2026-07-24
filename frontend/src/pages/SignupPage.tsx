import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSignup } from '@/hooks/useApi';
import { useAuthStore } from '@/context/store';
import { apiClient } from '@/services/api';
import { Button } from '@/components/Button';
import { TextInput } from '@/components/TextInput';
import { Card } from '@/components/Card';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, setIsAuthenticated } = useAuthStore();
  const signup = useSignup();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    full_name: '',
    password: '',
    confirmPassword: '',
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
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await signup.mutateAsync({
        email: formData.email,
        username: formData.username,
        password: formData.password,
        full_name: formData.full_name,
      });

      // Fetch current user after signup to populate the auth store
      const user = await apiClient.getCurrentUser();
      setUser(user);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (error: any) {
      setErrors({ submit: error.response?.data?.detail || 'Signup failed' });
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
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className="text-slate-600 dark:text-slate-400">Join AI Resume Pro today</p>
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
              label="Username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={errors.username}
              placeholder="johndoe"
            />

            <TextInput
              label="Full Name (optional)"
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="John Doe"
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

            <TextInput
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="••••••••"
            />

            {errors.submit && <p className="text-red-500 text-sm">{errors.submit}</p>}

            <Button type="submit" className="w-full" loading={signup.isPending}>
              Sign Up
            </Button>
          </form>

          <p className="text-center text-slate-600 dark:text-slate-400 mt-4">
            Already have an account?{' '}
            <a href="/login" className="text-primary-500 hover:text-primary-600 font-medium">
              Login
            </a>
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default SignupPage;
