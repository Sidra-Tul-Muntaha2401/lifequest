import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Zap,
  Target,
  Crown,
  Shield,
  Compass,
  Sparkles,
  Sword,
  CheckCircle2,
  Lock,
  Star,
  Award
} from 'lucide-react';
import { Achievement, UserProfile } from '../types';

interface AchievementsPageProps {
  achievements: Achievement[];
  profile: UserProfile;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  achievements,
  profile,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const unlockedCount = profile.unlockedAchievementIds.length;
  const totalCount = achievements.length;
  const totalBonusXp = achievements
    .filter((a) => profile.unlockedAchievementIds.includes(a.id))
    .reduce((acc, a) => acc + a.xpBonus, 0);

  const filteredAchievements = achievements.filter((a) => {
    const isUnlocked = profile.unlockedAchievementIds.includes(a.id);
    if (filter === 'unlocked') return isUnlocked;
    if (filter === 'locked') return !isUnlocked;
    return true;
  });

  const getIcon = (iconName: string, isUnlocked: boolean) => {
    const props = {
      className: `w-6 h-6 ${
        isUnlocked ? 'text-amber-400' : 'text-slate-500'
      }`,
    };
    switch (iconName) {
      case 'Sword':
        return <Sword {...props} />;
      case 'Flame':
        return <Flame {...props} className={`w-6 h-6 ${isUnlocked ? 'text-orange-400 fill-orange-400' : 'text-slate-500'}`} />;
      case 'Zap':
        return <Zap {...props} className={`w-6 h-6 ${isUnlocked ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`} />;
      case 'Target':
        return <Target {...props} />;
      case 'Crown':
        return <Crown {...props} className={`w-6 h-6 ${isUnlocked ? 'text-amber-300 fill-amber-400' : 'text-slate-500'}`} />;
      case 'Shield':
        return <Shield {...props} />;
      case 'Compass':
        return <Compass {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      default:
        return <Trophy {...props} />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header & Stats Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Adventurer Achievements
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real badges unlocked by consistent execution, streak preservation, and milestone conquest.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          {[
            { id: 'all', label: `All (${totalCount})` },
            { id: 'unlocked', label: `Claimed (${unlockedCount})` },
            { id: 'locked', label: `In Progress (${totalCount - unlockedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-violet-600 to-teal-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400">Unlocked Badges</div>
            <div className="text-2xl font-black text-white">
              {unlockedCount} / {totalCount}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400">Bonus XP Earned</div>
            <div className="text-2xl font-black text-amber-400">
              +{totalBonusXp} XP
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400">Conquest Rate</div>
            <div className="text-2xl font-black text-teal-400">
              {Math.round((unlockedCount / (totalCount || 1)) * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredAchievements.map((ach) => {
          const isUnlocked = profile.unlockedAchievementIds.includes(ach.id);

          return (
            <div
              key={ach.id}
              className={`p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 border-amber-500/40 shadow-lg shadow-amber-950/20'
                  : 'bg-slate-900/50 border-slate-800 opacity-80'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border ${
                        isUnlocked
                          ? 'bg-amber-500/10 border-amber-500/40 shadow-md shadow-amber-500/10'
                          : 'bg-slate-800 border-slate-700'
                      }`}
                    >
                      {getIcon(ach.icon, isUnlocked)}
                    </div>
                    <div>
                      <h3
                        className={`text-base font-bold tracking-tight ${
                          isUnlocked ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {ach.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {ach.conditionText}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                      isUnlocked
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    <Star className="w-3 h-3 fill-current" />
                    +{ach.xpBonus} XP
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {ach.description}
                </p>
              </div>

              {/* Progress Bar & Status */}
              <div className="pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400">
                    {isUnlocked ? (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Conquered
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                        In Progress
                      </span>
                    )}
                  </span>
                  <span className="font-semibold text-slate-300">
                    {ach.currentVal} / {ach.targetVal} ({ach.progress}%)
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isUnlocked
                        ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                        : 'bg-gradient-to-r from-violet-500 to-teal-400'
                    }`}
                    style={{ width: `${ach.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
