import React, { useState } from 'react';
import {
  Settings,
  User,
  Volume2,
  VolumeX,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  ShieldAlert,
  Server,
  Bell,
  Sun,
  Moon
} from 'lucide-react';
import { UserProfile } from '../types';
import { exportBackupJson, importBackupJson } from '../lib/storage';
import { playChime } from '../lib/gamification';

interface SettingsPageProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onResetData: () => void;
  onLoadSampleGoal: () => void;
  hasServerApiKey: boolean;
}

const AVATARS: { id: UserProfile['avatar']; label: string; icon: string; title: string }[] = [
  { id: 'cyber-monk', label: 'Cyber Monk', icon: '🧘', title: 'Focus & Meditation' },
  { id: 'ranger', label: 'Ranger', icon: '🏹', title: 'Agility & Exploration' },
  { id: 'mage', label: 'Mage', icon: '🔮', title: 'Deep Knowledge & Code' },
  { id: 'warrior', label: 'Warrior', icon: '⚔️', title: 'Grit & Endurance' },
  { id: 'alchemist', label: 'Alchemist', icon: '🧪', title: 'Habit Transformation' },
  { id: 'astronomer', label: 'Astronomer', icon: '🔭', title: 'Long-term Vision' },
];

export const SettingsPage: React.FC<SettingsPageProps> = ({
  profile,
  onUpdateProfile,
  onResetData,
  onLoadSampleGoal,
  hasServerApiKey,
}) => {
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [soundEnabled, setSoundEnabled] = useState(profile.settings.soundEnabled);
  const [dailyReminderTime, setDailyReminderTime] = useState(profile.settings.dailyReminderTime);
  const [theme, setTheme] = useState(profile.settings.theme);

  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...profile,
      name: name.trim() || 'Adventurer',
      avatar,
      settings: {
        soundEnabled,
        dailyReminderTime,
        theme,
      },
    };
    onUpdateProfile(updated);
    setSavedSuccess(true);
    if (soundEnabled) {
      playChime('quest_complete');
    }
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lifequest-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importBackupJson(content);
      if (success) {
        setImportStatus('Backup successfully restored! Refreshing data...');
        setTimeout(() => {
          window.location.reload();
        }, 1200);
      } else {
        setImportStatus('Failed to parse backup file. Please verify JSON format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Adventurer Settings & System
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Customize your guild identity, sound feedback, backup archives, and inspect backend status.
        </p>
      </div>

      {/* Backend API Integration Status Box */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Server className="w-5 h-5 text-teal-400" />
            <h2 className="text-base font-bold text-white">
              AI Generation Engine Status
            </h2>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border ${
              hasServerApiKey
                ? 'bg-teal-500/10 text-teal-300 border-teal-500/30'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
            }`}
          >
            {hasServerApiKey ? '● Gemini 3.8 Flash Active' : '● Demo Mode (Realistic Fallback)'}
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          {hasServerApiKey
            ? 'The application is securely communicating with the Gemini 3.8 Flash model on the backend server for generating dynamic quest plans and coaching conversations.'
            : 'The application is operating in Demo Mode using our high-fidelity realistic quest generator. All roadmap structures, XP leveling, streak tracking, and coaching interactions are completely interactive and offline-ready.'}
        </p>
      </div>

      {/* Profile & Avatar Form */}
      <form onSubmit={handleSaveProfile} className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-violet-400" />
            <h3 className="text-base font-bold text-white">Guild Identity</h3>
          </div>
          {savedSuccess && (
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" /> Preferences Saved
            </span>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Adventurer Display Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-teal-400 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Select Adventurer Avatar
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {AVATARS.map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setAvatar(av.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  avatar === av.id
                    ? 'bg-violet-600/20 border-violet-500 text-white'
                    : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="text-2xl mb-1">{av.icon}</div>
                <div className="font-semibold text-xs text-white">{av.label}</div>
                <div className="text-[10px] text-slate-400">{av.title}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Preferences: Sound, Reminders */}
        <div className="pt-4 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                {soundEnabled ? <Volume2 className="w-4 h-4 text-teal-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                Chime & Audio Celebrations
              </div>
              <div className="text-xs text-slate-400">
                Synthesizes arpeggio chimes on quest completions and level-ups.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playChime('quest_complete');
              }}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                soundEnabled ? 'bg-teal-500 justify-end' : 'bg-slate-800 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-violet-400" />
                Target Daily Quest Time
              </div>
              <div className="text-xs text-slate-400">
                Scheduled daily focus window.
              </div>
            </div>
            <input
              type="time"
              value={dailyReminderTime}
              onChange={(e) => setDailyReminderTime(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-md transition-all cursor-pointer"
        >
          Save Adventurer Profile
        </button>
      </form>

      {/* Data Management & Backups */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">
          Data Management & LocalStorage
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          All your goals, daily missions, completed quest records, and XP are stored locally on your device in LocalStorage. You can export a full JSON snapshot or import existing data.
        </p>

        {importStatus && (
          <div className="p-3 rounded-xl bg-slate-800 border border-teal-500/30 text-xs text-teal-300">
            {importStatus}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExport}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-750 border border-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-teal-400" />
            <span>Export Backup JSON</span>
          </button>

          <label className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-750 border border-slate-700 flex items-center gap-2 transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-violet-400" />
            <span>Import Backup JSON</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>

          <button
            onClick={onLoadSampleGoal}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-teal-300 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Load Sample Adventure</span>
          </button>
        </div>

        {/* Danger Zone: Reset Data */}
        <div className="pt-6 mt-4 border-t border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-rose-400">Reset All Data</div>
            <div className="text-[11px] text-slate-500">
              Clear all goals, missions, XP, and streak history.
            </div>
          </div>
          {!confirmResetOpen ? (
            <button
              onClick={() => setConfirmResetOpen(true)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 border border-rose-500/30 transition-colors cursor-pointer"
            >
              Reset Data
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setConfirmResetOpen(false)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onResetData();
                  setConfirmResetOpen(false);
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 shadow-md cursor-pointer"
              >
                Confirm Full Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
