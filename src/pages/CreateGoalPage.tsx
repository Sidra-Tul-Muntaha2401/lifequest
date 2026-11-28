import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Calendar,
  AlertCircle,
  Zap,
  Target,
  Shield,
  Bot,
  Brain,
  Flame,
  Award
} from 'lucide-react';
import {
  ExperienceLevel,
  Goal,
  GoalCategory,
  GoalFormData,
  Milestone,
  PageId
} from '../types';
import { generateRealisticQuestPlan } from '../lib/questPlanGenerator';

interface CreateGoalPageProps {
  onGoalCreated: (newGoal: Goal) => void;
  onCancel: () => void;
  hasServerApiKey: boolean;
}

const CATEGORIES: { id: GoalCategory; label: string; icon: string; description: string }[] = [
  { id: 'Career', label: 'Career', icon: '💼', description: 'Promotions, interviews, job switch, leadership' },
  { id: 'Learning', label: 'Learning', icon: '📚', description: 'Tech stacks, languages, certifications, degrees' },
  { id: 'Fitness', label: 'Fitness', icon: '⚡', description: 'Running, strength, mobility, marathons' },
  { id: 'Health', label: 'Health', icon: '🌿', description: 'Sleep hygiene, clean nutrition, mindfulness' },
  { id: 'Productivity', label: 'Productivity', icon: '⏱️', description: 'Deep work, organization, habit systems' },
  { id: 'Personal Growth', label: 'Personal Growth', icon: '🌱', description: 'Reading, writing, creative arts, discipline' },
  { id: 'Other', label: 'Other', icon: '🎯', description: 'Custom passion projects & life experiments' },
];

const EXPERIENCE_LEVELS: { id: ExperienceLevel; label: string; desc: string }[] = [
  { id: 'Beginner', label: 'Beginner', desc: 'Starting from square one. Need foundational clarity.' },
  { id: 'Novice', label: 'Novice', desc: 'Have explored the basics; looking for consistent structure.' },
  { id: 'Intermediate', label: 'Intermediate', desc: 'Comfortable with fundamentals; ready for serious challenges.' },
  { id: 'Advanced', label: 'Advanced', desc: 'High capability; seeking peak mastery & portfolio capstones.' },
];

