import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Map,
  Shield,
  Zap,
  Bot,
  Trophy,
  CheckCircle2,
  Flame,
  Clock,
  Compass,
  Play,
  Layers,
  ChevronRight
} from 'lucide-react';
import { PageId } from '../types';

interface LandingPageProps {
  onStartAdventure: () => void;
  onExploreDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartAdventure,
  onExploreDashboard,
}) => {
  return (
    <div className="min-h-screen text-slate-100 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-violet-600/20 to-teal-400/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs sm:text-sm font-medium shadow-inner">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>AI-Powered Gamified Goal Mastery</span>
            <span className="text-slate-500">•</span>
            <span className="text-teal-300 font-semibold">Gemini 3.8 Flash Integration</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Turn Your Goals Into{' '}
            <span className="bg-gradient-to-r from-violet-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Your Next Adventure.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Stop drowning in overwhelming checklists. LifeQuest AI converts your career, academic, fitness, and personal goals into interactive milestone maps, bite-sized daily missions, and real deterministic XP.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartAdventure}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>Start Your Adventure</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onExploreDashboard}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl text-base font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Open Live Demo Quest</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Social Proof Mini Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Zero-Fluff Daily Quests</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Deterministic Leveling & Badges</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Adaptive AI Quest Coach</span>
            </div>
          </div>
        </div>

        {/* Visual Sample Quest Map Preview */}
        <div className="mt-16 max-w-5xl mx-auto relative">
          <div className="p-1 rounded-3xl bg-gradient-to-b from-violet-500/30 via-slate-800 to-slate-900 shadow-2xl shadow-violet-950/50">
            <div className="rounded-[22px] bg-slate-950/90 p-5 sm:p-8 backdrop-blur-xl border border-slate-800/80">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-teal-400">
                    <Map className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Sample Quest Line: Master Modern Full-Stack & AI
                    </h3>
                    <p className="text-xs text-slate-400">
                      Phase I to Phase III Roadmap Preview
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/30">
                  <Flame className="w-3.5 h-3.5" /> 3-Day Streak Active
                </div>
              </div>

              {/* Connected Milestone Nodes Visual Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                {/* Node 1 */}
                <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/40 relative overflow-hidden group">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">
                      Phase I • Milestone 1
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                      Conquered
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    TypeScript Sorcery & Architecture
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">
                    Strict mode typing, discriminated unions, and generic abstractions.
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-teal-400" /> 3 Quests
                    </span>
                    <span className="font-bold text-amber-400">+205 XP Claimed</span>
                  </div>
                </div>

                {/* Node 2 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-violet-500/50 shadow-lg shadow-violet-900/20 relative group">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-violet-400 uppercase tracking-wider text-[10px]">
                      Phase II • Milestone 2
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-[10px] font-semibold border border-violet-500/30 animate-pulse">
                      In Progress
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    React 19 & Resilient Client State
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">
                    State synchronization, custom hooks, and optimistic UI transitions.
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-teal-400" /> 1 of 3 Finished
                    </span>
                    <span className="font-bold text-amber-400">+295 XP Total</span>
                  </div>
                </div>

                {/* Node 3 */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 relative">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                      Phase III • Milestone 3
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-[10px] font-semibold border border-slate-700">
                      Locked
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-300 mb-1">
                    Gemini AI Integration & Citadel Deploy
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">
                    Structured tool calling, validation, and zero-downtime production deployment.
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> 2 Final Quests
                    </span>
                    <span className="font-bold text-slate-400">+380 XP Reward</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
            Engineered For Consistency
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Traditional To-Do Lists Fail (And Why LifeQuest Works)
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Long-term goals trigger analysis paralysis. By turning them into progressive, deterministic RPG quests, your brain receives instant dopamine feedback on real milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-violet-500/40 hover:bg-slate-900 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Quest Architect</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Gemini 3.8 Flash deconstructs big vague dreams into calibrated milestones, daily minutes, and measurable victory criteria.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-teal-500/40 hover:bg-slate-900 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <Map className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Visual Milestone Map</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Inspect your adventure path visually. Unlock sequential quest nodes as prerequisites are conquered.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 hover:bg-slate-900 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Deterministic XP & Ranks</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              No fake numbers. XP is awarded once per completed mission, calculating level thresholds, badges, and consecutive streaks.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Guildmaster AI Coach</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Feeling overwhelmed or missed a day? The AI coach provides gentle recovery protocols and breaks hard tasks into 15-minute micro-steps.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            How The Adventure Unfolds
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Three simple steps from intention to relentless momentum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 relative">
            <div className="text-4xl font-black text-violet-500/40 mb-3">01</div>
            <h3 className="text-lg font-bold text-white mb-2">Declare Your Target</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Specify your category, available hours, and desired outcome in our multi-step onboarding wizard.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 relative">
            <div className="text-4xl font-black text-teal-500/40 mb-3">02</div>
            <h3 className="text-lg font-bold text-white mb-2">AI Forges Your Roadmap</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              The AI decomposes your objective into progressive milestones, daily missions, and XP rewards.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 relative">
            <div className="text-4xl font-black text-amber-500/40 mb-3">03</div>
            <h3 className="text-lg font-bold text-white mb-2">Slay Quests & Level Up</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Check off tactical steps, log reflections, claim XP, build streaks, and unlock legendary achievements.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-violet-900/60 via-slate-900 to-teal-950/60 border border-violet-500/30 text-center space-y-6 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Start Free • Works Instantly
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Conquer Your Next Level?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
            Join students, developers, and goal-seekers turning daily friction into high-energy adventure quests.
          </p>

          <div className="pt-2">
            <button
              onClick={onStartAdventure}
              className="px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-xl shadow-violet-600/30 hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Begin Your Quest Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
