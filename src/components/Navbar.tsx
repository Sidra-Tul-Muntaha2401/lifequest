import React from 'react';
import {
  Compass,
  Flame,
  PlusCircle,
  Menu,
  ChevronDown,
  Sparkles,
  Zap
} from 'lucide-react';
import { Goal, PageId, UserProfile } from '../types';
import { getLevelInfo } from '../lib/gamification';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  profile: UserProfile;
  goals: Goal[];
  activeGoal: Goal | null;
  onSelectGoal: (goalId: string) => void;
  onToggleMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  profile,
  goals,
  activeGoal,
  onSelectGoal,
  onToggleMobileMenu,
}) => {
  const [goalDropdownOpen, setGoalDropdownOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const levelInfo = getLevelInfo(profile.xp);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setGoalDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={() => setCurrentPage('dashboard')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-teal-400 flex items-center justify-center shadow-lg shadow-violet-600/30 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white group-hover:text-teal-300 transition-colors">
                  LifeQuest
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                Turn Goals Into Adventures
              </p>
            </div>
          </button>
        </div>

        {/* Center: Active Goal Quick Switcher */}
        {activeGoal && (
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setGoalDropdownOpen(!goalDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 text-xs text-slate-200 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-slate-400">Quest:</span>
              <span className="font-semibold text-white max-w-[200px] truncate">
                {activeGoal.title}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {goalDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-fade-in text-xs">
                <div className="px-2 py-1.5 font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                  Your Active Adventures
                </div>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {goals.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        onSelectGoal(g.id);
                        setGoalDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between transition-colors ${
                        g.id === activeGoal.id
                          ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{g.title}</span>
                      <span className="text-[10px] text-slate-500 capitalize">{g.category}</span>
                    </button>
                  ))}
                </div>
                <div className="pt-2 mt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      setGoalDropdownOpen(false);
                      setCurrentPage('create-goal');
                    }}
                    className="w-full py-1.5 px-2 rounded-lg text-teal-400 hover:bg-teal-500/10 flex items-center gap-2 font-medium transition-colors"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Forge New Goal Quest</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Right HUD: Streaks, Level, XP */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Streak Indicator */}
          <div
            title={`Active streak: ${profile.streak} consecutive day${profile.streak === 1 ? '' : 's'}`}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold"
          >
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>{profile.streak}d</span>
          </div>

          {/* Level & XP HUD Capsule */}
          <div
            onClick={() => setCurrentPage('analytics')}
            className="flex items-center gap-2.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all"
            title={`Total: ${profile.xp} XP • Next level in ${levelInfo.xpNeeded} XP`}
          >
            <div className="flex flex-col items-start text-right">
              <div className="flex items-center gap-1 text-xs">
                <span className="font-extrabold text-teal-400">Lv.{levelInfo.level}</span>
                <span className="text-[10px] text-slate-400 hidden sm:inline truncate max-w-[80px]">
                  {levelInfo.title}
                </span>
              </div>
              <div className="w-16 sm:w-20 h-1.5 rounded-full bg-slate-800 overflow-hidden mt-0.5">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-teal-400 rounded-full transition-all duration-500"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-violet-600 to-teal-400 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
              <Zap className="w-3 h-3 fill-white" />
            </div>
          </div>

          {/* New Goal Quick Action */}
          <button
            onClick={() => setCurrentPage('create-goal')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-md shadow-violet-600/20 transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>New Goal</span>
          </button>
        </div>
      </div>
    </header>
  );
};
