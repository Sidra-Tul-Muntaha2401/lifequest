import React, { useState } from 'react';
import {
  Map,
  CheckCircle2,
  Lock,
  Play,
  Sparkles,
  Clock,
  Zap,
  Target,
  ArrowRight,
  Shield,
  Layers,
  Award,
  ChevronDown,
  Info
} from 'lucide-react';
import { Goal, Milestone, Mission, QuestDifficulty, QuestStatus } from '../types';

interface QuestMapPageProps {
  goal: Goal | null;
  onOpenQuestDetail: (mission: Mission, milestoneTitle?: string) => void;
  onStartQuest: (missionId: string) => void;
  onCompleteQuest: (missionId: string) => void;
  onCreateNewGoal: () => void;
}

export const QuestMapPage: React.FC<QuestMapPageProps> = ({
  goal,
  onOpenQuestDetail,
  onStartQuest,
  onCompleteQuest,
  onCreateNewGoal,
}) => {
  const [selectedMilestoneIdx, setSelectedMilestoneIdx] = useState<number | 'all'>('all');

  if (!goal) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400 mx-auto">
          <Map className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white">No Quest Roadmap Active</h2>
        <p className="text-sm text-slate-400">
          Create an adventure goal to generate your visual roadmap of connected quest nodes.
        </p>
        <button
          onClick={onCreateNewGoal}
          className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 shadow-lg cursor-pointer"
        >
          Forge Your First Goal
        </button>
      </div>
    );
  }

  const milestonesToShow =
    selectedMilestoneIdx === 'all'
      ? goal.milestones
      : [goal.milestones[selectedMilestoneIdx as number]];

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
      {/* Header & Goal Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Quest Roadmap: {goal.title}
            </h1>
          </div>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {goal.aiSummary || goal.desiredOutcome}
          </p>
        </div>

        {/* Milestone Phase Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setSelectedMilestoneIdx('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedMilestoneIdx === 'all'
                ? 'bg-gradient-to-r from-violet-600 to-teal-500 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Milestones
          </button>
          {goal.milestones.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setSelectedMilestoneIdx(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedMilestoneIdx === idx
                  ? 'bg-gradient-to-r from-violet-600 to-teal-500 text-white shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Phase {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
            <span>Completed Quest</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-violet-400 animate-pulse shadow-sm shadow-violet-400/50" />
            <span>In Progress</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-teal-400 shadow-sm shadow-teal-400/50" />
            <span>Ready / Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-700" />
            <span>Locked (Prerequisite)</span>
          </div>
        </div>

        <div className="text-slate-400 text-[11px] flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-teal-400" />
          <span>Click any node to inspect briefing, launch, or claim XP</span>
        </div>
      </div>

      {/* Visual Roadmap Sequence */}
      <div className="space-y-12">
        {milestonesToShow.map((milestone, mIdx) => {
          const completedCount = milestone.missions.filter(
            (m) => m.status === 'completed'
          ).length;
          const isMilestoneDone =
            milestone.missions.length > 0 &&
            completedCount === milestone.missions.length;

          return (
            <div
              key={milestone.id}
              className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 shadow-xl relative overflow-hidden"
            >
              {/* Milestone Phase Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-800">
                <div className="flex items-start sm:items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                      isMilestoneDone
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                    }`}
                  >
                    {isMilestoneDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      `P${milestone.order}`
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Week {milestone.targetWeek} Target
                      </span>
                      {isMilestoneDone && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                          Milestone Conquered
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {milestone.title}
                    </h3>
                  </div>
                </div>

                <div className="text-xs text-slate-400 font-medium">
                  {completedCount} of {milestone.missions.length} Missions Finished
                </div>
              </div>

              {/* Connected Roadmap Trail (Responsive Layout: Vertical with connecting line on mobile, interactive cards on desktop) */}
              <div className="relative">
                {/* Connecting Line */}
                <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 -translate-y-1/2 bg-slate-800 -z-0" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                  {milestone.missions.map((mission, misIdx) => {
                    const isCompleted = mission.status === 'completed';
                    const isInProgress = mission.status === 'in_progress';
                    const isAvailable = mission.status === 'available';
                    const isLocked = mission.status === 'locked';

                    return (
                      <div
                        key={mission.id}
                        onClick={() => onOpenQuestDetail(mission, milestone.title)}
                        className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative group flex flex-col justify-between ${
                          isCompleted
                            ? 'bg-slate-900/90 border-emerald-500/50 hover:border-emerald-400 shadow-md shadow-emerald-950/20'
                            : isInProgress
                            ? 'bg-slate-900/95 border-violet-500/70 shadow-xl shadow-violet-900/30 ring-2 ring-violet-500/20 scale-[1.02]'
                            : isAvailable
                            ? 'bg-slate-900/80 border-teal-500/40 hover:border-teal-400 shadow-lg shadow-teal-950/10 hover:scale-[1.01]'
                            : 'bg-slate-900/40 border-slate-800/80 opacity-70 hover:opacity-90'
                        }`}
                      >
                        {/* Node Status Badge & Node Number */}
                        <div>
                          <div className="flex items-center justify-between text-xs mb-3">
                            <span className="font-bold text-[11px] text-slate-400">
                              Quest {misIdx + 1}
                            </span>
                            <div>
                              {isCompleted && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Done
                                </span>
                              )}
                              {isInProgress && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30 animate-pulse">
                                  <Play className="w-3 h-3 fill-violet-300" /> Active
                                </span>
                              )}
                              {isAvailable && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                                  <Sparkles className="w-3 h-3" /> Ready
                                </span>
                              )}
                              {isLocked && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700">
                                  <Lock className="w-3 h-3" /> Locked
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Quest Title */}
                          <h4
                            className={`text-base font-bold mb-2 transition-colors ${
                              isCompleted
                                ? 'text-slate-100 group-hover:text-emerald-300'
                                : isInProgress
                                ? 'text-white group-hover:text-violet-300'
                                : isAvailable
                                ? 'text-white group-hover:text-teal-300'
                                : 'text-slate-400'
                            }`}
                          >
                            {mission.title}
                          </h4>

                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                            {mission.description}
                          </p>
                        </div>

                        {/* Footer Info */}
                        <div className="pt-3 border-t border-slate-800/80 space-y-3">
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span className="flex items-center gap-1 text-slate-300">
                              <Clock className="w-3.5 h-3.5 text-teal-400" />
                              {mission.estimatedMinutes}m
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

                          {/* Quick Interactive Button */}
                          <div className="pt-1">
                            {isAvailable && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onStartQuest(mission.id);
                                }}
                                className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 shadow-md flex items-center justify-center gap-1.5"
                              >
                                <Play className="w-3 h-3 fill-white" />
                                <span>Start Quest</span>
                              </button>
                            )}
                            {isInProgress && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenQuestDetail(mission, milestone.title);
                                }}
                                className="w-full py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-md flex items-center justify-center gap-1.5"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Complete & Earn XP</span>
                              </button>
                            )}
                            {isCompleted && (
                              <div className="text-center text-[11px] text-emerald-400 font-semibold py-1">
                                Claimed +{mission.xpReward} XP
                              </div>
                            )}
                            {isLocked && (
                              <div className="text-center text-[11px] text-slate-500 py-1">
                                Complete previous quests to unlock
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