export const CreateGoalPage: React.FC<CreateGoalPageProps> = ({
  onGoalCreated,
  onCancel,
  hasServerApiKey,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GoalCategory>('Learning');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Beginner');
  const [desiredOutcome, setDesiredOutcome] = useState('');
  const [targetDate, setTargetDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  });
  const [weeklyHours, setWeeklyHours] = useState(6);
  const [dailyMinutes, setDailyMinutes] = useState(30);
  const [challenges, setChallenges] = useState('');

  // Generation status
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState('');
  const [generatedGoal, setGeneratedGoal] = useState<Goal | null>(null);
  const [isDemoFallbackNotice, setIsDemoFallbackNotice] = useState(!hasServerApiKey);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const errs: Record<string, string> = {};
    if (currentStep === 1) {
      if (!title.trim()) {
        errs.title = 'Please enter a goal title.';
      } else if (title.trim().length < 4) {
        errs.title = 'Goal title should be at least 4 characters long.';
      }
    }
    if (currentStep === 2) {
      if (!desiredOutcome.trim()) {
        errs.desiredOutcome = 'Please describe the tangible outcome you want to achieve.';
      } else if (desiredOutcome.trim().length < 10) {
        errs.desiredOutcome = 'Outcome description should be at least 10 characters.';
      }
    }
    if (currentStep === 3) {
      if (!targetDate) {
        errs.targetDate = 'Please specify a target completion date.';
      }
      if (weeklyHours < 1 || weeklyHours > 40) {
        errs.weeklyHours = 'Weekly hours must be between 1 and 40.';
      }
      if (dailyMinutes < 10 || dailyMinutes > 120) {
        errs.dailyMinutes = 'Daily minutes must be between 10 and 120.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 4) {
        setStep((step + 1) as any);
      }
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((step - 1) as any);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsGenerating(true);
    setErrorMsg(null);

    const formData: GoalFormData = {
      title: title.trim(),
      category,
      experienceLevel,
      desiredOutcome: desiredOutcome.trim(),
      targetDate,
      weeklyHours,
      dailyMinutes,
      challenges: challenges.trim() || undefined,
    };

    setGenerationPhase('Consulting Quest Architect...');

    try {
      const response = await fetch('/api/generate-quest-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await response.json();

      if (json.isDemoFallback || !json.data) {
        // High fidelity realistic fallback generator
        setIsDemoFallbackNotice(true);
        const fallbackPlan = generateRealisticQuestPlan(formData);
        const newGoal: Goal = {
          ...fallbackPlan,
          id: 'goal_' + Date.now(),
          createdAt: new Date().toISOString(),
          isAIGenerated: false,
          aiSummary:
            fallbackPlan.aiSummary ||
            `A calibrated 3-phase journey engineered to guide you from ${experienceLevel} to achieving "${desiredOutcome}".`,
        };
        setGeneratedGoal(newGoal);
      } else {
        // Gemini server generation succeeded
        setIsDemoFallbackNotice(false);
        const aiData = json.data;
        const goalId = 'goal_' + Date.now();

        const milestones: Milestone[] = (aiData.milestones || []).map((m: any, mIdx: number) => {
          const milestoneId = `milestone_${goalId}_${mIdx + 1}`;
          return {
            id: milestoneId,
            goalId,
            order: mIdx + 1,
            title: m.title || `Phase ${mIdx + 1}`,
            description: m.description || '',
            targetWeek: m.targetWeek || mIdx + 1,
            completed: false,
            missions: (m.missions || []).map((mis: any, misIdx: number) => {
              const status = mIdx === 0 && misIdx === 0 ? 'available' : 'locked';
              return {
                id: `mis_${milestoneId}_${misIdx + 1}`,
                milestoneId,
                title: mis.title || `Quest ${misIdx + 1}`,
                description: mis.description || '',
                instructions: Array.isArray(mis.instructions) ? mis.instructions : ['Execute daily task with focus.'],
                estimatedMinutes: mis.estimatedMinutes || dailyMinutes,
                difficulty: mis.difficulty || 'Medium',
                completionCriteria: mis.completionCriteria || 'Complete checklist items.',
                xpReward: mis.xpReward || 75,
                status,
                resources: Array.isArray(mis.resources) ? mis.resources : [],
                order: misIdx + 1,
              };
            }),
          };
        });

        const newGoal: Goal = {
          id: goalId,
          title: formData.title,
          category: formData.category,
          experienceLevel: formData.experienceLevel,
          desiredOutcome: formData.desiredOutcome,
          targetDate: formData.targetDate,
          weeklyHours: formData.weeklyHours,
          dailyMinutes: formData.dailyMinutes,
          challenges: formData.challenges,
          createdAt: new Date().toISOString(),
          isAIGenerated: true,
          aiSummary: aiData.aiSummary || 'A structured adventure quest roadmap generated by Gemini 3.8 Flash.',
          estimatedTotalWeeks: aiData.estimatedTotalWeeks || milestones.length,
          milestones,
          status: 'active',
        };

        setGeneratedGoal(newGoal);
      }
    } catch (err: any) {
      console.warn('Network or generation failure, using realistic generator:', err);
      setIsDemoFallbackNotice(true);
      const fallbackPlan = generateRealisticQuestPlan(formData);
      const newGoal: Goal = {
        ...fallbackPlan,
        id: 'goal_' + Date.now(),
        createdAt: new Date().toISOString(),
        isAIGenerated: false,
      };
      setGeneratedGoal(newGoal);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleConfirmGoal = () => {
    if (generatedGoal) {
      onGoalCreated(generatedGoal);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          <span>Quest Creator Wizard</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Forge a New Adventure Goal
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Tell us where you want to go. Our AI Quest Architect will break down the mountain into step-by-step milestones and daily missions.
        </p>
      </div>

      {/* Progress Stepper */}
      {!generatedGoal && !isGenerating && (
        <div className="mb-8">
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            {[
              { num: 1, label: 'Title & Category' },
              { num: 2, label: 'Experience & Goal' },
              { num: 3, label: 'Time & Schedule' },
              { num: 4, label: 'Challenges & Review' },
            ].map((s) => (
              <div key={s.num} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-all ${
                    step >= s.num
                      ? 'bg-gradient-to-r from-violet-500 to-teal-400'
                      : 'bg-slate-800'
                  }`}
                />
                <span
                  className={`text-[11px] font-medium hidden sm:block ${
                    step === s.num ? 'text-teal-300 font-bold' : 'text-slate-500'
                  }`}
                >
                  Step {s.num}: {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Form Content Area */}
      {!generatedGoal && !isGenerating && (
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
          {/* STEP 1: Title & Category */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  What is the title of your goal?
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Master React 19 & Full-Stack TypeScript, Run a Half Marathon, Write a Tech Book..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors text-sm sm:text-base"
                />
                {errors.title && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Choose Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        category === cat.id
                          ? 'bg-violet-600/20 border-violet-500 text-white shadow-md shadow-violet-900/30'
                          : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="text-xl mb-1">{cat.icon}</div>
                      <div className="font-semibold text-sm">{cat.label}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {cat.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Experience & Desired Outcome */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  What is your current experience level in this area?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setExperienceLevel(lvl.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        experienceLevel === lvl.id
                          ? 'bg-teal-500/15 border-teal-500 text-white'
                          : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="font-semibold text-sm text-teal-300">
                        {lvl.label}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {lvl.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-1">
                  What is your concrete desired outcome?
                </label>
                <p className="text-xs text-slate-400 mb-2">
                  Be as tangible as possible (e.g. "Pass AWS Solutions Architect certification with 85%+", "Build a portfolio app and apply to 10 companies", "Run 10km without stopping").
                </p>
                <textarea
                  value={desiredOutcome}
                  onChange={(e) => setDesiredOutcome(e.target.value)}
                  placeholder="Describe what success looks like when you complete this quest..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors text-sm"
                />
                {errors.desiredOutcome && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.desiredOutcome}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: Time & Schedule */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Target Completion Date
                </label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white focus:outline-none focus:border-teal-400 text-sm"
                />
                {errors.targetDate && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.targetDate}
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-white">
                    Available Hours Per Week
                  </label>
                  <span className="text-sm font-bold text-teal-400">
                    {weeklyHours} hours/week
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  step="1"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
                  className="w-full accent-teal-400 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>2h (Casual pace)</span>
                  <span>10h (Steady sprint)</span>
                  <span>30h (Full immersion)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Preferred Daily Mission Duration
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[15, 30, 45, 60].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDailyMinutes(mins)}
                      className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        dailyMinutes === mins
                          ? 'bg-violet-600/20 border-violet-500 text-white font-bold'
                          : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-sm">{mins}m</div>
                      <div className="text-[10px] text-slate-400">
                        {mins <= 20 ? 'Micro' : mins <= 40 ? 'Optimal' : 'Deep'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Challenges & Review */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-semibold text-white mb-1">
                  Any known obstacles or friction points? (Optional)
                </label>
                <p className="text-xs text-slate-400 mb-2">
                  Tell the AI if you have busy workdays, tend to procrastinate, or experience fatigue in the evenings.
                </p>
                <textarea
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                  placeholder="e.g. Tend to lose motivation around week 2, work long hours on Wednesdays..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 text-sm"
                />
              </div>

              {/* Review Summary Card */}
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2 text-xs">
                <div className="font-bold text-slate-300 uppercase tracking-wider text-[10px] mb-2">
                  Quest Manifest Preview
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Goal:</span>
                  <span className="font-semibold text-white text-right max-w-[250px] truncate">{title}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Category & Experience:</span>
                  <span className="font-semibold text-teal-400">{category} • {experienceLevel}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pacing:</span>
                  <span className="font-semibold text-white">~{weeklyHours}h/wk ({dailyMinutes}m daily tasks)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Deadline:</span>
                  <span className="font-semibold text-white">{targetDate}</span>
                </div>
              </div>

              {/* API Mode Indicator */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/40 border border-slate-700 text-xs text-slate-400">
                <Brain className="w-4 h-4 text-violet-400 flex-shrink-0" />
                <span>
                  {hasServerApiKey ? (
                    <span className="text-teal-300 font-semibold">Gemini 3.8 Flash Online:</span>
                  ) : (
                    <span className="text-amber-400 font-semibold">Realistic Demo Generator Active:</span>
                  )}{' '}
                  {hasServerApiKey
                    ? 'AI will architect custom milestones, daily tasks, and completion criteria.'
                    : 'Structured plan will be calibrated locally with instant offline generation.'}
                </span>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-md shadow-violet-600/20 flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-7 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-lg shadow-violet-600/30 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Adventure Plan</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Loading Screen */}
      {isGenerating && (
        <div className="p-10 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 border-t-teal-400 animate-spin" />
            <div className="absolute inset-2 rounded-full bg-slate-950 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-teal-400 animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white tracking-tight">
              Architecting Your Quest Journey...
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Deconstructing "{title}" into milestones, calculating XP rewards, and preparing your daily mission roadmap.
            </p>
          </div>
        </div>
      )}

      {/* Generated Result Preview */}
      {generatedGoal && !isGenerating && (
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Quest Line Ready For Launch</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {generatedGoal.title}
              </h2>
            </div>

            {isDemoFallbackNotice && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Demo Mode (Realistic Quest Plan)
              </span>
            )}
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {generatedGoal.aiSummary}
          </p>

          {/* Milestones Preview */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Generated Milestone Roadmap ({generatedGoal.milestones.length} Phases)
            </h4>
            <div className="space-y-3">
              {generatedGoal.milestones.map((m, idx) => (
                <div
                  key={m.id}
                  className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-teal-400">
                      Milestone {idx + 1}: {m.title}
                    </span>
                    <span className="text-slate-400">
                      {m.missions.length} Daily Quests
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{m.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.missions.map((mis) => (
                      <span
                        key={mis.id}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300"
                      >
                        {mis.title} (+{mis.xpReward} XP)
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Confirm & Launch */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => setGeneratedGoal(null)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white"
            >
              Modify Inputs
            </button>
            <button
              onClick={handleConfirmGoal}
              className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Accept Quest Line & Begin Adventure</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
