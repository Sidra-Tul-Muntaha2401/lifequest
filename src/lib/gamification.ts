import { Achievement, Goal, UserProfile } from '../types';

export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  currentLevelBaseXp: number;
  nextLevelXp: number;
  progressPercent: number;
  xpNeeded: number;
}

export const LEVEL_THRESHOLDS: { level: number; threshold: number; title: string }[] = [
  { level: 1, threshold: 0, title: 'Novice Explorer' },
  { level: 2, threshold: 150, title: 'Scout of the Realm' },
  { level: 3, threshold: 350, title: 'Steadfast Pathfinder' },
  { level: 4, threshold: 650, title: 'Quest Runner' },
  { level: 5, threshold: 1050, title: 'Veteran Adventurer' },
  { level: 6, threshold: 1550, title: 'Master Strategist' },
  { level: 7, threshold: 2200, title: 'Realm Champion' },
  { level: 8, threshold: 3000, title: 'Grandmaster Hero' },
  { level: 9, threshold: 4000, title: 'Mythic Vanguard' },
  { level: 10, threshold: 5200, title: 'Ascendant Legend' },
];

export function getLevelInfo(xp: number): LevelInfo {
  let level = 1;
  let title = LEVEL_THRESHOLDS[0].title;
  let currentLevelBaseXp = 0;
  let nextLevelXp = LEVEL_THRESHOLDS[1].threshold;

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i].threshold) {
      level = LEVEL_THRESHOLDS[i].level;
      title = LEVEL_THRESHOLDS[i].title;
      currentLevelBaseXp = LEVEL_THRESHOLDS[i].threshold;
      nextLevelXp = LEVEL_THRESHOLDS[i + 1] ? LEVEL_THRESHOLDS[i + 1].threshold : currentLevelBaseXp + 1500;
    } else {
      break;
    }
  }

  const range = nextLevelXp - currentLevelBaseXp;
  const currentInRange = Math.max(0, xp - currentLevelBaseXp);
  const progressPercent = Math.min(100, Math.round((currentInRange / range) * 100));
  const xpNeeded = Math.max(0, nextLevelXp - xp);

  return {
    level,
    title,
    currentXp: xp,
    currentLevelBaseXp,
    nextLevelXp,
    progressPercent,
    xpNeeded,
  };
}

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_quest',
    title: 'First Quest Completed',
    description: 'Finish your very first mission on your quest roadmap.',
    icon: 'Sword',
    category: 'completion',
    xpBonus: 50,
    progress: 0,
    currentVal: 0,
    targetVal: 1,
    conditionText: 'Complete 1 mission',
  },
  {
    id: 'three_day_streak',
    title: 'Three-Day Streak',
    description: 'Maintain consistency by completing quest tasks 3 days in a row.',
    icon: 'Flame',
    category: 'streak',
    xpBonus: 100,
    progress: 0,
    currentVal: 0,
    targetVal: 3,
    conditionText: 'Active 3 consecutive days',
  },
  {
    id: 'seven_missions',
    title: 'Seven Missions Completed',
    description: 'Build unstoppable momentum with 7 completed quests.',
    icon: 'Zap',
    category: 'completion',
    xpBonus: 150,
    progress: 0,
    currentVal: 0,
    targetVal: 7,
    conditionText: 'Complete 7 missions',
  },
  {
    id: 'first_milestone',
    title: 'First Milestone Reached',
    description: 'Conquer every mission inside a primary goal milestone.',
    icon: 'Target',
    category: 'milestone',
    xpBonus: 200,
    progress: 0,
    currentVal: 0,
    targetVal: 1,
    conditionText: 'Complete 1 full milestone',
  },
  {
    id: 'goal_completed',
    title: 'Goal Completed',
    description: 'Successfully complete all milestones in an entire goal adventure.',
    icon: 'Crown',
    category: 'milestone',
    xpBonus: 500,
    progress: 0,
    currentVal: 0,
    targetVal: 1,
    conditionText: 'Complete an entire goal',
  },
  {
    id: 'deep_focus',
    title: 'Iron Will & Focus',
    description: 'Spend at least 120 total minutes engaged in focused missions.',
    icon: 'Shield',
    category: 'special',
    xpBonus: 120,
    progress: 0,
    currentVal: 0,
    targetVal: 120,
    conditionText: 'Log 120 minutes of quest work',
  },
  {
    id: 'level_three',
    title: 'Steadfast Pathfinder',
    description: 'Level up your adventurer rank to Level 3 or higher.',
    icon: 'Compass',
    category: 'xp',
    xpBonus: 150,
    progress: 0,
    currentVal: 0,
    targetVal: 3,
    conditionText: 'Reach Level 3',
  },
  {
    id: 'xp_500',
    title: 'XP Veteran',
    description: 'Gather over 500 total adventure experience points.',
    icon: 'Sparkles',
    category: 'xp',
    xpBonus: 100,
    progress: 0,
    currentVal: 0,
    targetVal: 500,
    conditionText: 'Earn 500 XP',
  },
];

