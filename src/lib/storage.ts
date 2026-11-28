import { Achievement, CoachMessage, Goal, UserProfile } from '../types';
import { INITIAL_ACHIEVEMENTS } from './gamification';
import { generateRealisticQuestPlan } from './questPlanGenerator';

const STORAGE_KEYS = {
  GOALS: 'lifequest_goals_v1',
  ACTIVE_GOAL_ID: 'lifequest_active_goal_id_v1',
  USER_PROFILE: 'lifequest_user_profile_v1',
  ACHIEVEMENTS: 'lifequest_achievements_v1',
  COACH_MESSAGES: 'lifequest_coach_messages_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Hunter',
  avatar: 'cyber-monk',
  title: 'Novice Explorer',
  xp: 75,
  level: 1,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  activeDays: [new Date().toISOString().split('T')[0]],
  completedQuestIds: [],
  unlockedAchievementIds: [],
  activeMissionIds: [],
  totalMinutesSpent: 30,
  settings: {
    soundEnabled: true,
    dailyReminderTime: '09:00',
    theme: 'dark',
  },
};

export function getDefaultSampleGoal(): Goal {
  const generated = generateRealisticQuestPlan({
    title: 'Master Full-Stack TypeScript & AI Architecture',
    category: 'Career',
    experienceLevel: 'Intermediate',
    desiredOutcome: 'Architect and deploy production-grade full-stack web applications with autonomous AI capabilities',
    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    weeklyHours: 8,
    dailyMinutes: 45,
    challenges: 'Balancing full-time commitments with continuous consistency',
  });

  const sampleGoal: Goal = {
    ...generated,
    id: 'sample_goal_101',
    createdAt: new Date().toISOString(),
    isAIGenerated: true,
    aiSummary:
      'A structured 3-phase journey turning complex full-stack engineering and Gemini AI patterns into bite-sized daily quests, fortified with strict typing, clean state, and production readiness.',
  };

  // Set the first mission as in_progress so the user has immediate context
  if (sampleGoal.milestones[0]?.missions[0]) {
    sampleGoal.milestones[0].missions[0].status = 'in_progress';
    sampleGoal.milestones[0].missions[0].startedAt = new Date().toISOString();
  }
  // And the second mission as available
  if (sampleGoal.milestones[0]?.missions[1]) {
    sampleGoal.milestones[0].missions[1].status = 'available';
  }

  return sampleGoal;
}

export function loadGoals(): Goal[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GOALS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to parse stored goals:', err);
  }
  // Initialize default sample goal
  const defaultGoal = getDefaultSampleGoal();
  saveGoals([defaultGoal]);
  setActiveGoalId(defaultGoal.id);
  return [defaultGoal];
}

export function saveGoals(goals: Goal[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  } catch (err) {
    console.error('Failed to save goals to LocalStorage:', err);
  }
}

export function getActiveGoalId(): string {
  try {
    const id = localStorage.getItem(STORAGE_KEYS.ACTIVE_GOAL_ID);
    if (id) return id;
  } catch {
    // ignore
  }
  return 'sample_goal_101';
}

export function setActiveGoalId(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_GOAL_ID, id);
  } catch {
    // ignore
  }
}

export function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_PROFILE, ...parsed };
    }
  } catch (err) {
    console.warn('Failed to parse user profile:', err);
  }
  saveUserProfile(DEFAULT_PROFILE);
  return DEFAULT_PROFILE;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save profile:', err);
  }
}

export function loadAchievements(): Achievement[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to parse achievements:', err);
  }
  saveAchievements(INITIAL_ACHIEVEMENTS);
  return INITIAL_ACHIEVEMENTS;
}

export function saveAchievements(achievements: Achievement[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  } catch (err) {
    console.error('Failed to save achievements:', err);
  }
}

export function loadCoachMessages(): CoachMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COACH_MESSAGES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }

  const welcomeMessage: CoachMessage = {
    id: 'coach_init_1',
    role: 'assistant',
    content:
      "Greetings, Adventurer! I am your LifeQuest AI Coach. Whether you are facing cognitive resistance, need to break a daunting milestone into 15-minute micro-steps, or missed yesterday's task, I'm here with tactical, non-judgmental guidance. How can I help you level up today?",
    timestamp: new Date().toISOString(),
    suggestedActions: [
      { label: 'Explain my next available quest', actionType: 'explain_next' },
      { label: 'Break a hard task into micro-steps', actionType: 'break_down' },
      { label: 'I feel overwhelmed / missed a day', actionType: 'recover' },
      { label: 'Suggest time adjustment for today', actionType: 'adjust_time' },
    ],
  };

  saveCoachMessages([welcomeMessage]);
  return [welcomeMessage];
}

export function saveCoachMessages(messages: CoachMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COACH_MESSAGES, JSON.stringify(messages));
  } catch (err) {
    console.error('Failed to save coach messages:', err);
  }
}

export function resetAllStorage(): void {
  localStorage.removeItem(STORAGE_KEYS.GOALS);
  localStorage.removeItem(STORAGE_KEYS.ACTIVE_GOAL_ID);
  localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
  localStorage.removeItem(STORAGE_KEYS.ACHIEVEMENTS);
  localStorage.removeItem(STORAGE_KEYS.COACH_MESSAGES);
}

export function exportBackupJson(): string {
  const data = {
    goals: loadGoals(),
    activeGoalId: getActiveGoalId(),
    profile: loadUserProfile(),
    achievements: loadAchievements(),
    coachMessages: loadCoachMessages(),
    exportedAt: new Date().toISOString(),
    appVersion: '1.0.0',
  };
  return JSON.stringify(data, null, 2);
}

export function importBackupJson(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    if (data.goals && Array.isArray(data.goals)) {
      saveGoals(data.goals);
    }
    if (data.activeGoalId) {
      setActiveGoalId(data.activeGoalId);
    }
    if (data.profile) {
      saveUserProfile(data.profile);
    }
    if (data.achievements) {
      saveAchievements(data.achievements);
    }
    if (data.coachMessages) {
      saveCoachMessages(data.coachMessages);
    }
    return true;
  } catch (e) {
    console.error('Invalid backup JSON:', e);
    return false;
  }
}
