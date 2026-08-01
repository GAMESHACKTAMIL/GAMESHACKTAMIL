import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  Upload,
  Search,
  Settings,
  RefreshCw,
  CopyX,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Image as ImageIcon,
  AlertCircle,
  FolderSync,
  CheckCircle2,
  Crown,
} from 'lucide-react';
import { ProofItem } from '../lib/settings';

interface ProofPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  proofs: ProofItem[];
  onDeleteProof: (id: string) => void;
  onReplaceImage: (id: string, file: File) => void;
  onAddProofs: (files: File[]) => void;
  onRemoveDuplicates: () => void;
  onMoveProof: (id: string, direction: 'up' | 'down') => void;
  onReorderFiltered: (reordered: ProofItem[]) => void;
  onClearAll: () => void;
  onResetDefaults: () => void;
  onPlayClickSound?: () => void;
}

export const ProofPanelModal: React.FC<ProofPanelModalProps> = ({
  isOpen,
  onClose,
  proofs,
  onDeleteProof,
  onReplaceImage,
  onAddProofs,
  onRemoveDuplicates,
  onMoveProof,
  onReorderFiltered,
  onClearAll,
  onResetDefaults,
  onPlayClickSound,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const showStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  // Filter items by search query
  const filtered = proofs.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const countWithSrc = proofs.filter((p) => Boolean(p.src)).length;

  // Handle uploading new images directly from panel
  const handlePanelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (onPlayClickSound) onPlayClickSound();
      const files = Array.from(e.target.files);
      e.target.value = ''; // reset input
      onAddProofs(files);
      showStatus(`Added ${files.length} conqueror screenshot(s) successfully.`);
    }
  };

  // Handle replacing an image
  const handleReplaceFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (onPlayClickSound) onPlayClickSound();
      const file = e.target.files[0];
      e.target.value = '';
      onReplaceImage(id, file);
      showStatus('Image replaced successfully.');
    }
  };

  // Drag and drop handlers
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }
    const newOrder = [...filtered];
    const [moved] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(dropIndex, 0, moved);
    setDraggedIndex(null);
    onReorderFiltered(newOrder);
    if (onPlayClickSound) onPlayClickSound();
    showStatus('Reordered gallery successfully.');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-5xl bg-zinc-950 border border-amber-500/30 rounded-2xl shadow-[0_0_50px_rgba(255,215,0,0.2)] overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Top Panel Header */}
          <div className="p-4 sm:p-5 bg-zinc-900/90 border-b border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Settings className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-gold-gradient uppercase tracking-wide">
                  CONQUEROR GALLERY MANAGEMENT PANEL
                </h3>
                <p className="text-xs text-zinc-400">
                  Delete duplicate screenshots, replace photos, reorder, and upload conqueror proof images
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                onClose();
              }}
              className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Toast Notification Banner */}
          {statusMsg && (
            <div className="bg-amber-500/20 border-b border-amber-500/30 px-4 py-2 text-xs font-bold text-amber-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 bg-black/60 border-b border-zinc-800 text-center">
            <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <p className="text-[10px] text-zinc-400 uppercase font-semibold">Total Proof Slots</p>
              <p className="text-base sm:text-lg font-black text-amber-400">{proofs.length}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <p className="text-[10px] text-zinc-400 uppercase font-semibold">Uploaded Images</p>
              <p className="text-base sm:text-lg font-black text-emerald-400">{countWithSrc}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800 col-span-2 sm:col-span-1">
              <p className="text-[10px] text-zinc-400 uppercase font-semibold">Active Category</p>
              <p className="text-base sm:text-lg font-black text-amber-300 flex items-center justify-center space-x-1">
                <Crown className="w-4 h-4 text-amber-400 inline" />
                <span>Conqueror Proofs</span>
              </p>
            </div>
          </div>

          {/* Controls & Actions Bar */}
          <div className="p-4 bg-zinc-900/40 border-b border-zinc-800/80 space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter conqueror proof title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Upload Button */}
              <label className="cursor-pointer inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-md">
                <Upload className="w-3.5 h-3.5" />
                <span>+ Upload New Image</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePanelUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Deduplicate & Clear Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/60">
              <p className="text-xs text-zinc-400 font-mono">
                Drag and drop cards or use arrows to reorder
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {/* Remove Duplicates Button */}
                <button
                  onClick={() => {
                    onRemoveDuplicates();
                    showStatus('Duplicate images removed successfully!');
                  }}
                  title="Scan and remove duplicate proof images"
                  className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/40 text-amber-300 hover:bg-amber-500/20 text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <CopyX className="w-3.5 h-3.5 text-amber-400" />
                  <span>Remove Duplicates</span>
                </button>

                <button
                  onClick={() => {
                    if (onPlayClickSound) onPlayClickSound();
                    onResetDefaults();
                    showStatus('Reset to default conqueror gallery slots.');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-amber-300 text-xs font-semibold flex items-center space-x-1 transition-colors border border-zinc-700"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Gallery</span>
                </button>

                {confirmClearAll ? (
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => {
                        if (onPlayClickSound) onPlayClickSound();
                        onClearAll();
                        setConfirmClearAll(false);
                        showStatus('Cleared all proofs from gallery.');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs transition-colors"
                    >
                      Confirm Clear All
                    </button>
                    <button
                      onClick={() => setConfirmClearAll(false)}
                      className="px-2 py-1.5 rounded-lg bg-zinc-800 text-zinc-400 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmClearAll(true)}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-semibold flex items-center space-x-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Proof Items List / Grid */}
          <div className="p-4 overflow-y-auto flex-1 space-y-3 min-h-[300px]">
            {filtered.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl">
                <AlertCircle className="w-8 h-8 text-amber-500/60 mx-auto mb-2" />
                <p className="text-sm font-bold text-zinc-300">No conqueror proof items found</p>
                <p className="text-xs text-zinc-500 mt-1">Upload images using "+ Upload New Image" above</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filtered.map((item, idx) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(idx)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(idx)}
                    className={`p-3 bg-zinc-900/80 border rounded-xl flex items-center space-x-3 transition-all relative group ${
                      draggedIndex === idx
                        ? 'border-amber-400 bg-amber-500/10 opacity-50'
                        : 'border-zinc-800 hover:border-amber-500/40'
                    }`}
                  >
                    {/* Drag Handle & Ordering */}
                    <div className="flex flex-col items-center justify-center space-y-1 cursor-grab active:cursor-grabbing text-zinc-600 hover:text-amber-400 pr-1">
                      <GripVertical className="w-4 h-4" />
                      <div className="flex flex-col space-y-0.5">
                        <button
                          onClick={() => onMoveProof(item.id, 'up')}
                          disabled={idx === 0}
                          title="Move Up"
                          className="p-0.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 disabled:opacity-30 disabled:hover:text-zinc-400"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onMoveProof(item.id, 'down')}
                          disabled={idx === filtered.length - 1}
                          title="Move Down"
                          className="p-0.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 disabled:opacity-30 disabled:hover:text-zinc-400"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Thumbnail */}
                    <div className="w-16 h-24 rounded-lg bg-black border border-zinc-700 overflow-hidden flex-shrink-0 flex items-center justify-center relative">
                      {item.src ? (
                        <img
                          src={item.src}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="text-center p-1">
                          <ImageIcon className="w-5 h-5 text-zinc-600 mx-auto mb-1" />
                          <span className="text-[8px] text-zinc-500 uppercase">No Image</span>
                        </div>
                      )}
                    </div>

                    {/* Metadata & Actions */}
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="text-xs font-bold text-zinc-200 truncate">{item.title}</p>

                      <div className="flex items-center space-x-1 my-1">
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.category}
                        </span>
                        <span className="text-[9px] text-zinc-400 truncate">#{idx + 1}</span>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="flex items-center space-x-2 mt-2">
                        {/* Replace Image Button */}
                        <label className="cursor-pointer inline-flex items-center space-x-1 px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-amber-500/30 text-[10px] font-bold transition-colors">
                          <FolderSync className="w-3 h-3 text-amber-400" />
                          <span>Replace Image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleReplaceFileChange(item.id, e)}
                            className="hidden"
                          />
                        </label>

                        {/* Delete Button */}
                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => {
                                if (onPlayClickSound) onPlayClickSound();
                                onDeleteProof(item.id);
                                setConfirmDeleteId(null);
                                showStatus('Image deleted permanently.');
                              }}
                              className="px-2 py-1 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] transition-colors"
                            >
                              Confirm Delete
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-1.5 py-1 rounded bg-zinc-800 text-zinc-400 text-[10px]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex items-center space-x-1 px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-[10px] font-bold transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Close */}
          <div className="p-4 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-xs text-amber-400/80 font-mono">
              ★ All gallery edits are saved automatically
            </span>
            <button
              onClick={() => {
                if (onPlayClickSound) onPlayClickSound();
                onClose();
              }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              Done / Close Panel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