export function updateStreakOnActivity(profile: UserProfile): UserProfile {
  const today = new Date().toISOString().split('T')[0];
  const activeDaysSet = new Set(profile.activeDays || []);
  activeDaysSet.add(today);
  const activeDays = Array.from(activeDaysSet).sort();

  let streak = profile.streak;

  if (profile.lastActiveDate === today) {
    // Already logged today
    return {
      ...profile,
      activeDays,
    };
  }

  if (!profile.lastActiveDate) {
    streak = 1;
  } else {
    const lastDate = new Date(profile.lastActiveDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      streak = 1; // streak reset
    }
  }

  return {
    ...profile,
    streak,
    lastActiveDate: today,
    activeDays,
  };
}

export function evaluateAchievements(
  profile: UserProfile,
  goals: Goal[],
  currentAchievements: Achievement[] = INITIAL_ACHIEVEMENTS
): { updatedProfile: UserProfile; updatedAchievements: Achievement[]; newlyUnlocked: Achievement[] } {
  const completedMissionsCount = profile.completedQuestIds.length;
  const totalMinutes = profile.totalMinutesSpent;
  const currentLevel = profile.level;
  const totalXp = profile.xp;
  const currentStreak = profile.streak;

  let completedMilestonesCount = 0;
  let completedGoalsCount = 0;

  goals.forEach((g) => {
    let allMilestonesDone = g.milestones.length > 0;
    g.milestones.forEach((m) => {
      const allMissionsDone = m.missions.length > 0 && m.missions.every((mis) => profile.completedQuestIds.includes(mis.id));
      if (allMissionsDone) {
        completedMilestonesCount++;
      } else {
        allMilestonesDone = false;
      }
    });
    if (allMilestonesDone && g.milestones.length > 0) {
      completedGoalsCount++;
    }
  });

  const unlockedIds = new Set(profile.unlockedAchievementIds || []);
  const newlyUnlocked: Achievement[] = [];
  let bonusXpToAdd = 0;

  const updatedAchievements = currentAchievements.map((ach) => {
    let currentVal = 0;
    let targetVal = ach.targetVal;

    switch (ach.id) {
      case 'first_quest':
        currentVal = completedMissionsCount;
        break;
      case 'three_day_streak':
        currentVal = currentStreak;
        break;
      case 'seven_missions':
        currentVal = completedMissionsCount;
        break;
      case 'first_milestone':
        currentVal = completedMilestonesCount;
        break;
      case 'goal_completed':
        currentVal = completedGoalsCount;
        break;
      case 'deep_focus':
        currentVal = totalMinutes;
        break;
      case 'level_three':
        currentVal = currentLevel;
        break;
      case 'xp_500':
        currentVal = totalXp;
        break;
      default:
        currentVal = ach.currentVal;
    }

    const progress = Math.min(100, Math.round((currentVal / targetVal) * 100));
    const isNowUnlocked = currentVal >= targetVal;

    if (isNowUnlocked && !unlockedIds.has(ach.id)) {
      unlockedIds.add(ach.id);
      bonusXpToAdd += ach.xpBonus;
      const unlockedAch: Achievement = {
        ...ach,
        currentVal,
        progress: 100,
        unlockedAt: new Date().toISOString(),
      };
      newlyUnlocked.push(unlockedAch);
      return unlockedAch;
    }

    return {
      ...ach,
      currentVal,
      progress,
      unlockedAt: unlockedIds.has(ach.id) ? ach.unlockedAt || new Date().toISOString() : undefined,
    };
  });

  const finalXp = profile.xp + bonusXpToAdd;
  const levelInfo = getLevelInfo(finalXp);

  const updatedProfile: UserProfile = {
    ...profile,
    xp: finalXp,
    level: levelInfo.level,
    title: levelInfo.title,
    unlockedAchievementIds: Array.from(unlockedIds),
  };

  return {
    updatedProfile,
    updatedAchievements,
    newlyUnlocked,
  };
}

// Web Audio sound synthesizer for satisfying quest completion & level-ups
export function playChime(type: 'quest_complete' | 'level_up' | 'achievement') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === 'quest_complete') {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.36);
      });
    } else if (type === 'level_up') {
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51]; // A4, C#5, E5, A5, C#6, E6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.09);
        osc.stop(ctx.currentTime + i * 0.09 + 0.52);
      });
    } else if (type === 'achievement') {
      const notes = [587.33, 739.99, 880, 1174.66]; // D5, F#5, A5, D6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.14, ctx.currentTime + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.07 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.07);
        osc.stop(ctx.currentTime + i * 0.07 + 0.42);
      });
    }
  } catch {
    // Ignore audio errors on unsupported environments
  }
}
