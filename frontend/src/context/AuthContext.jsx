import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check login persistence on boot
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await api.get('/auth/profile');
          setUser(data);
        } catch (error) {
          console.error('Persistence Login Fail:', error);
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  // Login handler
  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email: email.trim().toLowerCase(), password });
      localStorage.setItem('token', data.token);
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role,
        avatar: data.avatar,
      });
      toast.success(`Welcome back, ${data.name}!`);
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please check credentials.';
      toast.error(msg);
      return false;
    }
  };

  // Register handler
  const register = async (name, email, password, confirmPassword) => {
    try {
      const { data } = await api.post('/auth/register', {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        confirmPassword,
      });
      localStorage.setItem('token', data.token);
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role,
        avatar: data.avatar,
      });
      toast.success(`Account created! Welcome, ${data.name}.`);
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed.';
      toast.error(msg);
      return false;
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully.');
  };

  // Update profile handler (name, avatar)
  const updateProfile = async (name, avatar) => {
    try {
      const { data } = await api.put('/users/profile', { name, avatar });
      setUser((prev) => ({
        ...prev,
        name: data.name,
        avatar: data.avatar,
      }));
      toast.success('Profile updated successfully!');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update profile.';
      toast.error(msg);
      return false;
    }
  };

  // Update password handler
  const updatePassword = async (currentPassword, newPassword, confirmNewPassword) => {
    try {
      await api.put('/users/password', { currentPassword, newPassword, confirmNewPassword });
      toast.success('Password updated successfully!');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update password.';
      toast.error(msg);
      return false;
    }
  };

  // Delete account handler
  const deleteAccount = async () => {
    try {
      await api.delete('/users/profile');
      localStorage.removeItem('token');
      setUser(null);
      toast.success('Your account has been deleted.');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to delete account.';
      toast.error(msg);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        updatePassword,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
