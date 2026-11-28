import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Zap,
  Target,
  Flame,
  ArrowRight,
  Shield,
  HelpCircle,
  Clock,
  RotateCcw
} from 'lucide-react';
import { CoachMessage, Goal, Mission, UserProfile } from '../types';
import { loadCoachMessages, saveCoachMessages } from '../lib/storage';

interface CoachPageProps {
  profile: UserProfile;
  activeGoal: Goal | null;
  hasServerApiKey: boolean;
}

export const CoachPage: React.FC<CoachPageProps> = ({
  profile,
  activeGoal,
  hasServerApiKey,
}) => {
  const [messages, setMessages] = useState<CoachMessage[]>(() => loadCoachMessages());
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Find active or first available mission for context
  let currentMission: Mission | null = null;
  if (activeGoal) {
    for (const m of activeGoal.milestones) {
      for (const mis of m.missions) {
        if (mis.status === 'in_progress') {
          currentMission = mis;
          break;
        }
        if (!currentMission && mis.status === 'available') {
          currentMission = mis;
        }
      }
      if (currentMission && currentMission.status === 'in_progress') break;
    }
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    const userMessage: CoachMessage = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    const updated = [...messages, userMessage];
    setMessages(updated);
    saveCoachMessages(updated);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/quest-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updated.map((m) => ({ role: m.role, content: m.content })),
          context: {
            goalTitle: activeGoal?.title,
            category: activeGoal?.category,
            currentMissionTitle: currentMission?.title,
            level: profile.level,
            title: profile.title,
            xp: profile.xp,
            streak: profile.streak,
            completedCount: profile.completedQuestIds.length,
          },
        }),
      });

      const json = await response.json();
      const replyText = json.response || "Keep moving forward! Consistency always beats intensity.";

      const assistantMessage: CoachMessage = {
        id: 'msg_ai_' + Date.now(),
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toISOString(),
        suggestedActions: json.suggestedActions || [
          { label: 'What is my next tactical step?', actionType: 'next_step' },
          { label: 'I feel friction starting today', actionType: 'friction' },
        ],
      };

      const finalMessages = [...updated, assistantMessage];
      setMessages(finalMessages);
      saveCoachMessages(finalMessages);
    } catch (err) {
      console.error('Coach request failed:', err);
      const fallbackMsg: CoachMessage = {
        id: 'msg_err_' + Date.now(),
        role: 'assistant',
        content:
          "Remember: Whenever you face friction, break the task into a 5-minute microscopic step. Action generates motivation, not the other way around. What's the very first line or movement you can do right now?",
        timestamp: new Date().toISOString(),
      };
      const finalMessages = [...updated, fallbackMsg];
      setMessages(finalMessages);
      saveCoachMessages(finalMessages);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearHistory = () => {
    const initialWelcome: CoachMessage = {
      id: 'coach_init_reset',
      role: 'assistant',
      content:
        "Conversation reset! I am ready to advise you on your quest roadmap, daily missions, or overcoming obstacles. What are you working on?",
      timestamp: new Date().toISOString(),
    };
    setMessages([initialWelcome]);
    saveCoachMessages([initialWelcome]);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6 animate-fade-in pb-4">
      {/* Left/Sidebar: Adventurer Context HUD */}
      <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <Bot className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-white">Guildmaster AI</h2>
            </div>
            <button
              onClick={handleClearHistory}
              title="Reset conversation history"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mode Pill */}
          <div className="text-[11px] p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300">
            {hasServerApiKey ? (
              <span className="text-teal-300 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Gemini 3.8 Flash Online
              </span>
            ) : (
              <span className="text-amber-400 font-semibold flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Tactical Offline Assistant
              </span>
            )}
          </div>

          {/* Context Card */}
          <div className="space-y-3 text-xs">
            <div className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
              Coach Awareness Context
            </div>

            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1.5">
              <div className="text-slate-400">Active Goal:</div>
              <div className="font-bold text-white line-clamp-1">
                {activeGoal?.title || 'None active'}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-1.5">
              <div className="text-slate-400">Next / Active Quest:</div>
              <div className="font-bold text-teal-300 line-clamp-1">
                {currentMission?.title || 'All current quests done'}
              </div>
            </div>

            <div className="flex justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-slate-300">
              <span>Adventurer:</span>
              <span className="font-bold text-white">
                Lv.{profile.level} ({profile.title})
              </span>
            </div>

            <div className="flex justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-slate-300">
              <span>Active Streak:</span>
              <span className="font-bold text-orange-400 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-orange-400" />
                {profile.streak} Days
              </span>
            </div>
          </div>
        </div>

        {/* Quick Action Chips (Desktop/Tablet) */}
        <div className="hidden lg:block p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Quick Inquiries
          </div>
          {[
            'Explain my next available quest',
            'Break this task into 15-min micro-steps',
            'I missed yesterday and feel guilty',
            'How should I adjust my pacing today?',
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="w-full text-left p-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              • {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Right/Center: Chat Stream */}
      <div className="flex-1 flex flex-col rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-teal-400 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-violet-600 text-white rounded-br-none shadow-md shadow-violet-900/20'
                      : 'bg-slate-800/80 text-slate-200 border border-slate-700/60 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>

                  {/* Optional Suggested Action Buttons */}
                  {!isUser && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-700/60">
                      {msg.suggestedActions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleSendMessage(act.label)}
                          className="px-2.5 py-1 rounded-lg text-xs bg-slate-900/90 hover:bg-slate-700 text-teal-300 border border-slate-700 hover:border-teal-500 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>{act.label}</span>
                          <ArrowRight className="w-3 h-3 text-teal-400" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    className={`text-[10px] mt-1.5 ${
                      isUser ? 'text-violet-200' : 'text-slate-500'
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-teal-400 flex items-center justify-center text-white flex-shrink-0">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-slate-950/80 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask for mission breakdown, advice on missed days, or pacing tips..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-teal-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
