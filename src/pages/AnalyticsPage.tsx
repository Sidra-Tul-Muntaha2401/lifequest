import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Zap,
  Flame,
  Target,
  Trophy,
  Calendar,
  Layers,
  Sparkles,
  Award
} from 'lucide-react';
import { Achievement, Goal, Mission, UserProfile } from '../types';
import { getLevelInfo } from '../lib/gamification';

interface AnalyticsPageProps {
  profile: UserProfile;
  goals: Goal[];
  achievements: Achievement[];
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  profile,
  goals,
  achievements,
}) => {
  const levelInfo = getLevelInfo(profile.xp);

  // Aggregate stats from actual goals
  let totalMissionsAcrossGoals = 0;
  let totalMilestonesAcrossGoals = 0;
  let completedMilestonesAcrossGoals = 0;
  const completedMissionsList: { mission: Mission; milestoneTitle: string; goalTitle: string }[] = [];

  goals.forEach((g) => {
    totalMilestonesAcrossGoals += g.milestones.length;
    g.milestones.forEach((m) => {
      totalMissionsAcrossGoals += m.missions.length;
      const allDoneInMilestone =
        m.missions.length > 0 &&
        m.missions.every((mis) => profile.completedQuestIds.includes(mis.id) || mis.status === 'completed');

      if (allDoneInMilestone) {
        completedMilestonesAcrossGoals++;
      }

      m.missions.forEach((mis) => {
        if (profile.completedQuestIds.includes(mis.id) || mis.status === 'completed') {
          completedMissionsList.push({
            mission: mis,
            milestoneTitle: m.title,
            goalTitle: g.title,
          });
        }
      });
    });
  });

  const milestoneCompletionPct =
    totalMilestonesAcrossGoals > 0
      ? Math.round((completedMilestonesAcrossGoals / totalMilestonesAcrossGoals) * 100)
      : 0;

  const missionCompletionPct =
    totalMissionsAcrossGoals > 0
      ? Math.round((completedMissionsList.length / totalMissionsAcrossGoals) * 100)
      : 0;

  // 7-day activity calculation from profile.activeDays
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();
  const past7Days: { dayLabel: string; dateStr: string; isActive: boolean }[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = daysOfWeek[(d.getDay() + 6) % 7]; // Convert Sunday 0 to index 6
    const isActive = profile.activeDays?.includes(dateStr) || false;
    past7Days.push({ dayLabel, dateStr, isActive });
  }

  // Calculate active goals by category
  const categoryCounts: Record<string, number> = {};
  goals.forEach((g) => {
    categoryCounts[g.category] = (categoryCounts[g.category] || 0) + 1;
  });

  // Recent unlocked achievements
  const unlockedAchievements = achievements.filter((a) =>
    profile.unlockedAchievementIds.includes(a.id)
  );

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Progress & Analytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Measurable empirical data derived directly from your completed quests and habits.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Completed Missions</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">
            {profile.completedQuestIds.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {missionCompletionPct}% of total roadmap quests
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Total Time Invested</span>
            <Clock className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-teal-300">
            {profile.totalMinutesSpent}{' '}
            <span className="text-sm font-semibold text-slate-400">mins</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {(profile.totalMinutesSpent / 60).toFixed(1)} focused quest hours
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Level & XP Stash</span>
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">
            Level {levelInfo.level}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {profile.xp} total XP accumulated
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Active Streak</span>
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-orange-400">
            {profile.streak} Days
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {profile.activeDays?.length || 1} lifetime active days
          </div>
        </div>
      </div>

      {/* 7-Day Activity & Consistency Heatmap */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-400" />
              7-Day Activity & Quest Consistency
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Visual log of daily active engagement across the current week.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-3 h-3 rounded bg-teal-400 shadow-sm shadow-teal-400/50" />
            <span className="text-slate-300">Active Quest Day</span>
            <span className="w-3 h-3 rounded bg-slate-800 ml-2" />
            <span className="text-slate-500">Rest Day</span>
          </div>
        </div>

        {/* 7-Day Pillars */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-4">
          {past7Days.map((d, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div
                className={`w-full h-24 sm:h-32 rounded-xl flex items-end justify-center p-2 transition-all ${
                  d.isActive
                    ? 'bg-gradient-to-t from-teal-500/30 to-violet-500/40 border border-teal-500/40 shadow-lg shadow-teal-950/20'
                    : 'bg-slate-800/40 border border-slate-800'
                }`}
              >
                {d.isActive ? (
                  <div className="w-full h-full rounded-lg bg-gradient-to-t from-teal-400 to-violet-500 flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-600 font-medium mb-1">
                    -
                  </div>
                )}
              </div>
              <span className="text-xs font-semibold text-slate-300">
                {d.dayLabel}
              </span>
              <span className="text-[10px] text-slate-500">
                {d.dateStr.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Section: Milestone Progress & Goal Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Milestone Completion Breakdown */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-violet-400" />
            Milestone Progress Rate
          </h3>
          <p className="text-xs text-slate-400">
            Total primary phases fully conquered across all registered adventures.
          </p>

          <div className="pt-2">
            <div className="flex justify-between text-xs text-slate-300 mb-2">
              <span>Milestones Conquered</span>
              <span className="font-bold text-teal-400">
                {completedMilestonesAcrossGoals} / {totalMilestonesAcrossGoals} ({milestoneCompletionPct}%)
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-600 via-teal-400 to-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${milestoneCompletionPct}%` }}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            {goals.map((g) => {
              const completedInG = g.milestones.filter((m) =>
                m.missions.every((mis) => profile.completedQuestIds.includes(mis.id) || mis.status === 'completed')
              ).length;
              const gPct = g.milestones.length > 0 ? Math.round((completedInG / g.milestones.length) * 100) : 0;

              return (
                <div key={g.id} className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-white truncate max-w-[200px]">
                      {g.title}
                    </span>
                    <span className="text-teal-400 font-bold">{gPct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-teal-400 rounded-full"
                      style={{ width: `${gPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Goal Category Distribution */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-400" />
            Adventure Focus Distribution
          </h3>
          <p className="text-xs text-slate-400">
            Breakdown of your active goals across life disciplines.
          </p>

          <div className="space-y-3 pt-2">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const pct = Math.round((count / (goals.length || 1)) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">{cat}</span>
                    <span className="text-slate-400">{count} Goal{count === 1 ? '' : 's'} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-teal-400 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Log of Recently Conquered Quests */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Recently Conquered Missions Log
        </h3>
        <p className="text-xs text-slate-400">
          Every quest you have completed and claimed XP for in this adventurer profile.
        </p>

        {completedMissionsList.length > 0 ? (
          <div className="space-y-2.5">
            {completedMissionsList.slice(0, 5).map(({ mission, milestoneTitle, goalTitle }, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-bold text-white text-sm">{mission.title}</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    {goalTitle} • {milestoneTitle}
                  </div>
                  {mission.reflection && (
                    <div className="text-emerald-300 italic text-[11px] mt-1">
                      "{mission.reflection}"
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 text-right">
                  <span className="text-slate-400">{mission.estimatedMinutes} mins</span>
                  <span className="font-bold text-amber-400">+{mission.xpReward} XP</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-slate-800/30 text-center text-xs text-slate-400">
            No completed quests recorded yet. Jump to Daily Missions and complete your first quest!
          </div>
        )}
      </div>
    </div>
  );
};
