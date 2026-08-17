import React, { useState } from 'react';
import { AppSettings, Player, AuthSessionUser } from '../../types';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import { AvatarUploadModal } from '../player/AvatarUploadModal';
import { EditProfileModal } from '../player/EditProfileModal';
import {
  Settings,
  Save,
  RotateCcw,
  Download,
  Upload,
  Database,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  Camera,
  Edit3,
} from 'lucide-react';

interface SettingsViewProps {
  settings: AppSettings;
  players: Player[];
  currentUser?: AuthSessionUser | null;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onUpdatePlayerAvatar?: (playerId: Player['id'], avatarUrl: string | undefined) => void;
  onUploadPlayerAvatar?: (playerId: Player['id'], file: File) => Promise<string | undefined>;
  onUpdatePlayerProfile?: (playerId: Player['id'], data: Partial<Player>) => Promise<{ success: boolean; error: string | null }>;
  onResetDemoData: () => void;
  onExportJSON: () => string;
  onImportJSON: (json: string) => boolean;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  players,
  currentUser,
  onUpdateSettings,
  onUpdatePlayerAvatar,
  onUploadPlayerAvatar,
  onUpdatePlayerProfile,
  onResetDemoData,
  onExportJSON,
  onImportJSON,
}) => {
  const [easyPoints, setEasyPoints] = useState(settings.easyPoints);
  const [mediumPoints, setMediumPoints] = useState(settings.mediumPoints);
  const [hardPoints, setHardPoints] = useState(settings.hardPoints);
  const [weekStartDay, setWeekStartDay] = useState<1 | 0>(settings.weekStartDay);
  const [supabaseUrl, setSupabaseUrl] = useState(settings.supabaseUrl || '');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(settings.supabaseAnonKey || '');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  // Player Profile Edit State
  const [selectedEditPlayerId, setSelectedEditPlayerId] = useState<Player['id']>('dev');
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);

  const selectedEditPlayer = players.find((p) => p.id === selectedEditPlayerId) || players[0];
  const [editNickname, setEditNickname] = useState(selectedEditPlayer.nickname);
  const [editBio, setEditBio] = useState(selectedEditPlayer.bio);

  const handleSelectPlayerToEdit = (id: Player['id']) => {
    setSelectedEditPlayerId(id);
    const p = players.find((pl) => pl.id === id);
    if (p) {
      setEditNickname(p.nickname);
      setEditBio(p.bio);
    }
  };

  const handleSavePlayerProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdatePlayerProfile) {
      onUpdatePlayerProfile(selectedEditPlayerId, {
        nickname: editNickname,
        bio: editBio,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      easyPoints: Number(easyPoints),
      mediumPoints: Number(mediumPoints),
      hardPoints: Number(hardPoints),
      weekStartDay,
      supabaseUrl: supabaseUrl.trim() || undefined,
      supabaseAnonKey: supabaseAnonKey.trim() || undefined,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleExport = () => {
    const jsonStr = onExportJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa_arena_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target?.result as string;
      if (content) {
        const ok = onImportJSON(content);
        if (ok) {
          alert('Data imported successfully!');
        } else {
          alert('Failed to import: invalid JSON schema.');
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-cyan-400" />
          <span>ARENA & PROFILE SETTINGS</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Customize profile pictures, display info, difficulty scoring, and cloud synchronization
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Changes saved successfully!</span>
        </div>
      )}

      {/* 1. Player Profile & Avatar Management */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <UserCheck className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold text-white uppercase font-mono">
            Player Profile & Avatar Settings
          </h3>
        </div>

        {/* Player Selector tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {players.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => handleSelectPlayerToEdit(p.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                p.id === selectedEditPlayerId
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <PlayerAvatar player={p} size="xs" showRing={false} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Player Avatar & Edit Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
          <div className="relative group flex-shrink-0">
            <PlayerAvatar
              player={selectedEditPlayer}
              size="lg"
              editable={true}
              onEditClick={() => setAvatarModalOpen(true)}
            />
          </div>

          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-base">{selectedEditPlayer.name}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                ID: {selectedEditPlayer.id}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {selectedEditPlayer.avatar ? 'Using uploaded profile photo' : 'Using default initial avatar'}
            </p>

            <button
              type="button"
              onClick={() => setAvatarModalOpen(true)}
              className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-300 transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{selectedEditPlayer.avatar ? 'Change Profile Picture' : 'Upload Profile Picture'}</span>
            </button>
          </div>
        </div>

        {/* Edit Nickname & Bio Form */}
        <form onSubmit={handleSavePlayerProfile} className="space-y-3 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                Nickname / Title
              </label>
              <input
                type="text"
                value={editNickname}
                onChange={(e) => setEditNickname(e.target.value)}
                className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                Player Bio
              </label>
              <input
                type="text"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Update {selectedEditPlayer.name}'s Info</span>
          </button>
        </form>
      </div>

      {/* 2. Difficulty Scoring Weights */}
      <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold text-white uppercase font-mono">
            Difficulty Scoring Rules
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono font-bold text-emerald-400 uppercase mb-1.5">
              Easy Problem Points
            </label>
            <input
              type="number"
              min="0"
              max="50"
              value={easyPoints}
              onChange={(e) => setEasyPoints(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-amber-400 uppercase mb-1.5">
              Medium Problem Points
            </label>
            <input
              type="number"
              min="0"
              max="50"
              value={mediumPoints}
              onChange={(e) => setMediumPoints(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-rose-400 uppercase mb-1.5">
              Hard Problem Points
            </label>
            <input
              type="number"
              min="0"
              max="50"
              value={hardPoints}
              onChange={(e) => setHardPoints(Number(e.target.value))}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
        </div>

        {/* Week Start Day */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1.5">
              Season Week Start Day
            </label>
            <select
              value={weekStartDay}
              onChange={(e) => setWeekStartDay(Number(e.target.value) as 1 | 0)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
            >
              <option value={1}>Monday — Sunday (Default Tournament Standard)</option>
              <option value={0}>Sunday — Saturday</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Scoring Settings</span>
        </button>
      </form>

      {/* 3. Supabase Cloud Connection */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Database className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase font-mono">
            Supabase PostgreSQL Cloud Sync
          </h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          The arena uses an ultra-fast local database store by default. To deploy to Vercel with permanent PostgreSQL multi-device synchronization, enter your Supabase project credentials.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              SUPABASE PROJECT URL
            </label>
            <input
              type="text"
              placeholder="https://xyzcompany.supabase.co"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-600 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              SUPABASE ANON KEY
            </label>
            <input
              type="password"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
              value={supabaseAnonKey}
              onChange={(e) => setSupabaseAnonKey(e.target.value)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-600 focus:outline-none font-mono"
            />
          </div>
        </div>
      </div>

      {/* 4. Database Backup & Reset Controls */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <RotateCcw className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-bold text-white uppercase font-mono">
            Data Management & Day 0 Clean Reset
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export Backup (JSON)</span>
          </button>

          <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-purple-400" />
            <span>Import Backup (JSON)</span>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (resetConfirm) {
                onResetDemoData();
                setResetConfirm(false);
                alert('All scores, solves, streaks, and activities have been reset to Day 0!');
              } else {
                setResetConfirm(true);
              }
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              resetConfirm
                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{resetConfirm ? 'Confirm Reset to Day 0 (Clean)?' : 'Reset All Progress (Day 0)'}</span>
          </button>
        </div>
      </div>

      {/* Avatar Modal */}
      {onUpdatePlayerAvatar && (
        <AvatarUploadModal
          isOpen={avatarModalOpen}
          onClose={() => setAvatarModalOpen(false)}
          player={selectedEditPlayer}
          onSaveAvatar={onUpdatePlayerAvatar}
        />
      )}

      {/* Full Edit Profile Modal */}
      {onUpdatePlayerProfile && (
        <EditProfileModal
          isOpen={editProfileModalOpen}
          onClose={() => setEditProfileModalOpen(false)}
          player={selectedEditPlayer}
          currentUser={currentUser}
          onSaveProfile={onUpdatePlayerProfile}
          onUploadAvatar={onUploadPlayerAvatar}
        />
      )}
    </div>
  );
};
