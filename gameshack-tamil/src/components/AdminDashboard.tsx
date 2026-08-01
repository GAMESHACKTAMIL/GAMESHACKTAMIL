import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Upload,
  Trash2,
  FolderSync,
  Save,
  Send,
  Crown,
  Image as ImageIcon,
  CheckCircle2,
  LogOut,
  ExternalLink,
  Settings,
  MessageSquare,
  ShieldCheck,
  Plus,
  ArrowLeft,
  ArrowRight,
  QrCode,
} from 'lucide-react';
import {
  getSiteSettings,
  saveSiteSettings,
  getMainLogo,
  saveMainLogo,
  getProofs,
  saveProofs,
  setAdminAuthenticated,
  fileToDataUrl,
  ProofItem,
  ProofCategory,
} from '../lib/settings';

interface AdminDashboardProps {
  onLogout: () => void;
  onViewPublicSite: () => void;
  onPlayClickSound?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onLogout,
  onViewPublicSite,
  onPlayClickSound,
}) => {
  const [activeTab, setActiveTab] = useState<'hero' | 'proofs' | 'telegram' | 'text'>('hero');

  // Site Branding & Settings State
  const [siteSettings, setSiteSettingsState] = useState(getSiteSettings());
  const [mainLogo, setMainLogoState] = useState<string | null>(getMainLogo());
  const [logoSaveStatus, setLogoSaveStatus] = useState<string | null>(null);
  const [settingsSaveStatus, setSettingsSaveStatus] = useState<string | null>(null);

  // Proofs State
  const [proofs, setProofsState] = useState<ProofItem[]>(getProofs());
  const [proofCategoryFilter, setProofCategoryFilter] = useState<ProofCategory>('conqueror');
  const [proofSaveStatus, setProofSaveStatus] = useState<string | null>(null);

  // Listen to updates
  useEffect(() => {
    const handleSettingsUpdate = () => {
      setSiteSettingsState(getSiteSettings());
    };
    const handleLogoUpdate = () => {
      setMainLogoState(getMainLogo());
    };
    const handleProofsUpdate = () => {
      setProofsState(getProofs());
    };

    window.addEventListener('gameshack_settings_updated', handleSettingsUpdate);
    window.addEventListener('gameshack_logo_updated', handleLogoUpdate);
    window.addEventListener('gameshack_proofs_updated', handleProofsUpdate);

    return () => {
      window.removeEventListener('gameshack_settings_updated', handleSettingsUpdate);
      window.removeEventListener('gameshack_logo_updated', handleLogoUpdate);
      window.removeEventListener('gameshack_proofs_updated', handleProofsUpdate);
    };
  }, []);

  // --- HERO LOGO ACTIONS ---
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (onPlayClickSound) onPlayClickSound();
      const file = e.target.files[0];
      const dataUrl = await fileToDataUrl(file);
      saveMainLogo(dataUrl);
      setMainLogoState(dataUrl);
      setLogoSaveStatus('Hero logo updated successfully!');
      setTimeout(() => setLogoSaveStatus(null), 3000);
    }
  };

  const handleRemoveLogo = () => {
    if (onPlayClickSound) onPlayClickSound();
    saveMainLogo(null);
    setMainLogoState(null);
    setLogoSaveStatus('Hero logo deleted!');
    setTimeout(() => setLogoSaveStatus(null), 3000);
  };

  // --- SETTINGS FORM SAVE ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (onPlayClickSound) onPlayClickSound();
    saveSiteSettings(siteSettings);
    setSettingsSaveStatus('Website settings and links saved successfully!');
    setTimeout(() => setSettingsSaveStatus(null), 3000);
  };

  // --- CUSTOM QR UPLOAD ---
  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (onPlayClickSound) onPlayClickSound();
      const file = e.target.files[0];
      const dataUrl = await fileToDataUrl(file);
      const updated = saveSiteSettings({ customQrCodeUrl: dataUrl });
      setSiteSettingsState(updated);
      setSettingsSaveStatus('Custom QR Code image uploaded!');
      setTimeout(() => setSettingsSaveStatus(null), 3000);
    }
  };

  const handleRemoveQr = () => {
    if (onPlayClickSound) onPlayClickSound();
    const updated = saveSiteSettings({ customQrCodeUrl: '' });
    setSiteSettingsState(updated);
    setSettingsSaveStatus('Custom QR Code reset to default!');
    setTimeout(() => setSettingsSaveStatus(null), 3000);
  };

  // --- PROOF ACTIONS ---
  const handleAddProofFiles = async (e: React.ChangeEvent<HTMLInputElement>, category: ProofCategory) => {
    if (e.target.files && e.target.files.length > 0) {
      if (onPlayClickSound) onPlayClickSound();
      const files: File[] = Array.from(e.target.files);
      e.target.value = '';

      const newItems: ProofItem[] = await Promise.all(
        files.map(async (file, idx) => {
          const dataUrl = await fileToDataUrl(file);
          const tagLabel =
            category === 'conqueror'
              ? 'Conqueror Proof'
              : category === 'payment'
              ? 'Payment Proof'
              : 'Customer Feedback';

          return {
            id: `${category}-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
            src: dataUrl,
            title: file.name.replace(/\.[^/.]+$/, ''),
            category,
            tag: tagLabel,
            date: new Date().toLocaleDateString(),
          };
        })
      );

      const updated = [...newItems, ...proofs];
      saveProofs(updated);
      setProofsState(updated);
      setProofSaveStatus(`Added ${newItems.length} new ${category} proof(s)!`);
      setTimeout(() => setProofSaveStatus(null), 3000);
    }
  };

  const handleDeleteProof = (id: string) => {
    if (onPlayClickSound) onPlayClickSound();
    const updated = proofs.filter((p) => p.id !== id);
    saveProofs(updated);
    setProofsState(updated);
  };

  const handleMoveProof = (id: string, direction: 'prev' | 'next') => {
    if (onPlayClickSound) onPlayClickSound();
    const idx = proofs.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'prev' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= proofs.length) return;

    const newProofs = [...proofs];
    const [moved] = newProofs.splice(idx, 1);
    newProofs.splice(targetIdx, 0, moved);

    saveProofs(newProofs);
    setProofsState(newProofs);
  };

  const handleReplaceProofImage = async (id: string, file: File) => {
    if (onPlayClickSound) onPlayClickSound();
    const dataUrl = await fileToDataUrl(file);
    const updated = proofs.map((p) =>
      p.id === id ? { ...p, src: dataUrl, title: file.name.replace(/\.[^/.]+$/, '') || p.title } : p
    );
    saveProofs(updated);
    setProofsState(updated);
  };

  const filteredProofs = proofs.filter((p) => p.category === proofCategoryFilter);

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans pb-20">
      
      {/* Top Admin Header Bar */}
      <header className="sticky top-0 z-50 bg-zinc-950/90 border-b border-amber-500/30 backdrop-blur-xl px-4 py-3 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 p-[1.5px] shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center text-amber-400">
                <Crown className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-black text-gold-gradient uppercase tracking-wider">
                  ADMIN DASHBOARD
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-widest flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Authenticated</span>
                </span>
              </div>
              <p className="text-xs text-zinc-400">GameShack Tamil Master Control Portal</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                onViewPublicSite();
              }}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-amber-400" />
              <span>View Live Website</span>
            </button>

            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                setAdminAuthenticated(false);
                onLogout();
              }}
              className="px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>Logout</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Navigation Tabs Bar */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-8 border-b border-zinc-800 pb-4">
          <button
            onClick={() => {
              if (onPlayClickSound) onPlayClickSound();
              setActiveTab('hero');
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all ${
              activeTab === 'hero'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Hero Image & Logo</span>
          </button>

          <button
            onClick={() => {
              if (onPlayClickSound) onPlayClickSound();
              setActiveTab('proofs');
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all ${
              activeTab === 'proofs'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Proofs & Feedback</span>
          </button>

          <button
            onClick={() => {
              if (onPlayClickSound) onPlayClickSound();
              setActiveTab('telegram');
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all ${
              activeTab === 'telegram'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Telegram Links</span>
          </button>

          <button
            onClick={() => {
              if (onPlayClickSound) onPlayClickSound();
              setActiveTab('text');
            }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all ${
              activeTab === 'text'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Website Text</span>
          </button>
        </div>

        {/* TAB 1: HERO IMAGE & MAIN LOGO MANAGEMENT */}
        {activeTab === 'hero' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="p-6 rounded-2xl bg-zinc-950 border border-amber-500/30 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
              
              <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide flex items-center space-x-2">
                    <ImageIcon className="w-5 h-5 text-amber-400" />
                    <span>Hero Main Logo Manager</span>
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Upload, replace, or delete the main logo displayed inside the glowing gold frame in the Hero section.
                  </p>
                </div>

                {logoSaveStatus && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{logoSaveStatus}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                
                {/* Logo Frame Live Preview */}
                <div className="flex flex-col items-center">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
                    Hero Section Preview
                  </p>
                  
                  <div className="relative w-64 h-64 rounded-2xl p-1.5 bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-800 shadow-[0_0_50px_rgba(255,215,0,0.4)]">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-black flex flex-col items-center justify-center border-2 border-amber-400 relative p-4">
                      {mainLogo ? (
                        <img
                          src={mainLogo}
                          alt="Main Logo"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain p-2"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <Crown className="w-12 h-12 text-amber-400/40 mx-auto mb-2" />
                          <p className="text-xs font-bold text-zinc-500 uppercase">Default Emblem</p>
                          <p className="text-[10px] text-zinc-600">No custom logo uploaded</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Logo Management Actions */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                    <h3 className="text-sm font-extrabold text-zinc-200 uppercase mb-2">
                      Upload / Replace Hero Image
                    </h3>
                    <p className="text-xs text-zinc-400 mb-4">
                      Select a PNG, JPG, or JPEG file. The image will be displayed centered with original high quality.
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <label className="cursor-pointer inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                        <Upload className="w-4 h-4 text-black" />
                        <span>Upload Main Logo</span>
                        <input
                          type="file"
                          accept="image/png, image/jpeg, image/jpg"
                          onChange={handleLogoUpload}
                          className="hidden"
                        />
                      </label>

                      {mainLogo && (
                        <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-amber-500/30 font-extrabold text-xs uppercase tracking-wider transition-all">
                          <FolderSync className="w-4 h-4 text-amber-400" />
                          <span>Replace Logo</span>
                          <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                        </label>
                      )}

                      {mainLogo && (
                        <button
                          onClick={handleRemoveLogo}
                          className="inline-flex items-center space-x-2 px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-extrabold text-xs uppercase tracking-wider transition-all"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                          <span>Delete Logo</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs text-zinc-400 space-y-1">
                    <p className="font-bold text-amber-300">✓ Upload Requirements:</p>
                    <p>• PNG with transparent background recommended</p>
                    <p>• JPG/JPEG fully supported</p>
                    <p>• Saved durably in browser local storage</p>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        )}

        {/* TAB 2: PROOFS & FEEDBACK MANAGEMENT */}
        {activeTab === 'proofs' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-zinc-950 border border-amber-500/30 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-amber-400" />
                    <span>Proofs & Customer Feedback Manager</span>
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Upload, replace, or delete Conqueror Screenshots, Payment Proofs, and Customer Feedback.
                  </p>
                </div>

                {proofSaveStatus && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{proofSaveStatus}</span>
                  </div>
                )}
              </div>

              {/* Sub Category Filters */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      if (onPlayClickSound) onPlayClickSound();
                      setProofCategoryFilter('conqueror');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      proofCategoryFilter === 'conqueror'
                        ? 'bg-amber-500 text-black shadow-md'
                        : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
                    }`}
                  >
                    Conqueror Proofs ({proofs.filter((p) => p.category === 'conqueror').length})
                  </button>

                  <button
                    onClick={() => {
                      if (onPlayClickSound) onPlayClickSound();
                      setProofCategoryFilter('payment');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      proofCategoryFilter === 'payment'
                        ? 'bg-amber-500 text-black shadow-md'
                        : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
                    }`}
                  >
                    Payment Proofs ({proofs.filter((p) => p.category === 'payment').length})
                  </button>

                  <button
                    onClick={() => {
                      if (onPlayClickSound) onPlayClickSound();
                      setProofCategoryFilter('feedback');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      proofCategoryFilter === 'feedback'
                        ? 'bg-amber-500 text-black shadow-md'
                        : 'bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800'
                    }`}
                  >
                    Customer Feedback ({proofs.filter((p) => p.category === 'feedback').length})
                  </button>
                </div>

                {/* Upload Button for Active Category */}
                <label className="cursor-pointer inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)]">
                  <Plus className="w-4 h-4 text-black" />
                  <span>Upload {proofCategoryFilter.toUpperCase()} Screenshot</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleAddProofFiles(e, proofCategoryFilter)}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Grid of Screenshots for Category */}
              {filteredProofs.length === 0 ? (
                <div className="p-12 text-center border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-900/40">
                  <ImageIcon className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                  <p className="text-sm font-bold text-zinc-400 uppercase mb-1">
                    No Screenshots in {proofCategoryFilter.toUpperCase()} category
                  </p>
                  <p className="text-xs text-zinc-500 mb-4">Click below to upload images</p>
                  <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase hover:bg-amber-500/30">
                    <Upload className="w-4 h-4" />
                    <span>Upload First Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleAddProofFiles(e, proofCategoryFilter)}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {filteredProofs.map((item) => (
                    <div
                      key={item.id}
                      className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-amber-500/50 transition-all flex flex-col"
                    >
                      <div className="relative aspect-[9/16] bg-black flex items-center justify-center p-1">
                        {item.src ? (
                          <img
                            src={item.src}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <Crown className="w-8 h-8 text-amber-500/30" />
                        )}

                        {/* Quick Overlay Action Controls */}
                        <div className="absolute top-2 right-2 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/85 p-1 rounded-lg backdrop-blur-sm z-10">
                          <button
                            type="button"
                            onClick={() => handleMoveProof(item.id, 'prev')}
                            title="Move Previous / Reorder Left"
                            className="p-1 text-zinc-300 hover:text-amber-400"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleMoveProof(item.id, 'next')}
                            title="Move Next / Reorder Right"
                            className="p-1 text-zinc-300 hover:text-amber-400"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <label
                            title="Replace Image"
                            className="p-1 text-zinc-300 hover:text-amber-400 cursor-pointer"
                          >
                            <FolderSync className="w-3.5 h-3.5" />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleReplaceProofImage(item.id, e.target.files[0]);
                                }
                              }}
                              className="hidden"
                            />
                          </label>

                          <button
                            type="button"
                            onClick={() => handleDeleteProof(item.id)}
                            title="Delete Screenshot"
                            className="p-1 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="p-2 bg-zinc-950 text-center border-t border-zinc-800/80">
                        <p className="text-[11px] font-bold text-zinc-300 truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </motion.div>
        )}

        {/* TAB 3: TELEGRAM LINKS & QR CODE SETTINGS */}
        {activeTab === 'telegram' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-zinc-950 border border-amber-500/30 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
              
              <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide flex items-center space-x-2">
                    <Send className="w-5 h-5 text-amber-400" />
                    <span>Telegram Links & QR Code Manager</span>
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Update official Telegram Channel link, Direct Admin contact link, and Custom QR Code Image.
                  </p>
                </div>

                {settingsSaveStatus && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{settingsSaveStatus}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <form onSubmit={handleSaveSettings} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase mb-1">
                      Telegram Channel URL
                    </label>
                    <input
                      type="text"
                      value={siteSettings.telegramChannelUrl}
                      onChange={(e) =>
                        setSiteSettingsState((prev) => ({ ...prev, telegramChannelUrl: e.target.value }))
                      }
                      placeholder="https://t.me/..."
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                    />
                    <p className="text-[10px] text-zinc-500 mt-1">
                      Used for "JOIN TELEGRAM CHANNEL" buttons across Hero, Header, and Floating CTA.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase mb-1">
                      Telegram Direct Contact URL
                    </label>
                    <input
                      type="text"
                      value={siteSettings.telegramContactUrl}
                      onChange={(e) =>
                        setSiteSettingsState((prev) => ({ ...prev, telegramContactUrl: e.target.value }))
                      }
                      placeholder="https://t.me/GAMESHACKTAMIL"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                    />
                    <p className="text-[10px] text-zinc-500 mt-1">
                      Used for "DIRECT TELEGRAM CONTACT" buttons for instant admin messaging.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase mb-1">
                      Admin Telegram Handle
                    </label>
                    <input
                      type="text"
                      value={siteSettings.telegramContactHandle}
                      onChange={(e) =>
                        setSiteSettingsState((prev) => ({
                          ...prev,
                          telegramContactHandle: e.target.value,
                        }))
                      }
                      placeholder="@GAMESHACKTAMIL"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)] flex items-center space-x-2"
                    >
                      <Save className="w-4 h-4 text-black" />
                      <span>Save Telegram Links</span>
                    </button>
                  </div>
                </form>

                {/* Custom QR Code Image Manager */}
                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
                  <div className="flex items-center space-x-2">
                    <QrCode className="w-5 h-5 text-amber-400" />
                    <h3 className="text-sm font-extrabold text-zinc-200 uppercase">
                      Custom QR Code Image
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-400">
                    Upload your own custom Telegram QR code image. This will be displayed inside the pop-up QR scanner dialog on the website.
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="w-32 h-32 bg-black border-2 border-amber-400/80 rounded-xl flex items-center justify-center overflow-hidden p-1.5 shadow-inner">
                      {siteSettings.customQrCodeUrl ? (
                        <img
                          src={siteSettings.customQrCodeUrl}
                          alt="Custom QR"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <div className="text-center text-zinc-500">
                          <QrCode className="w-8 h-8 mx-auto mb-1 text-zinc-600" />
                          <span className="text-[10px]">Auto Generated</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase hover:bg-amber-400 transition-colors">
                        <Upload className="w-4 h-4" />
                        <span>{siteSettings.customQrCodeUrl ? 'Change QR Image' : 'Upload Custom QR'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleQrUpload}
                          className="hidden"
                        />
                      </label>

                      {siteSettings.customQrCodeUrl && (
                        <div>
                          <button
                            type="button"
                            onClick={handleRemoveQr}
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-bold uppercase hover:bg-red-500/30"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Reset to Default QR</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* TAB 4: WEBSITE TEXT, STATISTICS & CONTACT INFO */}
        {activeTab === 'text' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-zinc-950 border border-amber-500/30 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
              
              <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-amber-400" />
                    <span>Website Content, Statistics & Contact Info</span>
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Customize titles, hero text, statistics numbers, and admin contact details.
                  </p>
                </div>

                {settingsSaveStatus && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{settingsSaveStatus}</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
                
                {/* Website Headings Section */}
                <div className="space-y-4">
                  <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider border-b border-zinc-800 pb-1">
                    1. Main Website Titles
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Main Site Title
                      </label>
                      <input
                        type="text"
                        value={siteSettings.siteTitle}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, siteTitle: e.target.value }))
                        }
                        placeholder="GAMESHACK TAMIL"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Subtitle Tagline
                      </label>
                      <input
                        type="text"
                        value={siteSettings.siteSubtitle}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, siteSubtitle: e.target.value }))
                        }
                        placeholder="PREMIUM • TRUSTED • VERIFIED"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                      Hero Description Paragraph
                    </label>
                    <textarea
                      rows={3}
                      value={siteSettings.siteDescription}
                      onChange={(e) =>
                        setSiteSettingsState((prev) => ({ ...prev, siteDescription: e.target.value }))
                      }
                      placeholder="Enter hero paragraph description..."
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Statistics Editor Section */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider border-b border-zinc-800 pb-1">
                    2. Website Statistics Values
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Happy Customers
                      </label>
                      <input
                        type="text"
                        value={siteSettings.statHappyCustomers || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, statHappyCustomers: e.target.value }))
                        }
                        placeholder="10000"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Support Time
                      </label>
                      <input
                        type="text"
                        value={siteSettings.statSupportTime || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, statSupportTime: e.target.value }))
                        }
                        placeholder="24/7"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Guarantee Rate (%)
                      </label>
                      <input
                        type="text"
                        value={siteSettings.statGuarantee || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, statGuarantee: e.target.value }))
                        }
                        placeholder="100"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Supported Platforms
                      </label>
                      <input
                        type="text"
                        value={siteSettings.statPlatforms || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, statPlatforms: e.target.value }))
                        }
                        placeholder="Android & iOS"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information Editor */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider border-b border-zinc-800 pb-1">
                    3. Contact Information
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Contact Email
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contactEmail || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, contactEmail: e.target.value }))
                        }
                        placeholder="support@gameshacktamil.com"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">
                        Support Hours
                      </label>
                      <input
                        type="text"
                        value={siteSettings.contactHours || ''}
                        onChange={(e) =>
                          setSiteSettingsState((prev) => ({ ...prev, contactHours: e.target.value }))
                        }
                        placeholder="24/7 Live Support"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_25px_rgba(255,215,0,0.3)] flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4 text-black" />
                    <span>Save Website Settings</span>
                  </button>
                </div>
              </form>

            </div>
          </motion.div>
        )}

      </main>
    </div>
  );
};
