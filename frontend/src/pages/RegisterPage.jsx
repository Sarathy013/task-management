import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, ArrowLeft } from 'lucide-react';

const RegisterPage = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordVal = watch('password', '');

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const success = await signup(data.name, data.email, data.password, data.confirmPassword);
    setIsSubmitting(false);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-surface text-foreground flex flex-col justify-center items-center px-6 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px] pointer-events-none"></div>

      <Link
        to="/"
        className="absolute top-8 left-8 flex items-center space-x-2 text-xs font-semibold text-muted hover:text-foreground transition group"
      >
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Home</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-panel p-8 rounded-2xl border border-border shadow-2xl relative"
      >
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-primary/20 mx-auto mb-4">
            T
          </div>
          <h2 className="text-2xl font-bold text-foreground">Create Account</h2>
          <p className="text-xs text-muted mt-1.5">Sign up to begin organizing your work</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-muted">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="John Doe"
                {...register('name', {
                  required: 'Name is required',
                })}
                className={`w-full glass-input py-2 pl-10 pr-4 text-sm bg-card-hover border ${
                  errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-border focus:border-primary'
                }`}
              />
            </div>
            {errors.name && (
              <span className="text-[10px] text-rose-400 font-semibold">{errors.name.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-muted">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="email"
                placeholder="you@example.com"
                {...register('email', {
                  required: 'Email address is required',
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: 'Please enter a valid email address',
                  },
                })}
                className={`w-full glass-input py-2 pl-10 pr-4 text-sm bg-card-hover border ${
                  errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-border focus:border-primary'
                }`}
              />
            </div>
            {errors.email && (
              <span className="text-[10px] text-rose-400 font-semibold">{errors.email.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-muted">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="password"
                placeholder="••••••••"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                className={`w-full glass-input py-2 pl-10 pr-4 text-sm bg-card-hover border ${
                  errors.password ? 'border-rose-500 focus:border-rose-500' : 'border-border focus:border-primary'
                }`}
              />
            </div>
            {errors.password && (
              <span className="text-[10px] text-rose-400 font-semibold">{errors.password.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-muted">Confirm Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              <input
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) => value === passwordVal || 'Passwords do not match',
                })}
                className={`w-full glass-input py-2 pl-10 pr-4 text-sm bg-card-hover border ${
                  errors.confirmPassword
                    ? 'border-rose-500 focus:border-rose-500'
                    : 'border-border focus:border-primary'
                }`}
              />
            </div>
            {errors.confirmPassword && (
              <span className="text-[10px] text-rose-400 font-semibold">{errors.confirmPassword.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-sm text-white hover:from-primary-hover hover:to-accent-hover shadow-lg shadow-primary/25 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-6 border-t border-border pt-5">
          <p className="text-xs text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-hover transition font-semibold">
              Log In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
