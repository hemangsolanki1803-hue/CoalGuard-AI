import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, Send, X, Sparkles, AlertTriangle, ShieldCheck, 
  Mic, RefreshCw, ThumbsUp, ThumbsDown, Copy, 
  Check, Volume2, VolumeX, ArrowRight, Maximize2, Minimize2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import { auditLogs } from '../data/mockData';
import type { UserRole } from './SidebarDockMenu';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  actions?: { label: string; tab: string }[];
  isAlert?: boolean;
}

interface AiChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: (tab: string) => void;
  currentRole?: UserRole;
  currentMine?: string;
}

const popupVariants = {
  hidden: {
    opacity: 0,
    scale: 0.82,
    y: 25,
    transformOrigin: 'bottom right',
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transformOrigin: 'bottom right',
    transition: {
      type: 'spring' as const,
      damping: 25,
      stiffness: 340,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.82,
    y: 20,
    transformOrigin: 'bottom right',
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 1, 1] as const,
    },
  },
};

const AnimatedBotIcon = ({ className = "w-6 h-6" }: { className?: string }) => {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      {/* Outer rotating dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-current opacity-40"
      />
      {/* Inner pulsating circle */}
      <motion.div
        animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-2/3 h-2/3 rounded-full bg-current opacity-30 blur-[2px]"
      />
      {/* The static bot inside but floating */}
      <motion.div
        animate={{ y: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Bot className="w-[85%] h-[85%] m-auto" />
      </motion.div>
    </div>
  );
};

export function AiChatbot({
  isOpen,
  onToggle,
  onNavigate,
  currentRole = 'Director General',
  currentMine,
}: AiChatbotProps) {
  const { language, setLanguage } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, 'up' | 'down'>>({});
  const [isListening, setIsListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize greeting on mount or role change
  useEffect(() => {
    const greetingText = language === 'hi' 
      ? `नमस्ते ${currentRole} महोदय। मैं एआई असिस्टेंट (AI Assistant) नियामक खनन सहायक हूँ। वर्तमान में राष्ट्रीय स्तर पर 480+ खदानों की निगरानी सक्रिय है। मैं वास्तविक समय में जोखिम विश्लेषण, ब्लॉकचेन लेजर, फॉर्म IV अनुपालन एवं गैस स्तर की जानकारी दे सकता हूँ। आप मुझसे क्या जानना चाहते हैं?`
      : `Namaste, ${currentRole}. I am your AI Assistant, the national DGMS statutory compliance copilot. I am actively monitoring telemetry across 480+ connected mines. You can ask me in English or Hindi regarding slope risks, Form IV filings, methane surges, or dispatching show-cause notices.`;

    setMessages([
      {
        id: 'msg-init',
        sender: 'ai',
        text: greetingText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: '🚨 Check Critical Risks', tab: 'AI Risk & Alerts' },
          { label: '📋 Verify Form IV Status', tab: 'Statutory Compliance' },
          { label: '🔗 Inspect Blockchain Ledger', tab: 'Blockchain Ledger' },
        ]
      }
    ]);
  }, [currentRole, language]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (id: string, type: 'up' | 'down') => {
    setLikedIds(prev => ({ ...prev, [id]: type }));
  };

  // Text-to-Speech synthesizer
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (ttsEnabled) {
      setTtsEnabled(false);
      return;
    }
    const cleanText = text.replace(/[*_#`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.onend = () => setTtsEnabled(false);
    utterance.onerror = () => setTtsEnabled(false);
    setTtsEnabled(true);
    window.speechSynthesis.speak(utterance);
  };

  // Simulated Speech-to-Text Voice Query
  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }
    setIsListening(true);
    setTimeout(() => {
      const sampleQueries = language === 'hi'
        ? [
            "राजमहल ओसीपी में क्या खतरा है?",
            "मीथेन गैस का स्तर क्या है?",
            "फॉर्म IV अनुपालन रिपोर्ट दिखाओ"
          ]
        : [
            "What is the slope risk at Rajmahal OCP?",
            "Are there any methane gas violations?",
            "Show me the latest sealed block hash"
          ];
      const randomQuery = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];
      setInputValue(randomQuery);
      setIsListening(false);
      inputRef.current?.focus();
    }, 1500);
  };

  // Intelligent GovTech Answer Generator
  const generateResponse = (query: string): { text: string; actions?: { label: string; tab: string }[]; isAlert?: boolean } => {
    const q = query.toLowerCase();

    // 1. Slope Risk & Landslide
    if (q.includes('slope') || q.includes('landslide') || q.includes('rajmahal') || q.includes('ecl') || q.includes('ढलान') || q.includes('खतरा') || q.includes('जोखिम')) {
      if (language === 'hi') {
        return {
          text: `⚠️ **महत्वपूर्ण चेतावनी: राजमहल ओसीपी (ECL) - सेक्टर 4B**\n\n• **जोखिम संभावना:** 89% (अत्यधिक गंभीर)\n• **प्रमुख कारक:** 80mm भारी वर्षा + इन-सीटू रडार द्वारा 2 सेमी ढलान विस्थापन दर्ज।\n• **सिफारिश:** खान विनियम (CMR) 2017 नियम 106 के तहत भारी डंपर वाहनों की आवाजाही तुरंत रोकें और ऑपरेटरों को सुरक्षित क्षेत्र में भेजें।`,
          isAlert: true,
          actions: [
            { label: '📊 AI Risk Analysis', tab: 'AI Risk & Alerts' },
            { label: '⚡ Dispatch Escalation Notice', tab: 'Action Center' }
          ]
        };
      }
      return {
        text: `⚠️ **CRITICAL GEOTECHNICAL ALERT: Rajmahal OCP (ECL) - Sector 4B**\n\n• **Predicted Event:** Slope Failure / Highwall Collapse\n• **Probability:** 89% within next 48 hours\n• **Telemetry Triggers:** 80mm heavy rainfall + 2cm radar displacement shift detected.\n• **Statutory Protocol:** Section 106 of Coal Mines Regulations (CMR) 2017 mandates immediate suspension of haul-truck operations and reinforcement of the bench face.`,
        isAlert: true,
        actions: [
          { label: '📊 View AI Risk Hub', tab: 'AI Risk & Alerts' },
          { label: '⚡ Dispatch Show-Cause Order', tab: 'Action Center' }
        ]
      };
    }

    // 2. Methane / Gas / Ventilation
    if (q.includes('methane') || q.includes('gas') || q.includes('ch4') || q.includes('ventilation') || q.includes('मीथेन') || q.includes('हवा')) {
      if (language === 'hi') {
        return {
          text: `🔥 **पर्यावरण एवं गैस टेलीमेट्री रिपोर्ट**\n\n• **गेवरा प्रोजेक्ट (SECL):** मीथेन सेंसर #G-12 ने 1.85% स्तर दर्ज किया (कानूनी सीमा: 1.25%)। यह विस्फोटक श्रेणी में आता है।\n• **ब्लॉक II (BCCL):** वेंटिलेशन पंखा #4 में यांत्रिक विफलता दर्ज हुई है।\n• **कार्रवाई:** स्वचालित वेंटिलेशन बूस्टर पंखे सक्रिय कर दिए गए हैं।`,
          isAlert: true,
          actions: [
            { label: '📡 Environment & IoT Grid', tab: 'Environment & IoT' },
            { label: '🚨 Open Action Center', tab: 'Action Center' }
          ]
        };
      }
      return {
        text: `🔥 **METHANE (CH4) & VENTILATION TELEMETRY AUDIT**\n\n• **Gevra Project (SECL):** Sensor G-12 detected a spike to **1.85% CH4** (DGMS statutory threshold: 1.25%). Explosive risk threshold breached.\n• **Block II (BCCL):** Continuous gas monitoring shows normal 0.4%, but ventilation fan #4 is reporting abnormal vibration.\n• **Action Protocol:** Secondary auxiliary exhaust fans triggered on edge gateway.`,
        isAlert: true,
        actions: [
          { label: '📡 Open IoT Telemetry', tab: 'Environment & IoT' },
          { label: '🚨 View Action Center', tab: 'Action Center' }
        ]
      };
    }

    // 3. Attendance / Form IV / Muster Roll / Workforce
    if (q.includes('attendance') || q.includes('form iv') || q.includes('form 4') || q.includes('muster') || q.includes('worker') || q.includes('workforce') || q.includes('rfid') || q.includes('हाजिरी') || q.includes('श्रमिक')) {
      if (language === 'hi') {
        return {
          text: `👷 **कार्यबल एवं फॉर्म IV (हाजिरी) स्थिति**\n\n• **सक्रिय खनिक:** कुल 1,420 खनिक वर्तमान सुबह की शिफ्ट में कार्यरत हैं।\n• **आरएफआईडी ट्रैकिंग:** 99.4% खनिकों के RFID टैग सक्रिय हैं।\n• **वैधानिक उल्लंघन:** ब्लॉक II (BCCL) में फॉर्म IV (Muster Roll) 48 घंटों से सिंक नहीं हुआ है (अलर्ट AL-1041)।`,
          actions: [
            { label: '👷 Workforce & RFID Muster', tab: 'Contractor & Workforce' },
            { label: '📑 Statutory Forms Matrix', tab: 'Statutory Compliance' }
          ]
        };
      }
      return {
        text: `👷 **WORKFORCE & FORM IV STATUTORY COMPLIANCE**\n\n• **Total Active Miners:** 1,420 workers across morning shifts.\n• **RFID Muster Roll Sync:** 99.4% active badge compliance.\n• **SOS Status:** 1 active SOS distress event resolved at BCCL Block II.\n• **Regulatory Non-Compliance:** Form IV (Attendance) has not been cryptographically synced for 48 hours at Block II Project. Mandatory under Rule 48 of Mines Rules 1955.`,
        actions: [
          { label: '👷 View Workforce Muster', tab: 'Contractor & Workforce' },
          { label: '📑 Review Form IV Filings', tab: 'Statutory Compliance' }
        ]
      };
    }

    // 4. Blockchain / Ledger / Cryptographic Hash
    if (q.includes('blockchain') || q.includes('ledger') || q.includes('hash') || q.includes('block') || q.includes('proof') || q.includes('ब्लॉकचेन') || q.includes('लेजर') || q.includes('हैश')) {
      const topLog = auditLogs[0];
      if (language === 'hi') {
        return {
          text: `🔗 **डीजीएमएस ब्लॉकचेन रेगुलेटरी लेजर स्थिति**\n\n• **लेजर स्थिति:** 12/12 नोड्स पूर्ण रूप से सिंक्रनाइज़्ड (Synced)।\n• **नवीनतम ब्लॉक ट्रांजैक्शन:** ${topLog.id} - *${topLog.action}*\n• **अधिकारी:** ${topLog.user}\n• **क्रिप्टोग्राफिक हैश:** \`${topLog.hash}\`\n• **वैधानिक वैधता:** सूचना प्रौद्योगिकी अधिनियम 2000 की धारा 65B के तहत डिजिटल साक्ष्य के रूप में स्वीकार्य।`,
          actions: [
            { label: '🔗 Open Blockchain Ledger', tab: 'Blockchain Ledger' }
          ]
        };
      }
      return {
        text: `🔗 **DGMS REGULATORY BLOCKCHAIN STATUS**\n\n• **Consensus Status:** 12/12 Nodal Authority Nodes Synced (PoA consensus).\n• **Latest Sealed Block:** ${topLog.id} — *${topLog.action}*\n• **Signatory Authority:** ${topLog.user} (Class 3 PKI Certified)\n• **SHA-256 Hash:** \`${topLog.hash}\`\n• **Legal Admissibility:** Tamper-evident proof anchored under Section 65B of Indian Information Technology Act 2000.`,
        actions: [
          { label: '🔗 Inspect Ledger Records', tab: 'Blockchain Ledger' }
        ]
      };
    }

    // 5. Violations & Show-Cause Notices
    if (q.includes('violation') || q.includes('notice') || q.includes('penalty') || q.includes('show-cause') || q.includes('उल्लंघन') || q.includes('नोटिस')) {
      if (language === 'hi') {
        return {
          text: `⚖️ **सक्रिय वैधानिक उल्लंघन एवं नोटिस**\n\n• **सक्रिय उल्लंघन:** 4 खदानों में तत्काल ध्यान देने की आवश्यकता है।\n• **गंभीर नोटिस:** राजमहल ओसीपी (ECL) को ढलान सुरक्षा के लिए डीजीएमएस शो-कॉज नोटिस का प्रारूप तैयार है।\n• **जुर्माना भुगतान:** बीसीसीएल (BCCL) द्वारा ₹2.5 लाख का वैधानिक जुर्माना ब्लॉकचेन पर दर्ज किया गया।`,
          actions: [
            { label: '⚡ Open Escalation Hub', tab: 'Action Center' },
            { label: '📑 Review Statutory Notices', tab: 'Statutory Compliance' }
          ]
        };
      }
      return {
        text: `⚖️ **STATUTORY VIOLATIONS & ENFORCEMENT NOTICES**\n\n• **Active Infractions:** 4 critical compliance violations tracked nationally.\n• **Pending Enforcement:** Show-Cause Notice drafted for Rajmahal OCP (ECL) under Coal Mines Regulations 2017 Sec. 22A.\n• **Fine Reconciliation:** ₹2,50,000 fine paid and notarized on blockchain ledger for BCCL Colliery.`,
        actions: [
          { label: '⚡ Dispatch Escalation Notice', tab: 'Action Center' },
          { label: '📑 View Statutory Matrix', tab: 'Statutory Compliance' }
        ]
      };
    }

    // Fallback response
    if (language === 'hi') {
      return {
        text: `नमस्ते। मैं एआई असिस्टेंट (AI Assistant) हूँ। आपके प्रश्न "${query}" के संबंध में, मैंने राष्ट्रीय खनन डेटाबेस की जाँच की है। \n\nआप मुझसे विशिष्ट मामलों के बारे में पूछ सकते हैं:\n• *राजमहल में ढलान का खतरा*\n• *गेवरा में मीथेन गैस का स्तर*\n• *फॉर्म IV हाजिरी की स्थिति*\n• *नवीनतम ब्लॉकचेन लेजर हैश*\n\nनीचे दिए गए त्वरित विकल्पों पर क्लिक करें:`,
        actions: [
          { label: '🚨 AI Risk Predictions', tab: 'AI Risk & Alerts' },
          { label: '📡 Environment Telemetry', tab: 'Environment & IoT' },
          { label: '📑 Statutory Compliance', tab: 'Statutory Compliance' }
        ]
      };
    }

    return {
      text: `Understood. Regarding your query **"${query}"**, CoalGuard AI has cross-referenced the active DGMS repository and real-time telemetry.\n\nYou can prompt me on:\n• *"What is the slope stability at Rajmahal?"*\n• *"Show methane gas readings in Gevra"*\n• *"Are there any Form IV attendance violations?"*\n• *"Verify the latest blockchain audit transaction"*\n\nOr click a quick navigation shortcut below:`,
      actions: [
        { label: '🚨 Inspect AI Risks', tab: 'AI Risk & Alerts' },
        { label: '📡 Sensor Telemetry', tab: 'Environment & IoT' },
        { label: '📑 Statutory Forms', tab: 'Statutory Compliance' }
      ]
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const { text: responseText, actions, isAlert } = generateResponse(text);
      const aiMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions,
        isAlert
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'msg-cleared',
        sender: 'ai',
        text: language === 'hi' 
          ? 'चैट इतिहास साफ़ कर दिया गया है। आप किस विषय में जानकारी चाहते हैं?' 
          : 'Chat history cleared. What regulatory telemetry would you like to inspect?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: '🚨 Check Critical Risks', tab: 'AI Risk & Alerts' },
          { label: '📋 Verify Form IV Status', tab: 'Statutory Compliance' },
          { label: '🔗 Inspect Blockchain Ledger', tab: 'Blockchain Ledger' },
        ]
      }
    ]);
  };

  const promptChips = language === 'hi' ? [
    '🚨 राजमहल में क्या खतरा है?',
    '🔥 मीथेन गैस का स्तर',
    '📋 फॉर्म IV हाजिरी स्थिति',
    '🔗 ब्लॉकचेन लेजर हैश',
    '⚖️ कारण बताओ नोटिस'
  ] : [
    '🚨 Rajmahal Slope Risk',
    '🔥 Methane Gas Spikes',
    '📋 Form IV Attendance',
    '🔗 Latest Block Hash',
    '⚖️ Show-Cause Notices'
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="sm:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Floating Toggle Launcher Button with Ambient Beacon */}
      <motion.button 
        onClick={onToggle}
        aria-label="Open AI Assistant"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 z-50 group",
          isOpen 
            ? "bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 shadow-xl" 
            : "bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold shadow-[0_0_30px_rgba(245,158,11,0.45)]"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="bot-icon"
              initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="relative w-8 h-8 flex items-center justify-center"
            >
              <AnimatedBotIcon className="w-8 h-8" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-zinc-950"></span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Floating Spring-Animated AI Copilot Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            key="ai-copilot-popup"
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed bottom-24 right-4 sm:right-6 z-50 flex flex-col rounded-3xl overflow-hidden border border-zinc-800/90 bg-zinc-950/95 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_45px_rgba(245,158,11,0.15)] transition-all duration-300",
              isExpanded 
                ? "w-[calc(100vw-32px)] sm:w-[580px] h-[86vh] max-h-[86vh]" 
                : "w-[calc(100vw-32px)] sm:w-[450px] h-[640px] max-h-[82vh]"
            )}
          >
            {/* Header Bar */}
            <div className="h-16 px-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 shadow-sm">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-zinc-100">AI Assistant</h3>
                    <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-full font-mono">
                      LIVE
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400">DGMS Neural Governance Engine v2.4</p>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                {/* Bilingual Language Switcher inside Chat */}
                <button
                  onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                  className="px-2 py-1 text-xs font-semibold rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition-colors"
                  title="Toggle English / Hindi"
                >
                  {language === 'en' ? 'हिन्दी' : 'EN'}
                </button>

                {/* Maximize / Minimize Size Toggle */}
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors hidden sm:flex"
                  title={isExpanded ? "Collapse popup" : "Expand popup"}
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>

                {/* Clear History */}
                <button 
                  onClick={handleClearHistory}
                  className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors"
                  title="Clear chat history"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>

                {/* Close Button */}
                <button 
                  onClick={onToggle}
                  className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors"
                  title="Close AI Assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Officer Context Sub-bar */}
            <div className="px-4 py-2 bg-zinc-900/50 border-b border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Role: <strong className="text-zinc-200 font-semibold">{currentRole}</strong>
              </span>
              <span className="text-zinc-500 truncate max-w-[160px]">
                {currentMine || 'All Coalfields'}
              </span>
            </div>

            {/* Message Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-950 scroll-smooth">
              {messages.map((msg) => {
                const isAi = msg.sender === 'ai';
                return (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className={cn(
                      "flex flex-col space-y-1.5 max-w-[90%]",
                      isAi ? "items-start self-start" : "items-end self-end ml-auto"
                    )}
                  >
                    <div className="flex items-center space-x-1.5 px-1 text-[10px] text-zinc-500 font-medium">
                      {isAi ? (
                        <>
                          <AnimatedBotIcon className="w-3.5 h-3.5 text-amber-500" />
                          <span>AI Assistant</span>
                        </>
                      ) : (
                        <span>{currentRole}</span>
                      )}
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div 
                      className={cn(
                        "p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm transition-all",
                        isAi 
                          ? msg.isAlert
                            ? "bg-zinc-900 border border-amber-500/40 text-zinc-200 rounded-tl-sm shadow-[0_0_15px_rgba(245,158,11,0.08)]"
                            : "bg-zinc-900/90 border border-zinc-800 text-zinc-200 rounded-tl-sm"
                          : "bg-amber-500 text-zinc-950 font-medium rounded-tr-sm shadow-md"
                      )}
                    >
                      <div className="whitespace-pre-wrap">{msg.text}</div>

                      {/* Action Shortcuts attached to message */}
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex flex-wrap gap-1.5">
                          {msg.actions.map((act, i) => (
                            <button
                              key={i}
                              onClick={() => {
                                onNavigate(act.tab);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-all hover:scale-102"
                            >
                              <span>{act.label}</span>
                              <ArrowRight className="w-3 h-3 ml-0.5" />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* AI Message Footer Actions */}
                      {isAi && (
                        <div className="mt-2.5 pt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleCopy(msg.id, msg.text)}
                              className="hover:text-zinc-300 flex items-center gap-1 transition-colors"
                              title="Copy response"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                              <span className="text-[10px]">{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                            </button>

                            <button
                              onClick={() => speakText(msg.text)}
                              className="hover:text-zinc-300 flex items-center gap-1 transition-colors"
                              title="Listen to audio"
                            >
                              {ttsEnabled ? (
                                <VolumeX className="w-3 h-3 text-amber-400" />
                              ) : (
                                <Volume2 className="w-3 h-3" />
                              )}
                              <span className="text-[10px]">Read</span>
                            </button>
                          </div>

                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => handleFeedback(msg.id, 'up')}
                              className={cn(
                                "p-1 rounded hover:bg-zinc-800 transition-colors",
                                likedIds[msg.id] === 'up' ? "text-emerald-400 font-bold" : "text-zinc-500 hover:text-zinc-300"
                              )}
                              title="Helpful"
                            >
                              <ThumbsUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleFeedback(msg.id, 'down')}
                              className={cn(
                                "p-1 rounded hover:bg-zinc-800 transition-colors",
                                likedIds[msg.id] === 'down' ? "text-red-400 font-bold" : "text-zinc-500 hover:text-zinc-300"
                              )}
                              title="Not helpful"
                            >
                              <ThumbsDown className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex flex-col space-y-1 items-start self-start"
                >
                  <div className="flex items-center space-x-1.5 px-1 text-[10px] text-zinc-500">
                    <AnimatedBotIcon className="w-3.5 h-3.5 text-amber-500" />
                    <span>AI Assistant analyzing telemetry...</span>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl rounded-tl-sm flex items-center space-x-1.5 text-xs text-zinc-400">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips Carousel */}
            <div className="px-4 py-2 bg-zinc-900/80 border-t border-zinc-800/80 overflow-x-auto no-scrollbar flex items-center space-x-2 shrink-0">
              {promptChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip.replace(/^[^\w\s\u0900-\u097F]+/, '').trim())}
                  className="px-2.5 py-1 text-xs whitespace-nowrap rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 border border-zinc-700 transition-all shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Bottom Input Box */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 shrink-0">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                {/* Microphone Voice Button */}
                <button
                  type="button"
                  onClick={handleVoiceToggle}
                  className={cn(
                    "p-2.5 rounded-xl border transition-all shrink-0",
                    isListening 
                      ? "bg-red-500/20 border-red-500/50 text-red-400 animate-pulse" 
                      : "bg-zinc-800/80 border-zinc-700/80 text-zinc-400 hover:text-amber-400 hover:bg-zinc-800"
                  )}
                  title={isListening ? "Listening... click to cancel" : "Click to simulate voice speech input"}
                >
                  {isListening ? <Mic className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4" />}
                </button>

                {/* Input field */}
                <div className="relative flex-1">
                  <input 
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={language === 'hi' ? 'खदान जोखिम, फॉर्म IV, या मीथेन के बारे में पूछें...' : 'Ask about slope risks, Form IV, gas levels...'}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-3.5 pr-10 text-xs sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
                  />
                  <button 
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold transition-all disabled:opacity-40 disabled:hover:bg-amber-500"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

              <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-2 px-1">
                <span>Powered by DGMS AI Assistant Engine</span>
                <span>Press Enter ↵ to send</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
