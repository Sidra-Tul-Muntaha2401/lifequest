import React, { useState, useEffect } from 'react';
import {
  Achievement,
  Goal,
  Mission,
  PageId,
  UserProfile
} from './types';
import {
  loadGoals,
  saveGoals,
  getActiveGoalId,
  setActiveGoalId,
  loadUserProfile,
  saveUserProfile,
  loadAchievements,
  saveAchievements,
  getDefaultSampleGoal,
  resetAllStorage
} from './lib/storage';
import {
  evaluateAchievements,
  getLevelInfo,
  playChime,
  updateStreakOnActivity
} from './lib/gamification';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { QuestDetailModal } from './components/QuestDetailModal';
import { CelebrationModal } from './components/CelebrationModal';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { CreateGoalPage } from './pages/CreateGoalPage';
import { QuestMapPage } from './pages/QuestMapPage';
import { DailyMissionsPage } from './pages/DailyMissionsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CoachPage } from './pages/CoachPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [goals, setGoals] = useState<Goal[]>(() => loadGoals());
  const [activeGoalId, setActiveGoalIdState] = useState<string>(() => getActiveGoalId());
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile());
  const [achievements, setAchievements] = useState<Achievement[]>(() => loadAchievements());

  // Server API Key Status
  const [hasServerApiKey, setHasServerApiKey] = useState<boolean>(false);

  // Modals & Navigation
  const [activeQuestModal, setActiveQuestModal] = useState<{
    mission: Mission;
    milestoneTitle?: string;
  } | null>(null);

  const [celebration, setCelebration] = useState<{
    type: 'level_up' | 'achievement' | 'goal_complete';
    levelInfo?: any;
    achievement?: Achievement;
    goalTitle?: string;
  } | null>(null);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check server status on mount
  useEffect(() => {
    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => {
        setHasServerApiKey(Boolean(data.hasApiKey));
      })
      .catch(() => {
        setHasServerApiKey(false);
      });
  }, []);

  // Sync active goal
  const activeGoal = goals.find((g) => g.id === activeGoalId) || goals[0] || null;

  const handleSelectGoal = (id: string) => {
    setActiveGoalIdState(id);
    setActiveGoalId(id);
  };

  // Start a quest
  const handleStartQuest = (missionId: string) => {
    let missionTitle = '';
    const updatedGoals = goals.map((g) => {
      const updatedMilestones = g.milestones.map((m) => {
        const updatedMissions = m.missions.map((mis) => {
          if (mis.id === missionId) {
            missionTitle = mis.title;
            return {
              ...mis,
              status: 'in_progress' as const,
              startedAt: new Date().toISOString(),
            };
          }
          return mis;
        });
        return { ...m, missions: updatedMissions };
      });
      return { ...g, milestones: updatedMilestones };
    });

    setGoals(updatedGoals);
    saveGoals(updatedGoals);

    if (profile.settings.soundEnabled) {
      playChime('quest_complete');
    }
  };

  // Complete a quest with deterministic XP award and achievement evaluation
  const handleCompleteQuest = (missionId: string, reflection?: string) => {
    // Check if already completed to prevent duplicate XP awards
    if (profile.completedQuestIds.includes(missionId)) {
      return;
    }

    let missionRewardXp = 0;
    let missionDuration = 30;
    let goalCompletedTitle: string | null = null;

    const updatedGoals = goals.map((g) => {
      let allMilestonesDone = true;

      const updatedMilestones = g.milestones.map((m) => {
        let allMissionsDone = true;

        const updatedMissions = m.missions.map((mis, misIdx) => {
          if (mis.id === missionId) {
            missionRewardXp = mis.xpReward;
            missionDuration = mis.estimatedMinutes;
            return {
              ...mis,
              status: 'completed' as const,
              completedAt: new Date().toISOString(),
              reflection: reflection || mis.reflection,
            };
          }

          if (mis.status !== 'completed') {
            allMissionsDone = false;
          }
          return mis;
        });

        // If this milestone just had a quest completed, unlock the next quest in sequence
        for (let i = 0; i < updatedMissions.length; i++) {
          if (updatedMissions[i].status === 'completed' && updatedMissions[i + 1] && updatedMissions[i + 1].status === 'locked') {
            updatedMissions[i + 1] = {
              ...updatedMissions[i + 1],
              status: 'available',
            };
          }
        }

        const milestoneIsDone = updatedMissions.every((mis) => mis.status === 'completed');
        if (!milestoneIsDone) {
          allMilestonesDone = false;
        }

        return {
          ...m,
          missions: updatedMissions,
          completed: milestoneIsDone,
        };
      });

      // If a milestone is completed, unlock the first mission of the next milestone!
      for (let j = 0; j < updatedMilestones.length; j++) {
        if (updatedMilestones[j].completed && updatedMilestones[j + 1]) {
          if (updatedMilestones[j + 1].missions[0] && updatedMilestones[j + 1].missions[0].status === 'locked') {
            updatedMilestones[j + 1].missions[0] = {
              ...updatedMilestones[j + 1].missions[0],
              status: 'available',
            };
          }
        }
      }

      if (allMilestonesDone && g.milestones.length > 0 && g.id === activeGoal?.id) {
        goalCompletedTitle = g.title;
      }

      return {
        ...g,
        milestones: updatedMilestones,
        status: allMilestonesDone ? ('completed' as const) : g.status,
      };
    });

    // Update goals
    setGoals(updatedGoals);
    saveGoals(updatedGoals);

    // Update Profile state with streak and deterministic XP
    const prevLevel = profile.level;
    const profileWithStreak = updateStreakOnActivity(profile);

    const newCompletedIds = [...profile.completedQuestIds, missionId];
    const newTotalMinutes = profile.totalMinutesSpent + missionDuration;
    const newXp = profile.xp + missionRewardXp;

    const levelInfo = getLevelInfo(newXp);

    const interimProfile: UserProfile = {
      ...profileWithStreak,
      completedQuestIds: newCompletedIds,
      totalMinutesSpent: newTotalMinutes,
      xp: newXp,
      level: levelInfo.level,
      title: levelInfo.title,
    };

    // Evaluate Achievements
    const { updatedProfile, updatedAchievements, newlyUnlocked } = evaluateAchievements(
      interimProfile,
      updatedGoals,
      achievements
    );

    setProfile(updatedProfile);
    saveUserProfile(updatedProfile);

    setAchievements(updatedAchievements);
    saveAchievements(updatedAchievements);

    // Trigger celebration effects
    if (updatedProfile.level > prevLevel) {
      if (updatedProfile.settings.soundEnabled) playChime('level_up');
      setCelebration({
        type: 'level_up',
        levelInfo: getLevelInfo(updatedProfile.xp),
      });
    } else if (newlyUnlocked.length > 0) {
      if (updatedProfile.settings.soundEnabled) playChime('achievement');
      setCelebration({
        type: 'achievement',
        achievement: newlyUnlocked[0],
      });
    } else if (goalCompletedTitle) {
      if (updatedProfile.settings.soundEnabled) playChime('level_up');
      setCelebration({
        type: 'goal_complete',
        goalTitle: goalCompletedTitle,
      });
    } else {
      if (updatedProfile.settings.soundEnabled) playChime('quest_complete');
    }
  };

  const handleGoalCreated = (newGoal: Goal) => {
    const updatedGoals = [newGoal, ...goals];
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
    handleSelectGoal(newGoal.id);
    setCurrentPage('quest-map');
  };

  const handleLoadSampleGoal = () => {
    const sample = getDefaultSampleGoal();
    const updatedGoals = [sample, ...goals.filter((g) => g.id !== sample.id)];
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
    handleSelectGoal(sample.id);
    setCurrentPage('quest-map');
  };

  const handleResetData = () => {
    resetAllStorage();
    const defaultSample = getDefaultSampleGoal();
    const defaultProf = loadUserProfile();
    const defaultAchs = loadAchievements();

    setGoals([defaultSample]);
    saveGoals([defaultSample]);
    handleSelectGoal(defaultSample.id);
    setProfile(defaultProf);
    setAchievements(defaultAchs);
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-teal-500/30 selection:text-teal-200">
      {/* Top Navigation */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        profile={profile}
        goals={goals}
        activeGoal={activeGoal}
        onSelectGoal={handleSelectGoal}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      {/* Main App Layout */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          setMobileOpen={setMobileMenuOpen}
        />

        {/* Content Viewport */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
          {currentPage === 'landing' && (
            <LandingPage
              onStartAdventure={() => setCurrentPage('create-goal')}
              onExploreDashboard={() => setCurrentPage('dashboard')}
            />
          )}

          {currentPage === 'dashboard' && (
            <Dashboard
              profile={profile}
              goals={goals}
              activeGoal={activeGoal}
              onNavigate={(page) => setCurrentPage(page)}
              onOpenQuestDetail={(mis, milestoneTitle) =>
                setActiveQuestModal({ mission: mis, milestoneTitle })
              }
              onStartQuest={handleStartQuest}
              onCompleteQuest={(id) => handleCompleteQuest(id)}
            />
          )}

          {currentPage === 'create-goal' && (
            <CreateGoalPage
              onGoalCreated={handleGoalCreated}
              onCancel={() => setCurrentPage('dashboard')}
              hasServerApiKey={hasServerApiKey}
            />
          )}

          {currentPage === 'quest-map' && (
            <QuestMapPage
              goal={activeGoal}
              onOpenQuestDetail={(mis, milestoneTitle) =>
                setActiveQuestModal({ mission: mis, milestoneTitle })
              }
              onStartQuest={handleStartQuest}
              onCompleteQuest={(id) => handleCompleteQuest(id)}
              onCreateNewGoal={() => setCurrentPage('create-goal')}
            />
          )}

          {currentPage === 'daily-missions' && (
            <DailyMissionsPage
              goal={activeGoal}
              onOpenQuestDetail={(mis, milestoneTitle) =>
                setActiveQuestModal({ mission: mis, milestoneTitle })
              }
              onStartQuest={handleStartQuest}
              onCompleteQuest={(id) => handleCompleteQuest(id)}
              onCreateNewGoal={() => setCurrentPage('create-goal')}
            />
          )}

          {currentPage === 'achievements' && (
            <AchievementsPage
              achievements={achievements}
              profile={profile}
            />
          )}

          {currentPage === 'analytics' && (
            <AnalyticsPage
              profile={profile}
              goals={goals}
              achievements={achievements}
            />
          )}

          {currentPage === 'coach' && (
            <CoachPage
              profile={profile}
              activeGoal={activeGoal}
              hasServerApiKey={hasServerApiKey}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage
              profile={profile}
              onUpdateProfile={(p) => {
                setProfile(p);
                saveUserProfile(p);
              }}
              onResetData={handleResetData}
              onLoadSampleGoal={handleLoadSampleGoal}
              hasServerApiKey={hasServerApiKey}
            />
          )}
        </main>
      </div>

      {/* Quest Detail Modal */}
      {activeQuestModal && (
        <QuestDetailModal
          mission={activeQuestModal.mission}
          milestoneTitle={activeQuestModal.milestoneTitle}
          onClose={() => setActiveQuestModal(null)}
          onStartQuest={handleStartQuest}
          onCompleteQuest={(id, reflection) => handleCompleteQuest(id, reflection)}
        />
      )}

      {/* Level Up / Achievement Celebration Modal */}
      {celebration && (
        <CelebrationModal
          type={celebration.type}
          levelInfo={celebration.levelInfo}
          achievement={celebration.achievement}
          goalTitle={celebration.goalTitle}
          onClose={() => setCelebration(null)}
        />
      )}
    </div>
  );
}

export default App;
