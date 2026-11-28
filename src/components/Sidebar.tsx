import React from 'react';
import {
  LayoutDashboard,
  Map,
  CheckSquare,
  Trophy,
  BarChart3,
  Bot,
  Settings,
  PlusCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Shield,
  X
} from 'lucide-react';
import { PageId } from '../types';

interface SidebarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  setCurrentPage,
  isCollapsed,
  setIsCollapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'quest-map', label: 'Quest Map', icon: Map, badge: 'Roadmap' },
    { id: 'daily-missions', label: 'Daily Missions', icon: CheckSquare },
    { id: 'create-goal', label: 'Create Goal', icon: PlusCircle },
    { id: 'coach', label: 'AI Quest Coach', icon: Bot, badge: 'AI' },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'analytics', label: 'Progress Analytics', icon: BarChart3 },
    { id: 'landing', label: 'Landing Page', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between p-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-2 py-2 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {!isCollapsed && <span>Adventure Log</span>}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-auto"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600/25 to-teal-500/15 text-white border border-violet-500/30 shadow-md shadow-violet-900/20 font-semibold'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-850'
              } ${isCollapsed ? 'justify-center px-2' : ''}`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon
                className={`w-5 h-5 flex-shrink-0 transition-colors ${
                  isActive
                    ? 'text-teal-400'
                    : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />

              {!isCollapsed && (
                <span className="truncate">{item.label}</span>
              )}

              {!isCollapsed && item.badge && (
                <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider bg-slate-800 text-teal-300 border border-slate-700">
                  {item.badge}
                </span>
              )}

              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-teal-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Guild Footer Card */}
      {!isCollapsed && (
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 mt-auto">
          <div className="flex items-center gap-2 mb-1 text-slate-200 font-semibold">
            <Shield className="w-4 h-4 text-violet-400" />
            <span>Guild Discipline</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400">
            Small daily quests compound into legendary mastery. Never break the chain.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block sticky top-16 h-[calc(100vh-4rem)] bg-slate-950/70 border-r border-slate-800/80 transition-all duration-300 z-30 ${
          isCollapsed ? 'w-18' : 'w-64'
        }`}
      >
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          <div className="relative w-72 max-w-[80vw] h-full bg-slate-950 border-r border-slate-800 z-50 flex flex-col p-2">
            <div className="flex items-center justify-between p-3 border-b border-slate-800">
              <span className="font-extrabold text-white text-base tracking-tight">
                LifeQuest AI
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pt-2">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
};
