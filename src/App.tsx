import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Map, ClipboardList, AlertTriangle, FileText, Users, Settings, 
  Bell, Search, ChevronRight, MessageSquare, Bot, Satellite, Languages, Send, X, ShieldCheck, LogOut
} from 'lucide-react';
import { cn } from './lib/utils';
import { CoolThemeSwitch } from './components/CoolThemeSwitch';
import { Dashboard } from './pages/Dashboard';
import { GisMap } from './pages/GisMap';
import { Compliance } from './pages/Compliance';
import { Ledger } from './pages/Ledger';
import { AiRisk } from './pages/AiRisk';
import { Workforce } from './pages/Workforce';
import { Grievance } from './pages/Grievance';
import { Inspections } from './pages/Inspections';
import { EscalationHub } from './pages/EscalationHub';
import { LoginPage } from './pages/LoginPage';
import { Environment } from './pages/Environment';
import { SidebarDockMenu, type UserRole } from './components/SidebarDockMenu';
import { AnimatedSearchBar } from './components/AnimatedSearchBar';
import { LanguageSwitcher, type LanguageOption } from './components/LanguageSwitcher';
import { NotificationDropdown } from './components/NotificationDropdown';
import { SearchResultsOverlay } from './components/SearchResultsOverlay';
import { AiChatbot } from './components/AiChatbot';
import { useLanguage } from './lib/LanguageContext';
import StarCloud from './components/StarCloud';

const languageOptions: LanguageOption[] = [
  { id: 'en', label: 'English', shortLabel: 'EN' },
  { id: 'hi', label: 'हिन्दी (Hindi)', shortLabel: 'HI' },
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('National Dashboard');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('Director General');
  const [currentMine, setCurrentMine] = useState<string | undefined>();
  const [currentPerson, setCurrentPerson] = useState<string>('Dr. R. K. Sharma');
  const [searchQuery, setSearchQuery] = useState('');
  const { language, setLanguage, t } = useLanguage();

  const handleLogin = (role: UserRole, mine?: string, person?: string) => {
    setCurrentRole(role);
    setCurrentMine(mine);
    if (person) setCurrentPerson(person);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gov-bg font-sans text-gov-text overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
        <StarCloud 
          starCount={150} 
          starSize={3}
          baseSpeed={0.5} 
          cloudSize={1200}
        />
      </div>
      {/* Topbar (Full Width) */}
      <header className="h-16 bg-gov-surface border-b border-gov-border flex items-center justify-between px-8 z-50 relative shrink-0 w-full">
        <div className="flex items-center space-x-6">
          <div className="flex items-center group">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
              alt="Satyameva Jayate" 
              className="h-10 w-10 mr-3 opacity-90 drop-shadow-sm filter invert-[0.8]" 
            />
            <div className="flex flex-col">
              <h1 className="text-lg font-black text-gov-text tracking-wider uppercase leading-none">
                COAL<span className="text-gov-blue">GUARD</span> AI
              </h1>
              <h2 className="text-[10px] text-gov-text-muted font-semibold tracking-widest uppercase mt-1">
                {language === 'hi' ? 'राष्ट्रीय कोयला प्रशासन नेटवर्क' : 'National Coal Governance Network'}
              </h2>
            </div>
          </div>

          <div className="h-8 w-px bg-gov-border hidden md:block"></div>

          <div className="hidden md:flex items-center bg-gov-bg border border-gov-border px-3 py-1.5 rounded-md">
            <span className="text-xs font-semibold text-gov-blue truncate flex items-center">
              <div className="w-2 h-2 bg-gov-blue rounded-full mr-2 animate-pulse"></div>
              {t(`nav.${activeTab.toLowerCase().replace(/ & /g, '_').replace(/ /g, '_')}`)}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4">
          <CoolThemeSwitch toggleSize={14} />
          <LanguageSwitcher 
            options={languageOptions} 
            value={language}
            onSelect={(opt) => setLanguage(opt.id as 'en' | 'hi')} 
          />
          <AnimatedSearchBar 
            placeholder={t('search.placeholder')} 
            onSearch={(val) => setSearchQuery(val)} 
          />
          <NotificationDropdown />

          <div className="h-6 w-px bg-zinc-800 hidden sm:block"></div>

          {/* Global Logout Button */}
          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 font-semibold text-xs transition-all duration-200 shadow-sm hover:shadow-[0_0_12px_rgba(239,68,68,0.2)] group"
            title={language === 'hi' ? 'राष्ट्रीय नेटवर्क से लॉगआउट करें' : 'Log Out of CoalGuard Network'}
          >
            <LogOut className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">{language === 'hi' ? 'लॉगआउट' : 'Logout'}</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Navbar / SidebarDockMenu */}
        <SidebarDockMenu 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          currentRole={currentRole}
          currentMine={currentMine}
          currentPerson={currentPerson}
          onLogout={() => setIsAuthenticated(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          {/* Scrollable Content Router */}
          <div className="flex-1 overflow-y-auto p-8 scroll-smooth z-10 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {activeTab === 'National Dashboard' && (
                  <Dashboard 
                    currentRole={currentRole} 
                    currentMine={currentMine} 
                    onNavigate={setActiveTab}
                    onLogout={() => setIsAuthenticated(false)} 
                  />
                )}
                {activeTab === 'GIS Mapping Hub' && <GisMap />}
                {activeTab === 'Environment & IoT' && <Environment />}
                {activeTab === 'Statutory Compliance' && <Compliance />}
                {activeTab === 'Blockchain Ledger' && <Ledger />}
                {activeTab === 'AI Risk & Alerts' && <AiRisk />}
                {activeTab === 'Action Center' && <EscalationHub />}
                {activeTab === 'Contractor & Workforce' && <Workforce />}
                {activeTab === 'Whistleblower & Grievance' && <Grievance />}
                {activeTab === 'Inspections & Audits' && <Inspections />}

                {/* Placeholder for unimplemented tabs */}
                {!['National Dashboard', 'GIS Mapping Hub', 'Environment & IoT', 'Statutory Compliance', 'Blockchain Ledger', 'AI Risk & Alerts', 'Action Center', 'Contractor & Workforce', 'Whistleblower & Grievance', 'Inspections & Audits'].includes(activeTab) && (
                  <div className="flex flex-col items-center justify-center h-full text-zinc-400">
                    <Settings className="w-12 h-12 mb-4 opacity-50" />
                    <h2 className="text-lg font-medium text-gov-text-muted">Module under active development</h2>
                    <p className="text-sm mt-1">This subsystem is scheduled for Phase 2 implementation.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* AI Assistant Multilingual Governance Copilot */}
      <AiChatbot 
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setIsChatOpen(false);
        }}
        currentRole={currentRole}
        currentMine={currentMine}
      />

      <SearchResultsOverlay 
        query={searchQuery} 
        onClose={() => setSearchQuery('')} 
        onNavigate={setActiveTab} 
      />
    </div>
  );
}

export default App;
