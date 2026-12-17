import React, { useState } from 'react';
import { 
  Shield, Lock, MapPin, Building, ChevronRight, HardHat, FileText, 
  Activity, User, KeyRound, Cpu, Radio, CheckCircle2, Award, Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { UserRole } from '../components/SidebarDockMenu';
import StarCloud from '../components/StarCloud';
import Spiral from '../components/Spiral';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginPageProps {
  onLogin: (role: UserRole, mine?: string, person?: string) => void;
}

const ROLES: { id: UserRole; title: string; desc: string; icon: any }[] = [
  { id: 'Director General', title: 'Director General', desc: 'National overview & compliance matrix', icon: Building },
  { id: 'Mine Manager', title: 'Mine Manager', desc: 'Operational command & safety reports', icon: Activity },
  { id: 'Field Inspector', title: 'Field Inspector', desc: 'On-site geo-fencing & inspections', icon: HardHat },
];

const MINES = [
  'Rajmahal OCP (ECL)',
  'Jharia Colliery (BCCL)',
  'Gevra Project (SECL)',
  'Dipka OCP (SECL)',
  'Kusmunda OCP (SECL)'
];

const PERSONNEL: Record<UserRole, string[]> = {
  'Director General': ['Dr. R. K. Sharma', 'Shri V. K. Tiwari', 'Smt. Anita Desai'],
  'Mine Manager': ['Vikram Singh', 'Ramesh Kumar', 'Sunita Rao', 'Amitabh Bachchan'],
  'Field Inspector': ['Arjun Patel', 'Md. Tariq', 'Priya Menon', 'K. L. Rahul']
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Director General');
  const [selectedMine, setSelectedMine] = useState(MINES[0]);
  const [selectedPerson, setSelectedPerson] = useState(PERSONNEL['Director General'][0]);
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Update person list when role changes
  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    setSelectedPerson(PERSONNEL[role][0]);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => {
      onLogin(selectedRole, selectedRole === 'Director General' ? undefined : selectedMine, selectedPerson);
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-zinc-950 flex flex-col lg:flex-row font-sans text-zinc-200 relative">
      
      {/* Global 3D Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-90 z-0">
        <StarCloud starCount={300} starColor="#f59e0b" cloudSize={1200} baseSpeed={1.5} />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
      </div>

      {/* Left side: Branding & Centralized Mine Governance Content */}
      <div className="w-full lg:w-5/12 border-b lg:border-b-0 lg:border-r border-zinc-800/50 p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden bg-zinc-950/40 backdrop-blur-sm z-10">
        
        {/* Top Header */}
        <div className="relative z-10">
          <div className="flex items-center mb-8">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
              alt="Satyameva Jayate" 
              className="h-14 w-14 mr-4 opacity-90 drop-shadow-sm filter invert-[0.8]" 
            />
            <div className="flex flex-col">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-wider uppercase leading-none">
                COAL<span className="text-amber-500">GUARD</span> AI
              </h1>
              <h2 className="text-[11px] text-zinc-400 font-semibold tracking-widest uppercase mt-1.5">
                Ministry of Coal • Directorate General of Mines Safety
              </h2>
            </div>
          </div>

          {/* Centralized Mine Governance Details */}
          <div className="space-y-6 mt-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
                <Award className="w-3.5 h-3.5 text-amber-500" /> Statutory E-Governance Architecture
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Centralized Mine Governance</h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                National high-availability command and oversight network interconnecting all Coal India subsidiaries (CIL, ECL, BCCL, CCL, SECL, WCL, MCL, NCL) for real-time statutory enforcement, automated compliance filings, and IoT telemetry monitoring.
              </p>
            </div>
            
            {/* 4 Feature Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800/90 shadow-sm hover:border-zinc-700 transition-colors">
                <Shield className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="font-semibold text-xs text-white uppercase tracking-wider">Immutable Audits</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Permissioned blockchain anchoring of safety inspections and show-cause orders across 12 DGMS nodes.
                </p>
              </div>

              <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800/90 shadow-sm hover:border-zinc-700 transition-colors">
                <Radio className="w-5 h-5 text-amber-500 mb-2" />
                <h4 className="font-semibold text-xs text-white uppercase tracking-wider">IoT Telemetry</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Continuous real-time sensing of underground Methane (CH4), Particulate Dust PM10, and slope shift radars.
                </p>
              </div>

              <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800/90 shadow-sm hover:border-zinc-700 transition-colors">
                <Cpu className="w-5 h-5 text-blue-400 mb-2" />
                <h4 className="font-semibold text-xs text-white uppercase tracking-wider">AI Hazard Prediction</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Machine learning predictive models alerting geotechnical slope failures and roof hazards 48h in advance.
                </p>
              </div>

              <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800/90 shadow-sm hover:border-zinc-700 transition-colors">
                <FileText className="w-5 h-5 text-purple-400 mb-2" />
                <h4 className="font-semibold text-xs text-white uppercase tracking-wider">Form IV & CMR 2017</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Instant automated drafting and digital PKI signing of statutory safety logs and compliance matrices.
                </p>
              </div>
            </div>

            {/* Live National Network Telemetry Badges */}
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>480+ Mines Online</span>
              </div>
              <div className="text-zinc-500">•</div>
              <div className="text-zinc-300">12,400+ Sensors</div>
              <div className="text-zinc-500">•</div>
              <div className="text-emerald-400 font-mono font-medium">99.98% Consensus</div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[11px] text-zinc-500 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Directorate General of Mines Safety (DGMS)</span>
          <span className="text-zinc-400">Coal Mines Regulations (CMR) 2017 & Mines Act 1952</span>
        </div>
      </div>

      {/* Right side: Main Login Section (Spacious & Comfortable) */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-10 lg:p-14 xl:p-16 relative bg-zinc-950/40 backdrop-blur-sm z-10 overflow-y-auto">
        <div className="w-full max-w-xl xl:max-w-2xl bg-zinc-950/60 backdrop-blur-xl p-6 sm:p-10 rounded-2xl border border-zinc-800/60 shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-500">
          
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Officer Authentication Portal</h2>
                <p className="text-zinc-400 text-xs sm:text-sm mt-0.5">Select your statutory role, assigned jurisdiction, and credentials to proceed.</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Role Selection (Wide 3-Column Grid) */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                <span>Statutory Access Role</span>
                <span className="text-[11px] text-amber-500/80 font-normal">Choose one</span>
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROLES.map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleRoleChange(role.id)}
                      className={cn(
                        "flex flex-col text-left p-4 rounded-xl border transition-all duration-200 relative group",
                        isSelected 
                          ? "bg-amber-500/10 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/40" 
                          : "bg-zinc-900/90 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60"
                      )}
                    >
                      <div className={cn(
                        "p-2.5 rounded-lg w-fit mb-3 transition-colors",
                        isSelected ? "bg-amber-500 text-zinc-950 font-bold" : "bg-zinc-800 text-zinc-400 group-hover:text-zinc-200"
                      )}>
                        <role.icon className="w-5 h-5" />
                      </div>
                      <h3 className={cn("font-bold text-sm", isSelected ? "text-amber-400" : "text-zinc-200")}>
                        {role.title}
                      </h3>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-snug line-clamp-2">
                        {role.desc}
                      </p>
                      {isSelected && (
                        <div className="absolute top-3 right-3 text-amber-500">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Jurisdiction and Personnel Grid (Spacious 2-column layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Jurisdiction */}
              <div className={cn(
                "space-y-2 transition-all duration-300",
                selectedRole !== 'Director General' ? "opacity-100" : "opacity-40 pointer-events-none"
              )}>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1.5 text-amber-500" /> Assigned Jurisdiction
                </label>
                <div className="relative">
                  <select 
                    value={selectedMine}
                    disabled={selectedRole === 'Director General'}
                    onChange={(e) => setSelectedMine(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all appearance-none cursor-pointer disabled:cursor-not-allowed"
                  >
                    {MINES.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  <ChevronRight className="w-4 h-4 text-zinc-500 absolute right-3.5 top-3.5 rotate-90 pointer-events-none" />
                </div>
              </div>

              {/* Authorized Personnel */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center">
                  <User className="w-3.5 h-3.5 mr-1.5 text-amber-500" /> Authorized Officer
                </label>
                <div className="relative">
                  <select 
                    value={selectedPerson}
                    onChange={(e) => setSelectedPerson(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all appearance-none cursor-pointer"
                  >
                    {PERSONNEL[selectedRole].map(person => (
                      <option key={person} value={person}>{person}</option>
                    ))}
                  </select>
                  <ChevronRight className="w-4 h-4 text-zinc-500 absolute right-3.5 top-3.5 rotate-90 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                <span className="flex items-center">
                  <KeyRound className="w-3.5 h-3.5 mr-1.5 text-amber-500" /> NIC Security Credentials
                </span>
                <span className="text-[11px] text-zinc-500">Class 3 Digital Certificate</span>
              </label>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your registered NIC password / PIN"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              />
            </div>

              <button 
                type="submit"
                disabled={isAuthenticating}
                className={cn(
                  "w-full font-bold rounded-xl flex items-center justify-center transition-all shadow-lg text-sm tracking-wide relative overflow-hidden group",
                  isAuthenticating 
                    ? "bg-amber-500/80 text-zinc-950 py-4 shadow-amber-500/20 cursor-wait opacity-80" 
                    : "bg-amber-500 hover:bg-amber-400 text-zinc-950 py-4 shadow-amber-500/20"
                )}
              >
                <span>
                  {isAuthenticating ? "Initiating Handshake..." : "Authenticate & Access Command Center"}
                </span>
                {!isAuthenticating && <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />}
              </button>

            {/* Security Guarantee Notice */}
            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> NIC 256-bit TLS Encrypted
              </span>
              <span>Central Mine Safety Grid v2.4</span>
            </div>

          </form>

        </div>
      </div>

      {/* Full-Screen Loading Overlay */}
      <AnimatePresence>
        {isAuthenticating && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950/70"
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 opacity-90 mix-blend-screen relative flex items-center justify-center">
              <Spiral 
                size={250} 
                totalDots={200} 
                dotRadius={2.5} 
                duration={2} 
                useMultipleColors={true} 
                colors={[{ color: "#f59e0b" }, { color: "#fbbf24" }, { color: "#fcd34d" }, { color: "#10b981" }]} 
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <Shield className="w-10 h-10 text-amber-500/30 animate-pulse" />
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col items-center"
            >
              <span className="text-xl font-bold text-white tracking-wider mb-2">
                ESTABLISHING UPLINK
              </span>
              <div className="flex items-center space-x-2 text-amber-500 text-sm font-mono">
                <Lock className="w-4 h-4" />
                <span>VERIFYING SECURE PROTOCOLS...</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
