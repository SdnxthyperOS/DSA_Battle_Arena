import React, { useState, useRef, useEffect } from 'react';
import { Player, ProgrammingLanguage, AuthSessionUser } from '../../types';
import { Modal } from '../ui/Modal';
import { PlayerAvatar } from '../ui/PlayerAvatar';
import {
  User,
  Shield,
  Upload,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Code2,
  Globe,
  GraduationCap,
  Sparkles,
  RotateCcw,
  Save,
  Plus,
  X,
  ExternalLink,
  Target,
  Award,
  Lock,
} from 'lucide-react';

const STANDARD_LANGUAGES: ProgrammingLanguage[] = [
  'C',
  'C++',
  'Java',
  'Python',
  'JavaScript',
  'TypeScript',
  'Go',
  'Rust',
  'Kotlin',
  'Swift',
  'C#',
  'SQL',
  'HTML',
  'CSS',
];

const EXPERIENCE_LEVELS = [
  'Beginner (Exploring DSA)',
  'Intermediate (100+ Solves)',
  'Advanced (Competitive Programmer)',
  'Grandmaster (Mastery / Interview Ready)',
];

const POPULAR_DSA_TOPICS = [
  'Dynamic Programming',
  'Graphs & BFS/DFS',
  'Trees & Binary Search Trees',
  'Binary Search & Two Pointers',
  'Dynamic Programming on Grids',
  'Tries & String Algorithms',
  'Bit Manipulation',
  'Heaps & Priority Queues',
  'Greedy Algorithms',
  'Arrays & Hashing',
];

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  player: Player;
  currentUser?: AuthSessionUser | null;
  onSaveProfile: (playerId: Player['id'], data: Partial<Player>) => Promise<{ success: boolean; error: string | null }>;
  onUploadAvatar?: (playerId: Player['id'], file: File) => Promise<string | undefined>;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  player,
  currentUser,
  onSaveProfile,
  onUploadAvatar,
}) => {
  const isOwner = currentUser?.playerId === player.id;

  // Active Tab in Edit Modal
  const [activeSection, setActiveSection] = useState<'profile' | 'about' | 'weapons' | 'coding' | 'dsa'>('profile');

  // Form States
  const [name, setName] = useState(player.name || '');
  const [nickname, setNickname] = useState(player.nickname || '');
  const [role, setRole] = useState(player.role || '');
  const [bio, setBio] = useState(player.bio || '');

  // Avatar state
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(player.avatar);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [removeAvatarFlag, setRemoveAvatarFlag] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // About States
  const [college, setCollege] = useState(player.college || '');
  const [branch, setBranch] = useState(player.branch || '');
  const [yearOfStudy, setYearOfStudy] = useState(player.yearOfStudy || '');
  const [location, setLocation] = useState(player.location || '');

  // Weapons / Languages State
  const [weapons, setWeapons] = useState<string[]>(player.preferredLanguages || ['C++', 'Python']);
  const [customWeaponInput, setCustomWeaponInput] = useState('');

  // Coding Profiles State
  const [githubUsername, setGithubUsername] = useState(player.githubUsername || '');
  const [leetcodeUsername, setLeetcodeUsername] = useState(player.leetcodeUsername || '');
  const [codechefUsername, setCodechefUsername] = useState(player.codechefUsername || '');
  const [codeforcesUsername, setCodeforcesUsername] = useState(player.codeforcesUsername || '');
  const [hackerrankUsername, setHackerrankUsername] = useState(player.hackerrankUsername || '');

  // DSA State
  const [favoriteLanguage, setFavoriteLanguage] = useState(player.favoriteLanguage || '');
  const [experienceLevel, setExperienceLevel] = useState(player.experienceLevel || '');
  const [favoriteTopic, setFavoriteTopic] = useState(player.favoriteTopic || '');
  const [dsaGoal, setDsaGoal] = useState(player.dsaGoal || '');

  // Feedback States
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync initial state when player changes
  useEffect(() => {
    if (isOpen) {
      setName(player.name || '');
      setNickname(player.nickname || '');
      setRole(player.role || '');
      setBio(player.bio || '');
      setAvatarPreview(player.avatar);
      setAvatarFile(null);
      setRemoveAvatarFlag(false);
      setCollege(player.college || '');
      setBranch(player.branch || '');
      setYearOfStudy(player.yearOfStudy || '');
      setLocation(player.location || '');
      setWeapons(player.preferredLanguages || ['C++', 'Python']);
      setGithubUsername(player.githubUsername || '');
      setLeetcodeUsername(player.leetcodeUsername || '');
      setCodechefUsername(player.codechefUsername || '');
      setCodeforcesUsername(player.codeforcesUsername || '');
      setHackerrankUsername(player.hackerrankUsername || '');
      setFavoriteLanguage(player.favoriteLanguage || '');
      setExperienceLevel(player.experienceLevel || '');
      setFavoriteTopic(player.favoriteTopic || '');
      setDsaGoal(player.dsaGoal || '');
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  }, [isOpen, player]);

  const handleResetForm = () => {
    setName(player.name || '');
    setNickname(player.nickname || '');
    setRole(player.role || '');
    setBio(player.bio || '');
    setAvatarPreview(player.avatar);
    setAvatarFile(null);
    setRemoveAvatarFlag(false);
    setCollege(player.college || '');
    setBranch(player.branch || '');
    setYearOfStudy(player.yearOfStudy || '');
    setLocation(player.location || '');
    setWeapons(player.preferredLanguages || ['C++', 'Python']);
    setGithubUsername(player.githubUsername || '');
    setLeetcodeUsername(player.leetcodeUsername || '');
    setCodechefUsername(player.codechefUsername || '');
    setCodeforcesUsername(player.codeforcesUsername || '');
    setHackerrankUsername(player.hackerrankUsername || '');
    setFavoriteLanguage(player.favoriteLanguage || '');
    setExperienceLevel(player.experienceLevel || '');
    setFavoriteTopic(player.favoriteTopic || '');
    setDsaGoal(player.dsaGoal || '');
    setErrorMessage(null);
    setSuccessMessage('Form reset to saved values.');
    setTimeout(() => setSuccessMessage(null), 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setErrorMessage('Please upload a JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Image size must be under 5 MB.');
      return;
    }

    setAvatarFile(file);
    setRemoveAvatarFlag(false);

    const reader = new FileReader();
    reader.onload = () => {
      setAvatarPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarPreview(undefined);
    setAvatarFile(null);
    setRemoveAvatarFlag(true);
  };

  const toggleWeapon = (lang: string) => {
    if (weapons.includes(lang)) {
      setWeapons(weapons.filter((w) => w !== lang));
    } else {
      setWeapons([...weapons, lang]);
    }
  };

  const handleAddCustomWeapon = () => {
    const trimmed = customWeaponInput.trim();
    if (trimmed && !weapons.includes(trimmed)) {
      setWeapons([...weapons, trimmed]);
      setCustomWeaponInput('');
    }
  };

  const handleRemoveWeapon = (weaponToRemove: string) => {
    setWeapons(weapons.filter((w) => w !== weaponToRemove));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Validation
    if (nickname.length > 35) {
      setErrorMessage('Nickname must be 35 characters or fewer.');
      return;
    }
    if (bio.length > 300) {
      setErrorMessage('Bio must be 300 characters or fewer.');
      return;
    }

    setIsSaving(true);

    try {
      let finalAvatarUrl = avatarPreview;

      // 1. If a new avatar file was selected, upload it to Supabase Storage
      if (avatarFile && onUploadAvatar) {
        try {
          const uploadedUrl = await onUploadAvatar(player.id, avatarFile);
          if (uploadedUrl) {
            finalAvatarUrl = uploadedUrl;
          }
        } catch (uploadErr: any) {
          console.warn('Storage upload warning:', uploadErr);
        }
      } else if (removeAvatarFlag) {
        finalAvatarUrl = '';
      }

      // 2. Save profile fields to database via secure RPC
      const payload: Partial<Player> = {
        name: name.trim() || player.name,
        nickname: nickname.trim() || player.nickname,
        bio: bio.trim(),
        avatar: removeAvatarFlag ? '' : finalAvatarUrl,
        preferredLanguages: weapons.length > 0 ? (weapons as any) : ['C++'],
        githubUsername: githubUsername.trim().replace(/^@/, '') || undefined,
        leetcodeUsername: leetcodeUsername.trim().replace(/^@/, '') || undefined,
        codechefUsername: codechefUsername.trim().replace(/^@/, '') || undefined,
        codeforcesUsername: codeforcesUsername.trim().replace(/^@/, '') || undefined,
        hackerrankUsername: hackerrankUsername.trim().replace(/^@/, '') || undefined,
        college: college.trim() || undefined,
        branch: branch.trim() || undefined,
        yearOfStudy: yearOfStudy.trim() || undefined,
        location: location.trim() || undefined,
        favoriteLanguage: favoriteLanguage.trim() || undefined,
        experienceLevel: experienceLevel.trim() || undefined,
        favoriteTopic: favoriteTopic.trim() || undefined,
        dsaGoal: dsaGoal.trim() || undefined,
      };

      const res = await onSaveProfile(player.id, payload);
      setIsSaving(false);

      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setSuccessMessage('🔥 Profile updated successfully! Changes saved across the arena.');
        setTimeout(() => {
          onClose();
        }, 1000);
      }
    } catch (err: any) {
      setIsSaving(false);
      setErrorMessage(err?.message || 'An error occurred while saving.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2.5 text-white font-black">
          <Shield className="w-5 h-5 text-cyan-400" />
          <span>EDIT GLADIATOR PROFILE — {player.name}</span>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Ownership Security Notice */}
        {!isOwner && (
          <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-400" />
            <span>
              You are viewing <strong>{player.name}</strong>'s profile. Only the authenticated owner of this profile can modify details in Supabase.
            </span>
          </div>
        )}

        {/* Error / Success Notifications */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Section Navigation Tabs */}
        <div className="flex rounded-xl bg-slate-950/90 p-1 border border-slate-800 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveSection('profile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeSection === 'profile'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('about')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeSection === 'about'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>About</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('weapons')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeSection === 'weapons'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>⚔️</span>
            <span>Weapons ({weapons.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('coding')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeSection === 'coding'
                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Coding Profiles</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('dsa')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeSection === 'dsa'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>DSA & Goals</span>
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSave} className="space-y-4 max-h-[62vh] overflow-y-auto pr-1">
          {/* ================================================================= */}
          {/* SECTION 1: PROFILE (Photo, Name, Nickname, Role)                  */}
          {/* ================================================================= */}
          {activeSection === 'profile' && (
            <div className="space-y-4 animate-fade-in">
              {/* Avatar Live Card */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row items-center gap-4">
                <div className="relative group flex-shrink-0">
                  <PlayerAvatar
                    player={{ ...player, avatar: avatarPreview }}
                    size="xl"
                    showRing={true}
                  />
                </div>

                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <div className="text-xs font-mono uppercase text-slate-400 font-bold">Profile Photo</div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    className="hidden"
                  />
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{avatarPreview ? 'Replace Photo' : 'Upload Photo'}</span>
                    </button>

                    {avatarPreview && (
                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Revert to Initial</span>
                      </button>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    JPG, PNG, WebP up to 5MB. Stored securely in Supabase Storage.
                  </div>
                </div>
              </div>

              {/* Name & Nickname Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="DEV"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-bold"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-mono font-bold text-slate-400 uppercase">
                      Nickname / Gaming Title
                    </label>
                    <span className="text-[10px] font-mono text-slate-500">{nickname.length}/35</span>
                  </div>
                  <input
                    type="text"
                    maxLength={35}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder='e.g. "The Compiler" or "Bug Slayer"'
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 font-bold"
                  />
                </div>
              </div>

              {/* Gladiator Role (Read-Only) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase">
                    Gladiator Role / Tagline
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                    <Lock className="w-3 h-3 text-slate-500" />
                    Tournament Assigned (Read-Only)
                  </span>
                </div>
                <div className="w-full py-2 px-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 font-semibold flex items-center justify-between">
                  <span>{player.role || 'DSA Contender'}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    System Assigned
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* SECTION 2: ABOUT (Bio, College, Branch, Year, Location)           */}
          {/* ================================================================= */}
          {activeSection === 'about' && (
            <div className="space-y-3.5 animate-fade-in">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase">
                    Gladiator Bio
                  </label>
                  <span className="text-[10px] font-mono text-slate-500">{bio.length}/300</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={300}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share a short introduction, coding philosophy, or tournament motto..."
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    College / Institution
                  </label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. IIT Bombay / Stanford University"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Branch / Department
                  </label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="e.g. Computer Science & Engineering"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Year of Study / Status
                  </label>
                  <input
                    type="text"
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    placeholder="e.g. 3rd Year / Pre-final / Graduate"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Location (Optional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bengaluru, India"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* SECTION 3: ⚔️ WEAPONS (Languages & Tools)                         */}
          {/* ================================================================= */}
          {activeSection === 'weapons' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  ⚔️ Select Your Weapons of Choice
                </label>
                <p className="text-xs text-slate-500 mb-3">
                  Click to equip/unequip languages & tools. These appear as verified arsenal badges on your profile.
                </p>

                {/* Standard Languages Badges */}
                <div className="flex flex-wrap gap-2">
                  {STANDARD_LANGUAGES.map((lang) => {
                    const isSelected = weapons.includes(lang);
                    return (
                      <button
                        type="button"
                        key={lang}
                        onClick={() => toggleWeapon(lang)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-cyan-200 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                            : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {isSelected ? `⚔️ ${lang}` : `+ ${lang}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Weapon / Tool Addition */}
              <div className="pt-2 border-t border-slate-800">
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  Add Custom Tool or Framework
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customWeaponInput}
                    onChange={(e) => setCustomWeaponInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomWeapon();
                      }
                    }}
                    placeholder="e.g. PyTorch, Docker, Neovim, Haskell..."
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomWeapon}
                    className="px-4 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Equip</span>
                  </button>
                </div>
              </div>

              {/* Currently Equipped Weapons Tray */}
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-[11px] font-mono uppercase text-slate-400 font-bold mb-2">
                  Currently Equipped Arsenal ({weapons.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {weapons.map((w) => (
                    <span
                      key={w}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300 font-semibold"
                    >
                      <span>{w}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveWeapon(w)}
                        className="text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* SECTION 4: CODING PROFILES (GitHub, LeetCode, Codeforces, etc.)    */}
          {/* ================================================================= */}
          {activeSection === 'coding' && (
            <div className="space-y-3.5 animate-fade-in">
              <p className="text-xs text-slate-400">
                Enter your platform handles. Valid usernames will generate clickable, direct links on your profile card.
              </p>

              {/* LeetCode */}
              <div>
                <label className="block text-xs font-mono font-bold text-amber-400 uppercase mb-1 flex items-center gap-1.5">
                  <span>🟡 LeetCode Username</span>
                  {leetcodeUsername && (
                    <a
                      href={`https://leetcode.com/u/${leetcodeUsername.trim()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    leetcode.com/u/
                  </span>
                  <input
                    type="text"
                    value={leetcodeUsername}
                    onChange={(e) => setLeetcodeUsername(e.target.value)}
                    placeholder="username"
                    className="w-full pl-32 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              {/* GitHub */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase mb-1 flex items-center gap-1.5">
                  <span>🐙 GitHub Username</span>
                  {githubUsername && (
                    <a
                      href={`https://github.com/${githubUsername.trim()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    github.com/
                  </span>
                  <input
                    type="text"
                    value={githubUsername}
                    onChange={(e) => setGithubUsername(e.target.value)}
                    placeholder="username"
                    className="w-full pl-24 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-slate-300 font-mono"
                  />
                </div>
              </div>

              {/* Codeforces */}
              <div>
                <label className="block text-xs font-mono font-bold text-blue-400 uppercase mb-1 flex items-center gap-1.5">
                  <span>🔷 Codeforces Handle</span>
                  {codeforcesUsername && (
                    <a
                      href={`https://codeforces.com/profile/${codeforcesUsername.trim()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    codeforces.com/profile/
                  </span>
                  <input
                    type="text"
                    value={codeforcesUsername}
                    onChange={(e) => setCodeforcesUsername(e.target.value)}
                    placeholder="handle"
                    className="w-full pl-44 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-400 font-mono"
                  />
                </div>
              </div>

              {/* CodeChef */}
              <div>
                <label className="block text-xs font-mono font-bold text-amber-600 uppercase mb-1 flex items-center gap-1.5">
                  <span>🍳 CodeChef Username</span>
                  {codechefUsername && (
                    <a
                      href={`https://www.codechef.com/users/${codechefUsername.trim()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    codechef.com/users/
                  </span>
                  <input
                    type="text"
                    value={codechefUsername}
                    onChange={(e) => setCodechefUsername(e.target.value)}
                    placeholder="username"
                    className="w-full pl-36 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-600 font-mono"
                  />
                </div>
              </div>

              {/* HackerRank */}
              <div>
                <label className="block text-xs font-mono font-bold text-emerald-400 uppercase mb-1 flex items-center gap-1.5">
                  <span>🟢 HackerRank Username</span>
                  {hackerrankUsername && (
                    <a
                      href={`https://www.hackerrank.com/profile/${hackerrankUsername.trim()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    hackerrank.com/profile/
                  </span>
                  <input
                    type="text"
                    value={hackerrankUsername}
                    onChange={(e) => setHackerrankUsername(e.target.value)}
                    placeholder="username"
                    className="w-full pl-40 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* SECTION 5: DSA FOCUS & GOALS                                      */}
          {/* ================================================================= */}
          {activeSection === 'dsa' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Experience Level
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
                  >
                    <option value="">Select Level...</option>
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                    Favorite Language
                  </label>
                  <input
                    type="text"
                    value={favoriteLanguage}
                    onChange={(e) => setFavoriteLanguage(e.target.value)}
                    placeholder="e.g. C++20 / Python 3.12"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  Favorite DSA Topic
                </label>
                <input
                  type="text"
                  list="dsa-topics-list"
                  value={favoriteTopic}
                  onChange={(e) => setFavoriteTopic(e.target.value)}
                  placeholder="e.g. Dynamic Programming or Graphs"
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 font-semibold"
                />
                <datalist id="dsa-topics-list">
                  {POPULAR_DSA_TOPICS.map((topic) => (
                    <option key={topic} value={topic} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                  Current DSA Mission / Goal
                </label>
                <input
                  type="text"
                  value={dsaGoal}
                  onChange={(e) => setDsaGoal(e.target.value)}
                  placeholder="e.g. Finish all 474 Striver A2Z problems & win this week's tournament!"
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-cyan-300 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}

          {/* Footer Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={handleResetForm}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Changes</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-glow-green hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <span>SAVING...</span>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
};
