import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Map, ClipboardList, AlertTriangle, FileText, Users, ShieldCheck, ChevronRight, Menu, Leaf 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

export type UserRole = 'Director General' | 'Mine Manager' | 'Field Inspector';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentRole: UserRole;
  currentMine?: string;
  currentPerson?: string;
  onLogout: () => void;
}

const TABS = [
  { id: 'National Dashboard', icon: Building2, label: 'Overview' },
  { id: 'GIS Mapping Hub', icon: Map, label: 'Mapping Hub' },
  { id: 'Statutory Compliance', icon: ClipboardList, label: 'Compliance' },
  { id: 'Environment & IoT', icon: Leaf, label: 'Environment' },
  { id: 'Blockchain Ledger', icon: ShieldCheck, label: 'Ledger' },
  { id: 'AI Risk & Alerts', icon: AlertTriangle, label: 'AI Risk' },
  { id: 'Contractor & Workforce', icon: Users, label: 'Workforce' },
  { id: 'Action Center', icon: AlertTriangle, label: 'Action Center' },
  { id: 'Inspections & Audits', icon: FileText, label: 'Inspections' },
];

export function SidebarDockMenu({
  activeTab,
  setActiveTab,
  currentRole,
  currentPerson,
  onLogout,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const getInitials = (name?: string) => {
    if (!name) return 'DG';
    const parts = name.replace(/Dr\.|Shri|Smt\./g, '').trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <motion.div
      initial={false}
      animate={{ width: isOpen ? 240 : 80 }}
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
      className="h-fit my-auto ml-6 shrink-0 flex flex-col relative z-30"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Glassmorphic Container matching the Framer Component */}
      <div
        className="w-full h-full flex flex-col justify-between overflow-visible relative rounded-[28px] shadow-2xl"
        style={{
          backgroundColor: "rgba(15, 15, 15, 0.9)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div className="flex flex-col gap-2 p-4">
          {/* Header & Toggle Button */}
          <div className="flex items-center mb-6 h-10 flex-nowrap overflow-hidden w-full">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-white/5 text-white/70 hover:bg-white/10 transition-colors shrink-0 outline-none">
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              >
                {isOpen ? <ChevronRight className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, delay: 0.1 }}
                  className="ml-4 whitespace-nowrap overflow-hidden shrink-0"
                >
                  <div className="flex items-center gap-2 shrink-0">
                    <Building2 className="w-5 h-5 text-amber-400 shrink-0" />
                    <div className="flex flex-col shrink-0 min-w-[120px]">
                      <h1 className="text-sm font-bold text-white leading-tight">CoalGuard</h1>
                      <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">
                        Gov Portal
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-1.5">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center h-10 rounded-xl transition-all duration-200 outline-none relative group",
                    isActive
                      ? "bg-white/10 text-white font-semibold"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  {/* Active Indicator Line */}
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-amber-500 rounded-r-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}

                  <div className="w-12 flex items-center justify-center shrink-0 z-10 relative">
                    <tab.icon
                      className={cn(
                        "w-5 h-5 transition-transform duration-300",
                        isActive ? "scale-110 text-amber-400" : "group-hover:scale-110"
                      )}
                    />
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="whitespace-nowrap overflow-hidden z-10 font-medium text-sm pr-4"
                      >
                        {t(`nav.${tab.id.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}`)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer User Profile & Logout */}
        <div className="p-4 border-t border-white/10 relative">
          <button
            onClick={onLogout}
            className="flex items-center w-full h-12 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors text-left group overflow-hidden"
            title="Click to logout"
          >
            <div className="w-10 h-10 ml-1 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 group-hover:from-red-500 group-hover:to-orange-500 text-zinc-950 flex items-center justify-center font-bold text-sm shrink-0 group-hover:scale-105 transition-all shadow-md">
              {getInitials(currentPerson)}
            </div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-3 whitespace-nowrap overflow-hidden"
                >
                  <p className="text-sm font-semibold text-white group-hover:text-red-400 leading-tight truncate transition-colors">
                    {currentPerson}
                  </p>
                  <p className="text-[10px] text-white/50 group-hover:text-red-400/70 uppercase tracking-widest mt-0.5 transition-colors">
                    {currentRole}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
