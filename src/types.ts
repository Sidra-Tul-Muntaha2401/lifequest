export type GoalCategory =
  | 'Learning'
  | 'Career'
  | 'Health'
  | 'Fitness'
  | 'Productivity'
  | 'Personal Growth'
  | 'Other';

export type ExperienceLevel = 'Beginner' | 'Novice' | 'Intermediate' | 'Advanced';

export type QuestDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Epic';

export type QuestStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface GoalFormData {
  title: string;
  category: GoalCategory;
  experienceLevel: ExperienceLevel;
  desiredOutcome: string;
  targetDate: string;
  weeklyHours: number;
  dailyMinutes: number;
  challenges?: string;
}

export interface Mission {
  id: string;
  milestoneId: string;
  title: string;
  description: string;
  instructions: string[];
  estimatedMinutes: number;
  difficulty: QuestDifficulty;
  completionCriteria: string;
  xpReward: number;
  status: QuestStatus;
  startedAt?: string;
  completedAt?: string;
  reflection?: string;
  resources?: string[];
  order: number;
}

export interface Milestone {
  id: string;
  goalId: string;
  order: number;
  title: string;
  description: string;
  targetWeek: number;
  missions: Mission[];
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  category: GoalCategory;
  experienceLevel: ExperienceLevel;
  desiredOutcome: string;
  targetDate: string;
  weeklyHours: number;
  dailyMinutes: number;
  challenges?: string;
  createdAt: string;
  isAIGenerated: boolean;
  aiSummary: string;
  estimatedTotalWeeks: number;
  milestones: Milestone[];
  status: 'active' | 'completed' | 'archived';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: 'Trophy' | 'Flame' | 'Zap' | 'Target' | 'Compass' | 'Crown' | 'Shield' | 'Sparkles' | 'Star' | 'Sword' | 'BookOpen';
  category: 'milestone' | 'streak' | 'xp' | 'completion' | 'special';
  xpBonus: number;
  unlockedAt?: string;
  progress: number; // 0 to 100
  currentVal: number;
  targetVal: number;
  conditionText: string;
}

export interface UserSettings {
  soundEnabled: boolean;
  dailyReminderTime: string;
  theme: 'dark' | 'light';
}

export interface UserProfile {
  name: string;
  avatar: 'ranger' | 'mage' | 'warrior' | 'cyber-monk' | 'alchemist' | 'astronomer';
  title: string;
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  activeDays: string[]; // YYYY-MM-DD
  completedQuestIds: string[];
  unlockedAchievementIds: string[];
  activeMissionIds: string[];
  totalMinutesSpent: number;
  settings: UserSettings;
}

export interface CoachMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedActions?: { label: string; actionType: string; payload?: any }[];
}

export type PageId =
  | 'landing'
  | 'dashboard'
  | 'create-goal'
  | 'quest-map'
  | 'daily-missions'
  | 'achievements'
  | 'analytics'
  | 'coach'
  | 'settings';
