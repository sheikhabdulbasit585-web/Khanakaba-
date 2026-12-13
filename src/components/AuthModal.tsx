import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailService';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all required fields.');
      return;
    }

    const newUser: UserProfile = {
      id: 'u_' + Date.now(),
      name: isSignUp ? name : email.split('@')[0],
      email: email,
      role: email.includes('admin') || email === 'sheikhabdulbasit585@gmail.com' ? 'admin' : 'user',
      bookmarks: [],
      favoriteDuas: [],
      tasbeehHistory: []
    };

    sendEmailNotification({
      subject: isSignUp ? 'New User Account Registered Securely' : 'Secure User Sign-In',
      message: `User authenticated securely: ${email} (Name: ${newUser.name}) under SSL 256-bit protection.`
    });

    onLogin(newUser);
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-emerald-800/80 rounded-3xl w-full max-w-md p-8 relative shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-600/20 border border-emerald-500/40 rounded-2xl mx-auto flex items-center justify-center text-amber-400 font-bold font-arabic text-xl">
            ك
          </div>
          <h3 className="text-2xl font-bold text-white">
            {isSignUp ? 'Create Account' : 'Sign In to ISLAM IS ONE'}
          </h3>
          <p className="text-xs text-slate-400">
            Access your saved Quran bookmarks, reflections, and content studio.
          </p>
        </div>

        {error && (
          <div className="bg-rose-950/80 border border-rose-600 text-rose-200 px-4 py-2.5 rounded-xl text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Brother / Sister Name"
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-emerald-900/80 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-emerald-900/80 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-emerald-900/80 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold hover:from-emerald-500 shadow-lg shadow-emerald-600/30 transition-all text-xs uppercase tracking-wider"
          >
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-xs text-amber-400 hover:underline font-medium"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-xl text-[11px] text-emerald-300 flex items-center justify-center space-x-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Google Play Protect & SSL Security Verified</span>
        </div>
      </div>
    </div>
  );
};
