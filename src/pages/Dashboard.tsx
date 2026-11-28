import React from 'react';
import {
  Trophy,
  Flame,
  Zap,
  Clock,
  ArrowRight,
  Play,
  CheckCircle2,
  Sparkles,
  Map,
  Bot,
  Target,
  PlusCircle,
  Award
} from 'lucide-react';
import { Goal, Mission, PageId, UserProfile } from '../types';
import { getLevelInfo } from '../lib/gamification';

interface DashboardProps {
  profile: UserProfile;
  goals: Goal[];
  activeGoal: Goal | null;
  onNavigate: (page: PageId) => void;
  onOpenQuestDetail: (mission: Mission, milestoneTitle?: string) => void;
  onStartQuest: (missionId: string) => void;
  onCompleteQuest: (missionId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  goals,
  activeGoal,
  onNavigate,
  onOpenQuestDetail,
  onStartQuest,
  onCompleteQuest,
}) => {
  const levelInfo = getLevelInfo(profile.xp);

  // Calculate active goal progress
  const allMissionsInActiveGoal: { mission: Mission; milestoneTitle: string }[] = [];
  if (activeGoal) {
    activeGoal.milestones.forEach((m) => {
      m.missions.forEach((mis) => {
        allMissionsInActiveGoal.push({ mission: mis, milestoneTitle: m.title });
      });
    });
  }

  const completedCount = allMissionsInActiveGoal.filter(
    (item) => profile.completedQuestIds.includes(item.mission.id) || item.mission.status === 'completed'
  ).length;

  const totalCount = allMissionsInActiveGoal.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Next available or in-progress missions
  const pendingMissions = allMissionsInActiveGoal.filter(
    (item) => item.mission.status === 'in_progress' || item.mission.status === 'available'
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Top Welcome / Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, {profile.name}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
              {profile.title}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Every daily mission conquered brings you closer to your true potential.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('coach')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-violet-500 hover:text-white transition-all flex items-center gap-2"
          >
            <Bot className="w-4 h-4 text-violet-400" />
            <span>Consult Coach</span>
          </button>
          <button
            onClick={() => onNavigate('quest-map')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-lg shadow-violet-600/20 transition-all flex items-center gap-2"
          >
            <Map className="w-4 h-4" />
            <span>Quest Roadmap</span>
          </button>
        </div>
      </div>

      {/* Gamification Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Level Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Adventurer Rank</span>
            <div className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            Level {levelInfo.level}
          </div>
          <div className="text-xs font-medium text-teal-300 truncate mt-0.5">
            {levelInfo.title}
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Progress</span>
              <span>{levelInfo.progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-400 to-violet-500 rounded-full transition-all duration-500"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Experience Points Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Total Experience</span>
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">
            {profile.xp}{' '}
            <span className="text-sm font-semibold text-slate-400">XP</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            +{levelInfo.xpNeeded} XP to Level {levelInfo.level + 1}
          </div>
          <div className="mt-3 text-[11px] text-slate-500">
            Earned from completed quests & badges
          </div>
        </div>

        {/* Streak Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Daily Streak</span>
            <div className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Flame className="w-4 h-4 fill-orange-400" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {profile.streak}{' '}
            <span className="text-sm font-semibold text-orange-400">Days</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            Active streak momentum
          </div>
          <div className="mt-3 text-[11px] text-slate-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Active today</span>
          </div>
        </div>

        {/* Quests Finished Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Quests Conquered</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {profile.completedQuestIds.length}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            ~{profile.totalMinutesSpent} total minutes spent
          </div>
          <div className="mt-3 text-[11px] text-slate-500">
            {profile.unlockedAchievementIds.length} badges unlocked
          </div>
        </div>
      </div>

      {/* Active Goal Hero Card */}
      {activeGoal ? (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-violet-500/30 shadow-xl shadow-violet-950/30 relative">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/15 text-teal-300 border border-teal-500/30">
                  {activeGoal.category}
                </span>
                <span className="text-xs text-slate-400">
                  Target: {new Date(activeGoal.targetDate).toLocaleDateString()}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-400">
                  {activeGoal.weeklyHours}h/week ({activeGoal.dailyMinutes}m/day)
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeGoal.title}
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                {activeGoal.aiSummary || activeGoal.desiredOutcome}
              </p>

              {/* Progress Summary */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                  <span className="font-semibold text-slate-200">
                    Roadmap Completion: {completedCount} of {totalCount} Quests Finished
                  </span>
                  <span className="font-bold text-teal-400">{progressPercent}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 via-indigo-500 to-teal-400 rounded-full transition-all duration-700"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-row lg:flex-col items-center justify-end gap-3 flex-shrink-0">
              <button
                onClick={() => onNavigate('quest-map')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-md shadow-violet-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Map className="w-4 h-4" />
                <span>Open Quest Map</span>
              </button>
              <button
                onClick={() => onNavigate('daily-missions')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Mission Cards</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
          <Target className="w-12 h-12 text-teal-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">No Active Goal Set</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            You have not declared an active adventure goal yet. Let AI break down your dream into missions!
          </p>
          <button
            onClick={() => onNavigate('create-goal')}
            className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-teal-500 shadow-lg flex items-center gap-2 mx-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create a Goal</span>
          </button>
        </div>
      )}

      {/* Today's Up Next Missions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white">
              Up Next In Your Adventure
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
              {pendingMissions.length} Available
            </span>
          </div>

          <button
            onClick={() => onNavigate('daily-missions')}
            className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors"
          >
            <span>View All Missions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {pendingMissions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingMissions.slice(0, 3).map(({ mission, milestoneTitle }) => (
              <div
                key={mission.id}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all space-y-3 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider truncate max-w-[150px]">
                      {milestoneTitle}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        mission.status === 'in_progress'
                          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30 animate-pulse'
                          : 'bg-teal-500/10 text-teal-300 border border-teal-500/20'
                      }`}
                    >
                      {mission.status === 'in_progress' ? 'In Progress' : 'Available'}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors line-clamp-1">
                    {mission.title}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {mission.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      {mission.estimatedMinutes} mins
                    </span>
                    <span className="font-bold text-amber-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                      +{mission.xpReward} XP
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenQuestDetail(mission, milestoneTitle)}
                      className="flex-1 py-2 px-3 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors text-center"
                    >
                      Inspect Brief
                    </button>
                    {mission.status === 'in_progress' ? (
                      <button
                        onClick={() => onOpenQuestDetail(mission, milestoneTitle)}
                        className="py-2 px-3.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Complete</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onStartQuest(mission.id)}
                        className="py-2 px-3.5 rounded-xl text-xs font-bold text-white bg-teal-500 hover:bg-teal-400 transition-colors flex items-center gap-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Start</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-white">All Pending Quests Conquered!</h4>
            <p className="text-xs text-slate-400 mt-1">
              You have completed every mission in this goal. Forge your next adventure or review analytics.
            </p>
          </div>
        )}
      </div>

      {/* Coach Quick Assistance Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-950/40 to-slate-900 border border-violet-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-teal-300 flex-shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              AI Quest Coach: Ready to Assist
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Facing cognitive resistance or need to break down your next task? The Guildmaster is on standby.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('coach')}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-500 shadow-md shadow-violet-600/20 transition-all flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
        >
          <span>Chat With Coach</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
