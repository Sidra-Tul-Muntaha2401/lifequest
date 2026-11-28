import React from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Star, Sparkles, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { Achievement } from '../types';
import { LevelInfo } from '../lib/gamification';

interface CelebrationModalProps {
  type: 'level_up' | 'achievement' | 'goal_complete';
  levelInfo?: LevelInfo;
  achievement?: Achievement;
  goalTitle?: string;
  onClose: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  type,
  levelInfo,
  achievement,
  goalTitle,
  onClose,
}) => {
  React.useEffect(() => {
    // Fire festive confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#8B5CF6', '#06B6D4', '#F59E0B', '#10B981', '#EC4899'],
      });
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950/80 border border-violet-500/30 shadow-2xl shadow-violet-900/40 text-center text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'level_up' && levelInfo && (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 mb-5 rounded-2xl bg-gradient-to-tr from-violet-600 to-teal-400 shadow-lg shadow-violet-500/30 ring-4 ring-violet-400/20">
              <Sparkles className="w-10 h-10 text-white animate-pulse" />
            </div>
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
              Rank Ascension
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
              Level {levelInfo.level} Reached!
            </h2>
            <p className="text-teal-300 font-medium text-lg mb-4">
              "{levelInfo.title}"
            </p>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Your dedication has forged new capability. Every quest completed compounds into unstoppable real-world momentum.
            </p>

            <div className="p-4 mb-6 rounded-xl bg-slate-800/60 border border-slate-700/60 text-left space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Total XP Earned:</span>
                <span className="font-bold text-amber-400">{levelInfo.currentXp} XP</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Next Milestone Rank:</span>
                <span className="font-bold text-teal-400">Level {levelInfo.level + 1} ({levelInfo.xpNeeded} XP needed)</span>
              </div>
            </div>
          </>
        )}

        {type === 'achievement' && achievement && (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 mb-5 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 shadow-lg shadow-amber-500/30 ring-4 ring-amber-400/20">
              <Trophy className="w-10 h-10 text-white animate-bounce" />
            </div>
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Achievement Unlocked
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight">
              {achievement.title}
            </h2>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              {achievement.description}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-semibold">
              <Star className="w-4 h-4 fill-amber-400" />
              +{achievement.xpBonus} Bonus XP Claimed
            </div>
          </>
        )}

        {type === 'goal_complete' && (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 mb-5 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-400/20">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Grand Victory
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight">
              Goal Fully Conquered!
            </h2>
            <p className="text-teal-300 font-medium text-base mb-2">
              "{goalTitle}"
            </p>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              You have completed every single milestone and mission in this quest adventure. You took an abstract goal and brought it into tangible reality.
            </p>
          </>
        )}

        <button
          onClick={onClose}
          className="w-full py-3 px-5 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 transition-all flex items-center justify-center gap-2"
        >
          <span>Continue Adventure</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
