import React, { useState } from 'react';
import {
  X,
  Clock,
  Zap,
  CheckCircle2,
  Lock,
  Play,
  Award,
  BookOpen,
  CheckSquare,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Mission, QuestDifficulty } from '../types';

interface QuestDetailModalProps {
  mission: Mission;
  milestoneTitle?: string;
  onClose: () => void;
  onStartQuest: (missionId: string) => void;
  onCompleteQuest: (missionId: string, reflection?: string) => void;
}

export const QuestDetailModal: React.FC<QuestDetailModalProps> = ({
  mission,
  milestoneTitle,
  onClose,
  onStartQuest,
  onCompleteQuest,
}) => {
  const [reflection, setReflection] = useState(mission.reflection || '');
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [isConfirmingComplete, setIsConfirmingComplete] = useState(false);

  const getDifficultyColor = (diff: QuestDifficulty) => {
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

  const getStatusBadge = () => {
    switch (mission.status) {
      case 'locked':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700">
            <Lock className="w-3.5 h-3.5" /> Locked
          </span>
        );
      case 'available':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30">
            <Sparkles className="w-3.5 h-3.5" /> Ready to Start
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/30 animate-pulse">
            <Play className="w-3.5 h-3.5 fill-violet-300" /> In Progress
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
        );
    }
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl shadow-violet-950/40 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Milestone Context & Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {milestoneTitle && (
            <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">
              {milestoneTitle}
            </span>
          )}
          <span className="text-slate-600">•</span>
          {getStatusBadge()}
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDifficultyColor(
              mission.difficulty
            )}`}
          >
            {mission.difficulty}
          </span>
        </div>

        {/* Quest Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
          {mission.title}
        </h2>

        {/* Metrics Row */}
        <div className="flex flex-wrap items-center gap-4 py-3 px-4 mb-6 rounded-xl bg-slate-800/60 border border-slate-700/60 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <Clock className="w-4 h-4 text-teal-400" />
            <span>
              Duration: <strong className="text-white">{mission.estimatedMinutes} mins</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>
              Reward: <strong className="text-amber-400 font-bold">+{mission.xpReward} XP</strong>
            </span>
          </div>
          {mission.completedAt && (
            <div className="flex items-center gap-2 text-emerald-400 text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Finished: {new Date(mission.completedAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {/* Mission Overview */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Mission Briefing
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {mission.description}
          </p>
        </div>

        {/* Instructions / Steps Checklist */}
        {mission.instructions && mission.instructions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-teal-400" /> Tactical Steps
            </h3>
            <div className="space-y-2.5">
              {mission.instructions.map((step, idx) => {
                const isChecked = checkedSteps[idx] || mission.status === 'completed';
                return (
                  <div
                    key={idx}
                    onClick={() => mission.status !== 'completed' && toggleStep(idx)}
                    className={`flex items-start gap-3 p-3 rounded-xl border text-sm transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-teal-950/20 border-teal-500/30 text-slate-200'
                        : 'bg-slate-800/40 border-slate-700/40 text-slate-300 hover:bg-slate-800/80 hover:border-slate-600'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-teal-500 text-slate-950'
                            : 'border border-slate-600'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <span className={isChecked ? 'line-through text-slate-400' : ''}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Completion Criteria */}
        <div className="mb-6 p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1 flex items-center gap-1.5">
            <Award className="w-4 h-4" /> Victory Criteria
          </h4>
          <p className="text-sm text-slate-300">{mission.completionCriteria}</p>
        </div>

        {/* Suggested Resources / Tips */}
        {mission.resources && mission.resources.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-violet-400" /> Recommended Tools & Methods
            </h4>
            <div className="flex flex-wrap gap-2">
              {mission.resources.map((res, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs bg-slate-800 border border-slate-700 text-slate-300 font-medium"
                >
                  {res}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Reflection Section */}
        {mission.status === 'completed' && mission.reflection && (
          <div className="mb-6 p-4 rounded-xl bg-slate-800/60 border border-emerald-500/20">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
              Adventurer Log & Reflection
            </h4>
            <p className="text-sm text-slate-200 italic">"{mission.reflection}"</p>
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-8 pt-5 border-t border-slate-800">
          {mission.status === 'locked' && (
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Locked by roadmap sequence. Complete preceding quests to unlock.</span>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
              >
                Close
              </button>
            </div>
          )}

          {mission.status === 'available' && (
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onStartQuest(mission.id);
                  onClose();
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start This Quest</span>
              </button>
            </div>
          )}

          {mission.status === 'in_progress' && (
            <div className="space-y-4">
              {!isConfirmingComplete ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-violet-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
                    Currently active in your quest log
                  </span>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={onClose}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => setIsConfirmingComplete(true)}
                      className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Complete Quest & Claim XP</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-800/80 border border-violet-500/30 space-y-3">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Quest Reflection (Optional)
                  </h4>
                  <p className="text-xs text-slate-300">
                    What did you achieve, learn, or solve during this session? Short reflections build long-term retention.
                  </p>
                  <textarea
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="e.g. Set up strict TypeScript configs, fixed 3 tricky union types, feeling confident!"
                    rows={2}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
                  />
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => setIsConfirmingComplete(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => {
                        onCompleteQuest(mission.id, reflection);
                        onClose();
                      }}
                      className="px-5 py-2 text-xs font-bold text-white rounded-lg bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 shadow-md flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm & Earn +{mission.xpReward} XP</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {mission.status === 'completed' && (
            <div className="flex items-center justify-between">
              <span className="text-xs text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Quest completed and +{mission.xpReward} XP awarded!
              </span>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
