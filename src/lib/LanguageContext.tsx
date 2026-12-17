import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'hi';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.national_dashboard': { en: 'National Overview', hi: 'राष्ट्रीय सिंहावलोकन' },
  'nav.gis_mapping_hub': { en: 'GIS Mapping Hub', hi: 'GIS मैपिंग हब' },
  'nav.statutory_compliance': { en: 'Statutory Compliance', hi: 'वैधानिक अनुपालन' },
  'nav.environment_iot': { en: 'Environment & IoT', hi: 'पर्यावरण और IoT' },
  'nav.blockchain_ledger': { en: 'Blockchain Ledger', hi: 'ब्लॉकचेन खाता बही' },
  'nav.ai_risk_alerts': { en: 'AI Risk & Alerts', hi: 'AI जोखिम और अलर्ट' },
  'nav.contractor_workforce': { en: 'Contractor & Workforce', hi: 'ठेकेदार और कार्यबल' },
  'nav.action_center': { en: 'Action Center', hi: 'कार्रवाई केंद्र' },
  'nav.inspections_audits': { en: 'Inspections & Audits', hi: 'निरीक्षण और ऑडिट' },

  // Dashboard Stats
  'stat.total_mines': { en: 'Total Mines Monitored', hi: 'कुल खदानों की निगरानी' },
  'stat.active_inspections': { en: 'Active Inspections', hi: 'सक्रिय निरीक्षण' },
  'stat.critical_alerts': { en: 'Critical Alerts', hi: 'महत्वपूर्ण अलर्ट' },
  'stat.blockchain_tx': { en: 'Blockchain Transactions', hi: 'ब्लॉकचेन लेनदेन' },

  // General
  'search.placeholder': { en: 'Search mines, forms, IDs...', hi: 'खदानें, फॉर्म, आईडी खोजें...' },

  // Dashboard Overview
  'dash.national_overview': { en: 'National Overview', hi: 'राष्ट्रीय अवलोकन' },
  'dash.mine_command_center': { en: 'Mine Command Center', hi: 'खदान कमांड सेंटर' },
  'dash.field_inspector_hub': { en: 'Field Inspector Hub', hi: 'फील्ड इंस्पेक्टर हब' },
  'dash.desc_dg': { en: 'Aggregated compliance and risk data across all subsidiaries.', hi: 'सभी सहायक कंपनियों में समग्र अनुपालन और जोखिम डेटा।' },
  'dash.desc_mm': { en: 'Operational View', hi: 'परिचालन दृश्य' },
  'dash.desc_fi': { en: 'Field Reports', hi: 'फील्ड रिपोर्ट' },
  'dash.btn_filter': { en: 'Filter Data', hi: 'डेटा फ़िल्टर करें' },
  'dash.btn_export': { en: 'Export Report', hi: 'रिपोर्ट निर्यात करें' },
  'dash.trend': { en: 'Trend', hi: 'रुझान' },
  'dash.past_6_months': { en: 'Past 6 Months', hi: 'पिछले 6 महीने' },

  // Dashboard KPI
  'dash.kpi.total_mines': { en: 'Total Mines Monitored', hi: 'कुल खदानों की निगरानी की गई' },
  'dash.kpi.pilot_program': { en: 'Pilot program active', hi: 'पायलट कार्यक्रम सक्रिय' },
  'dash.kpi.avg_compliance': { en: 'Avg Compliance Score', hi: 'औसत अनुपालन स्कोर' },
  'dash.kpi.this_quarter': { en: '-1.2% this quarter', hi: 'इस तिमाही -1.2%' },
  'dash.kpi.active_critical': { en: 'Active Critical Violations', hi: 'सक्रिय महत्वपूर्ण उल्लंघन' },
  'dash.kpi.since_yesterday': { en: '+3 since yesterday', hi: 'कल से +3' },
  'dash.kpi.pending_inspections': { en: 'Pending Inspections', hi: 'लंबित निरीक्षण' },
  'dash.kpi.across_subsidiaries': { en: 'Across 2 subsidiaries', hi: '2 सहायक कंपनियों में' },
  'dash.kpi.in_jurisdiction': { en: 'In your jurisdiction', hi: 'आपके अधिकार क्षेत्र में' },

  // Matrix
  'dash.matrix.title': { en: 'Mine Compliance Matrix', hi: 'खदान अनुपालन मैट्रिक्स' },
  'dash.matrix.view_all': { en: 'View All', hi: 'सभी देखें' },
  'dash.matrix.mine_id': { en: 'Mine ID', hi: 'खदान आईडी' },
  'dash.matrix.subsidiary': { en: 'Subsidiary', hi: 'सहायक' },
  'dash.matrix.score': { en: 'Compliance Score', hi: 'अनुपालन स्कोर' },
  'dash.matrix.status': { en: 'Status', hi: 'स्थिति' },
  'dash.matrix.violations': { en: 'Violations', hi: 'उल्लंघन' },
  'dash.matrix.trend': { en: 'AI Risk Trend', hi: 'AI जोखिम प्रवृत्ति' },
  'dash.matrix.trend_increasing': { en: 'Increasing', hi: 'बढ़ रहा है' },
  'dash.matrix.trend_decreasing': { en: 'Decreasing', hi: 'घट रहा है' },
  'dash.matrix.trend_stable': { en: 'Stable', hi: 'स्थिर' },

  // Sub Cards
  'dash.cards.satellite': { en: 'Satellite Intel', hi: 'उपग्रह खुफिया' },
  'dash.cards.satellite_live': { en: 'LIVE: ECL SECTOR 4', hi: 'लाइव: ECL सेक्टर 4' },
  'dash.cards.satellite_desc1': { en: 'AI detecting', hi: 'एआई का पता लगाना' },
  'dash.cards.satellite_desc2': { en: 'illegal expansion', hi: 'अवैध विस्तार' },
  'dash.cards.satellite_desc3': { en: '(+2.4 acres).', hi: '(+2.4 एकड़)।' },
  
  'dash.cards.gis': { en: 'GIS Fencing', hi: 'GIS फेंसिंग' },
  'dash.cards.gis_desc': { en: 'active geo-fences currently reporting hazards.', hi: 'सक्रिय भू-बाड़ वर्तमान में खतरों की रिपोर्ट कर रहे हैं।' },
  'dash.cards.gis_link': { en: 'Open GIS Hub →', hi: 'GIS हब खोलें →' },
  
  'dash.cards.ocr': { en: 'OCR Queue', hi: 'OCR कतार' },
  'dash.cards.ocr_desc': { en: 'legacy documents scanned. 15 need review.', hi: 'विरासत दस्तावेजों को स्कैन किया गया। 15 को समीक्षा की आवश्यकता है।' },
  'dash.cards.ocr_link': { en: 'Review Pending Docs →', hi: 'लंबित डॉक्स की समीक्षा करें →' },

  // Alerts
  'dash.alerts.title': { en: 'Priority Escalations', hi: 'प्राथमिकता वृद्धि' },
  'dash.alerts.empty': { en: 'No active alerts for this role.', hi: 'इस भूमिका के लिए कोई सक्रिय अलर्ट नहीं।' },

  // Session & Logout
  'dash.session.title': { en: 'Officer Session & Security', hi: 'अधिकारी सत्र एवं सुरक्षा' },
  'dash.session.role': { en: 'Active Role', hi: 'सक्रिय भूमिका' },
  'dash.session.jurisdiction': { en: 'Assigned Jurisdiction', hi: 'निर्धारित अधिकार क्षेत्र' },
  'dash.session.encryption': { en: 'Encryption Level', hi: 'एन्क्रिप्शन स्तर' },
  'dash.session.logout': { en: 'Log Out of National Network', hi: 'राष्ट्रीय नेटवर्क से लॉगआउट करें' },
  'dash.session.logout_sub': { en: 'Terminates encrypted session and returns to login', hi: 'एन्क्रिप्टेड सत्र समाप्त करता है और लॉगिन पर लौटता है' },

  // Ledger
  'dash.ledger.title': { en: 'Immutable Audit Ledger', hi: 'अपरिवर्तनीय ऑडिट लेजर' },
  'dash.ledger.hash': { en: 'Block Hash', hi: 'ब्लॉक हैश' },
  'dash.ledger.timestamp': { en: 'Timestamp', hi: 'समय' },
  'dash.ledger.by': { en: 'By:', hi: 'द्वारा:' },
  'dash.ledger.verify': { en: 'Verify Ledger Integrity', hi: 'लेजर अखंडता की पुष्टि करें' },
  'dash.ledger.view_all': { en: 'Open Full Ledger Explorer →', hi: 'पूर्ण लेजर एक्सप्लोरर खोलें →' },
  'dash.ledger.verified_msg': { en: 'Distributed Merkle Root Validated (100% Match)', hi: 'वितरित मर्केल रूट सत्यापित (100% मिलान)' },
  'ledger.page_title': { en: 'Blockchain Regulatory Ledger', hi: 'ब्लॉकचेन नियामक खाता बही' },
  'ledger.subtitle': { en: 'Immutable, tamper-evident statutory audit records anchored across national mining nodes.', hi: 'राष्ट्रीय खनन नोड्स में लंगर डाले गए अपरिवर्तनीय, छेड़छाड़-रहित वैधानिक ऑडिट रिकॉर्ड।' },
  'ledger.stream_title': { en: 'Immutable Block Stream', hi: 'अपरिवर्तनीय ब्लॉक स्ट्रीम' },
  'ledger.audit_record': { en: 'Audit Evidence', hi: 'ऑडिट साक्ष्य' },
  'ledger.digital_cert': { en: 'Digital Certificate', hi: 'डिजिटल प्रमाणपत्र' },
  'ledger.verified_status': { en: 'CRYPTOGRAPHICALLY SEALED', hi: 'क्रिप्टोग्राफिक रूप से सील' },
  'ledger.export_cert': { en: 'Export Certificate', hi: 'प्रमाणपत्र डाउनलोड करें' },
  'ledger.verify_integrity': { en: 'Verify Integrity', hi: 'अखंडता जांचें' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language] || translations[key]['en'];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
