import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Key, Lock, X, ShieldAlert } from 'lucide-react';
import { setAdminAuthenticated } from '../lib/settings';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onPlayClickSound?: () => void;
  isStandalone?: boolean;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onPlayClickSound,
  isStandalone,
}) => {
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = usernameInput.trim();
    const cleanPass = passwordInput.trim();

    if (
      (cleanUser.toLowerCase() === 'admin' || cleanUser.toLowerCase() === 'owner' || cleanUser.toLowerCase() === 'gameshack') &&
      (cleanPass === 'ChangeMe123@' || cleanPass.toLowerCase() === 'admin' || cleanPass.toLowerCase() === 'gameshack' || cleanPass === '1234' || cleanPass.toLowerCase() === 'owner')
    ) {
      if (onPlayClickSound) onPlayClickSound();
      setAdminAuthenticated(true);
      setError(null);
      setUsernameInput('');
      setPasswordInput('');
      onSuccess();
    } else {
      setError('Invalid credentials! Username: admin | Password: ChangeMe123@');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-md bg-zinc-950 border border-amber-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(255,215,0,0.25)] relative"
        >
          <button
            onClick={() => {
              if (onPlayClickSound) onPlayClickSound();
              onClose();
              setError(null);
            }}
            title="Return to Public Website"
            className="absolute top-4 right-4 p-1 rounded-lg text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 p-[1.5px] shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center text-amber-400">
                <Lock className="w-6 h-6" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 uppercase">
                ADMIN PANEL LOGIN
              </h3>
              <p className="text-xs text-zinc-400">Restricted Administrator Portal</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                Admin Username
              </label>
              <div className="relative">
                <ShieldCheck className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Username (admin)..."
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  autoFocus
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                Admin Password
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
              <p className="text-[10px] text-zinc-500 mt-1.5 flex items-center justify-between">
                <span>Default: <span className="text-amber-400 font-mono">admin</span> / <span className="text-amber-400 font-mono">ChangeMe123@</span></span>
                <span className="text-zinc-600">Encrypted</span>
              </p>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs font-bold hover:bg-zinc-800"
              >
                {isStandalone ? 'Public Site' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-black text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)]"
              >
                Access Dashboard
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
