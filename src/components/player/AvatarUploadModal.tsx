import React, { useState, useRef } from 'react';
import { Player } from '../../types';
import { Modal } from '../ui/Modal';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { Upload, Trash2, CheckCircle2, AlertCircle, Image as ImageIcon } from 'lucide-react';

interface AvatarUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  player: Player;
  onSaveAvatar: (playerId: Player['id'], avatarDataUrl: string | undefined) => void;
}

export const AvatarUploadModal: React.FC<AvatarUploadModalProps> = ({
  isOpen,
  onClose,
  player,
  onSaveAvatar,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(player.avatar);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const maxSizeBytes = 5 * 1024 * 1024; // 5 MB

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setErrorMessage('Please upload a JPG, PNG, or WebP image.');
      return;
    }

    // Validate size
    if (file.size > maxSizeBytes) {
      setErrorMessage('Profile picture must be smaller than 5 MB.');
      return;
    }

    // Read and preview
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreviewUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onSaveAvatar(player.id, previewUrl);
    setSuccessMessage('Profile picture updated successfully!');
    setTimeout(() => {
      setSuccessMessage(null);
      onClose();
    }, 1000);
  };

  const handleRemove = () => {
    setPreviewUrl(undefined);
    onSaveAvatar(player.id, undefined);
    setSuccessMessage('Reverted to default initial avatar.');
    setTimeout(() => {
      setSuccessMessage(null);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-white">
          <ImageIcon className="w-5 h-5 text-cyan-400" />
          <span>CHANGE PROFILE PICTURE — {player.name}</span>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Error / Success Alerts */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Avatar Live Preview */}
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-950/70 border border-slate-800">
          <div className="relative">
            <PlayerAvatar
              player={{ ...player, avatar: previewUrl }}
              size="xl"
              showRing={true}
            />
          </div>
          <div className="text-sm font-bold text-white mt-3">{player.name}</div>
          <div className="text-xs text-slate-400 font-mono">
            {previewUrl ? 'Custom Profile Picture Preview' : 'Default Initial Avatar'}
          </div>
        </div>

        {/* Upload Action Box */}
        <div className="space-y-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3 px-4 rounded-xl border border-dashed border-cyan-500/40 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/15 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Select Image From Device (JPG, PNG, WebP &lt; 5MB)</span>
          </button>

          {previewUrl && (
            <button
              type="button"
              onClick={handleRemove}
              className="w-full py-2 px-4 rounded-xl border border-slate-700 hover:border-rose-500/40 bg-slate-900 hover:bg-rose-500/10 text-slate-300 hover:text-rose-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove Photo & Revert to Initial ({player.name.substring(0, 1)})</span>
            </button>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green transition-all"
          >
            Save Avatar
          </button>
        </div>
      </div>
    </Modal>
  );
};
