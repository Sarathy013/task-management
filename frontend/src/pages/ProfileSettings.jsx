import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import { User, Lock, Trash2, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ProfileSettings = () => {
  const { user, updateProfile, updatePassword, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Profile forms hooks
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    reset: resetProfile,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      avatar: user?.avatar || '',
    },
  });

  // Password forms hooks
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    watch: watchPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors },
  } = useForm();

  const newPasswordVal = watchPassword('newPassword', '');

  useEffect(() => {
    resetProfile({
      name: user?.name || '',
      avatar: user?.avatar || '',
    });
  }, [user?.name, user?.avatar, resetProfile]);

  // Submit profile details
  const onProfileSubmit = async (data) => {
    setIsUpdatingProfile(true);
    await updateProfile(data.name, data.avatar);
    setIsUpdatingProfile(false);
  };

  // Submit new password details
  const onPasswordSubmit = async (data) => {
    setIsUpdatingPassword(true);
    const success = await updatePassword(
      data.currentPassword,
      data.newPassword,
      data.confirmNewPassword
    );
    setIsUpdatingPassword(false);
    if (success) {
      resetPassword({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      });
    }
  };

  // Handle Account Deletion
  const handleDeleteAccount = async () => {
    setIsDeletingAccount(true);
    const success = await deleteAccount();
    setIsDeletingAccount(false);
    if (success) {
      navigate('/');
    }
  };

  // Quick avatar options seeds
  const avatarPresets = [
    'adventurer',
    'bottts',
    'avataaars',
    'fun-emoji',
    'lorelei',
  ].map((style) => `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(user?.name || 'seed')}`);

  return (
    <div className="space-y-8 pb-12 max-w-3xl">
      {/* Overview */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Profile settings</h2>
        <p className="text-muted text-sm mt-1">Manage credentials, password options, and delete user account details.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Component 1: Profile Details Form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded-2xl border-border space-y-6"
        >
          <div className="flex items-center space-x-2 pb-3.5 border-b border-border">
            <User className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-sm text-foreground">General Information</h3>
          </div>

          <form onSubmit={handleSubmitProfile(onProfileSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* Profile Image Column */}
              <div className="flex flex-col items-center space-y-3 p-4 bg-card-hover border-border rounded-2xl">
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
                  alt={user?.name}
                  className="w-20 h-20 rounded-full border border-primary/20 object-cover bg-card"
                />
                <span className="text-[10px] text-subtle font-mono text-center truncate max-w-full">
                  {user?.email}
                </span>
              </div>

              {/* Input details columns */}
              <div className="md:col-span-2 space-y-4.5">
                {/* Full name input */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted">Workspace Display Name</label>
                  <input
                    type="text"
                    {...registerProfile('name', { required: 'Name is required' })}
                    className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
                  />
                  {profileErrors.name && (
                    <span className="text-[9px] text-rose-400 font-semibold">{profileErrors.name.message}</span>
                  )}
                </div>

                {/* Avatar URL input */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted">Avatar Image Source URL</label>
                  <input
                    type="text"
                    placeholder="https://example.com/avatar.png"
                    {...registerProfile('avatar')}
                    className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
                  />
                </div>
              </div>
            </div>

            {/* Quick avatar selection presets */}
            <div className="space-y-2 border-t border-border pt-4">
              <span className="text-[10px] font-semibold text-subtle uppercase flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-primary" />
                <span>Quick Preset Generator</span>
              </span>
              <div className="flex space-x-3">
                {avatarPresets.map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={async () => {
                      setIsUpdatingProfile(true);
                      await updateProfile(user?.name, url);
                      setIsUpdatingProfile(false);
                    }}
                    className="p-1 rounded-full bg-card border border-border hover:border-primary transition duration-150"
                  >
                    <img src={url} alt="preset" className="w-9 h-9 rounded-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Submit General Info */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-xs text-foreground hover:from-primary-hover hover:to-accent-hover shadow-md shadow-primary/10 flex items-center space-x-1.5 transition cursor-pointer disabled:opacity-50"
              >
                {isUpdatingProfile ? (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <span>Update Profile</span>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Component 2: Password Form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl border-border space-y-6"
        >
          <div className="flex items-center space-x-2 pb-3.5 border-b border-border">
            <Lock className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-sm text-foreground">Security & Password</h3>
          </div>

          <form onSubmit={handleSubmitPassword(onPasswordSubmit)} className="space-y-4">
            {/* Current password */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted">Current Password</label>
              <input
                type="password"
                placeholder="Enter current password"
                {...registerPassword('currentPassword', { required: 'Current password is required' })}
                className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
              />
              {passwordErrors.currentPassword && (
                <span className="text-[9px] text-rose-400 font-semibold">{passwordErrors.currentPassword.message}</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* New password */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">New Password</label>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  {...registerPassword('newPassword', {
                    required: 'New password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                  className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
                />
                {passwordErrors.newPassword && (
                  <span className="text-[9px] text-rose-400 font-semibold">{passwordErrors.newPassword.message}</span>
                )}
              </div>

              {/* Confirm password */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  {...registerPassword('confirmNewPassword', {
                    required: 'Please confirm your new password',
                    validate: (value) => value === newPasswordVal || 'Passwords do not match',
                  })}
                  className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
                />
                {passwordErrors.confirmNewPassword && (
                  <span className="text-[9px] text-rose-400 font-semibold">
                    {passwordErrors.confirmNewPassword.message}
                  </span>
                )}
              </div>
            </div>

            {/* Submit Password Form */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isUpdatingPassword}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-xs text-foreground hover:from-primary-hover hover:to-accent-hover shadow-md shadow-primary/10 flex items-center space-x-1.5 transition cursor-pointer disabled:opacity-50"
              >
                {isUpdatingPassword ? (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Component 3: Danger Zone Account Deletion */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-2xl border border-rose-500/20 bg-rose-500/2 space-y-6"
        >
          <div className="flex items-center space-x-2 pb-3.5 border-b border-rose-500/10">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-sm text-rose-500">Danger Zone</h3>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
            <div>
              <p className="text-xs font-bold text-foreground">Permanently delete account</p>
              <p className="text-[11px] text-muted mt-1 max-w-md">
                Deletes all profile files, settings, and task boards. This action is irreversible.
              </p>
            </div>
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4.5 py-2.5 rounded-xl border border-rose-500/30 hover:bg-rose-500/10 text-rose-500 hover:text-rose-400 font-semibold text-xs transition cursor-pointer"
              >
                Delete Account
              </button>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-2 text-xs font-semibold text-muted hover:text-foreground border-border rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={isDeletingAccount}
                  className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 font-bold text-xs text-foreground transition flex items-center space-x-1"
                >
                  {isDeletingAccount ? (
                    <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirm Delete</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileSettings;
