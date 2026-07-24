import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { TextInput } from '@/components/TextInput';
import { useThemeStore } from '@/context/store';

export const SettingsPage: React.FC = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    username: '',
  });
  const [passwords, setPasswords] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [notificationSettings, setNotificationSettings] = useState({
    email_notifications: true,
    analysis_complete: true,
    weekly_report: false,
    marketing_emails: false,
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveProfile = () => {
    // API call to save profile
    console.log('Save profile:', profile);
  };

  const handleChangePassword = () => {
    // API call to change password
    console.log('Change password');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Settings</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your account settings and preferences
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
              <div className="space-y-4">
                <TextInput
                  label="Full Name"
                  name="full_name"
                  value={profile.full_name}
                  onChange={handleProfileChange}
                  placeholder="John Doe"
                />
                <TextInput
                  label="Email"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="you@example.com"
                />
                <TextInput
                  label="Username"
                  name="username"
                  value={profile.username}
                  onChange={handleProfileChange}
                  placeholder="johndoe"
                />
                <Button onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            </Card>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Appearance</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Toggle between light and dark theme
                  </p>
                </div>
                <button
                  onClick={toggleTheme}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    isDark ? 'bg-primary-500' : 'bg-slate-300'
                  }`}
                >
                  <motion.div
                    animate={{ x: isDark ? 28 : 2 }}
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                  />
                </button>
              </div>
            </Card>
          </motion.div>

          {/* Change Password */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Change Password</h2>
              <div className="space-y-4">
                <TextInput
                  label="Current Password"
                  name="current_password"
                  type="password"
                  value={passwords.current_password}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                />
                <TextInput
                  label="New Password"
                  name="new_password"
                  type="password"
                  value={passwords.new_password}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                />
                <TextInput
                  label="Confirm New Password"
                  name="confirm_password"
                  type="password"
                  value={passwords.confirm_password}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                />
                <Button onClick={handleChangePassword}>Update Password</Button>
              </div>
            </Card>
          </motion.div>

          {/* Notification Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { key: 'email_notifications', label: 'Email Notifications', desc: 'Receive email notifications' },
                  { key: 'analysis_complete', label: 'Analysis Complete', desc: 'When resume analysis is complete' },
                  { key: 'weekly_report', label: 'Weekly Report', desc: 'Weekly summary of your activity' },
                  { key: 'marketing_emails', label: 'Marketing Emails', desc: 'Product updates and offers' },
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{setting.label}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{setting.desc}</p>
                    </div>
                    <button
                      onClick={() =>
                        setNotificationSettings((prev) => ({
                          ...prev,
                          [setting.key]: !(prev as any)[setting.key],
                        }))
                      }
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        (notificationSettings as any)[setting.key] ? 'bg-primary-500' : 'bg-slate-300'
                      }`}
                    >
                      <motion.div
                        animate={{
                          x: (notificationSettings as any)[setting.key] ? 24 : 2,
                        }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
                      />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-2 border-red-200 dark:border-red-900">
              <h2 className="text-2xl font-bold mb-4 text-red-600">Danger Zone</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button variant="danger">Delete My Account</Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

