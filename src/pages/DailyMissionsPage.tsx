import React, { useState } from 'react';
import {
  CheckSquare,
  Play,
  CheckCircle2,
  Clock,
  Zap,
  Sparkles,
  Lock,
  Filter,
  Search,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { Goal, Mission, QuestDifficulty, QuestStatus } from '../types';

interface DailyMissionsPageProps {
  goal: Goal | null;
  onOpenQuestDetail: (mission: Mission, milestoneTitle?: string) => void;
  onStartQuest: (missionId: string) => void;
  onCompleteQuest: (missionId: string) => void;
  onCreateNewGoal: () => void;
}

export const DailyMissionsPage: React.FC<DailyMissionsPageProps> = ({
  goal,
  onOpenQuestDetail,
  onStartQuest,
  onCompleteQuest,
  onCreateNewGoal,
}) => {
  const [filter, setFilter] = useState<'all' | 'available' | 'in_progress' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!goal) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400 mx-auto">
          <CheckSquare className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white">No Active Daily Quests</h2>
        <p className="text-sm text-slate-400">
          Create a goal to generate your tactical daily mission checklist.
        </p>
        <button
          onClick={onCreateNewGoal}
          className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 shadow-lg cursor-pointer"
        >
          Create Goal
        </button>
      </div>
    );
  }

  // Flatten all missions with their parent milestone title
  const allMissionsWithMilestone: { mission: Mission; milestoneTitle: string; phaseOrder: number }[] = [];
  goal.milestones.forEach((m) => {
    m.missions.forEach((mis) => {
      allMissionsWithMilestone.push({
        mission: mis,
        milestoneTitle: m.title,
        phaseOrder: m.order,
      });
    });
  });

  // Filter missions
  const filteredMissions = allMissionsWithMilestone.filter(({ mission }) => {
    if (filter === 'available' && mission.status !== 'available') return false;
    if (filter === 'in_progress' && mission.status !== 'in_progress') return false;
    if (filter === 'completed' && mission.status !== 'completed') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = mission.title.toLowerCase().includes(q);
      const matchDesc = mission.description.toLowerCase().includes(q);
      return matchTitle || matchDesc;
    }

    return true;
  });

  const getDifficultyBadge = (diff: QuestDifficulty) => {
    switch (diff) {
      case 'Easy':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Medium':
        return 'text-teal-400 bg-teal-500/10 border-teal-500/30';
      case 'Hard':
        return 'text-violet-400 bg-violet-500/10 border-violet-500/30';
      case 'Epic':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Daily Missions
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Bite-sized tactical objectives designed for your {goal.dailyMinutes}-minute daily session.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs overflow-x-auto">
          {[
            { id: 'all', label: 'All Quests' },
            { id: 'available', label: 'Available' },
            { id: 'in_progress', label: 'In Progress' },
            { id: 'completed', label: 'Completed' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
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

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search mission title or keyword..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-teal-400"
        />
      </div>

      {/* Mission Cards Grid */}
      {filteredMissions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMissions.map(({ mission, milestoneTitle, phaseOrder }) => {
            const isCompleted = mission.status === 'completed';
            const isInProgress = mission.status === 'in_progress';
            const isAvailable = mission.status === 'available';
            const isLocked = mission.status === 'locked';

            return (
              <div
                key={mission.id}
                onClick={() => onOpenQuestDetail(mission, milestoneTitle)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isCompleted
                    ? 'bg-slate-900/80 border-emerald-500/40'
                    : isInProgress
                    ? 'bg-slate-900 border-violet-500/70 shadow-lg shadow-violet-900/20 ring-1 ring-violet-500/30'
                    : isAvailable
                    ? 'bg-slate-900/90 border-teal-500/30 hover:border-teal-400'
                    : 'bg-slate-900/40 border-slate-800 opacity-60'
                }`}
              >
                <div>
                  {/* Top metadata */}
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate max-w-[140px]">
                      Phase {phaseOrder} • {milestoneTitle}
                    </span>
                    <div>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Done
                        </span>
                      )}
                      {isInProgress && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/20 text-violet-300 animate-pulse">
                          <Play className="w-3 h-3 fill-violet-300" /> Active
                        </span>
                      )}
                      {isAvailable && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-teal-300">
                          <Sparkles className="w-3 h-3" /> Ready
                        </span>
                      )}
                      {isLocked && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400">
                          <Lock className="w-3 h-3" /> Locked
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {mission.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {mission.description}
                  </p>

                  {/* Checklist instruction snippets */}
                  {mission.instructions && mission.instructions.length > 0 && (
                    <div className="space-y-1.5 mb-4">
                      {mission.instructions.slice(0, 2).map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-[11px] text-slate-300 line-clamp-1"
                        >
                          <span className="text-teal-400 font-bold">•</span>
                          <span className="truncate">{step}</span>
                        </div>
                      ))}
                      {mission.instructions.length > 2 && (
                        <span className="text-[10px] text-slate-500">
                          +{mission.instructions.length - 2} more action steps...
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer metrics & actions */}
                <div className="pt-3 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      {mission.estimatedMinutes} mins
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-medium border ${getDifficultyBadge(
                        mission.difficulty
                      )}`}
                    >
                      {mission.difficulty}
                    </span>
                    <span className="font-bold text-amber-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                      +{mission.xpReward} XP
                    </span>
                  </div>

                  <div className="pt-1">
                    {isAvailable && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartQuest(mission.id);
                        }}
                        className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>Start Quest</span>
                      </button>
                    )}
                    {isInProgress && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuestDetail(mission, milestoneTitle);
                        }}
                        className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Complete & Claim XP</span>
                      </button>
                    )}
                    {isCompleted && (
                      <div className="text-center text-[11px] text-emerald-400 font-semibold py-1">
                        Completed • +{mission.xpReward} XP
                      </div>
                    )}
                    {isLocked && (
                      <div className="text-center text-[11px] text-slate-500 py-1">
                        Complete previous quests first
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
          <CheckSquare className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No Missions Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            No quests match the selected filter or search term. Try switching to "All Quests".
          </p>
        </div>
      )}
    </div>
  );
};
