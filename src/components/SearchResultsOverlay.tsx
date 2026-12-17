import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, FileText, AlertTriangle, Building2, ChevronRight } from 'lucide-react';

interface SearchResultsOverlayProps {
  query: string;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

export function SearchResultsOverlay({ query, onClose, onNavigate }: SearchResultsOverlayProps) {
  if (!query) return null;

  const mockResults = [
    {
      type: 'mine',
      title: 'Mine 452 (Eastern Block)',
      desc: 'View IoT sensors and active risks',
      icon: <Building2 className="w-4 h-4 text-amber-500" />,
      action: 'Environment & IoT',
    },
    {
      type: 'ledger',
      title: 'Contractor B Clearance Form',
      desc: 'Pending verification in Blockchain Ledger',
      icon: <FileText className="w-4 h-4 text-emerald-500" />,
      action: 'Blockchain Ledger',
    },
    {
      type: 'risk',
      title: 'Dust Level Warning',
      desc: 'Critical alert triggered 10 mins ago',
      icon: <AlertTriangle className="w-4 h-4 text-red-500" />,
      action: 'AI Risk & Alerts',
    },
    {
      type: 'map',
      title: 'Zone C Coordinates',
      desc: 'Highlight in GIS Mapping Hub',
      icon: <Map className="w-4 h-4 text-orange-500" />,
      action: 'GIS Mapping Hub',
    },
  ].filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-40 flex items-start justify-center pt-24 px-4 pointer-events-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-zinc-950/70 backdrop-blur-md pointer-events-auto"
          onClick={onClose}
        />

        {/* Results Modal */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
          className="relative w-full max-w-2xl bg-gov-surface border border-gov-border rounded-2xl shadow-2xl pointer-events-auto overflow-hidden flex flex-col z-50"
        >
          <div className="px-6 py-4 border-b border-gov-border bg-gov-bg/50 flex items-center justify-between">
            <div className="flex items-center text-sm">
              <Search className="w-4 h-4 text-amber-500 mr-3" />
              <span className="text-gov-text-muted">Searching for</span>
              <span className="ml-2 font-semibold text-gov-text">"{query}"</span>
            </div>
            <span className="text-[11px] font-mono text-gov-text-muted bg-gov-bg px-2.5 py-1 rounded-md border border-gov-border shadow-xs">
              ESC to close
            </span>
          </div>

          <div className="p-2 max-h-[60vh] overflow-y-auto">
            {mockResults.length > 0 ? (
              <div className="flex flex-col gap-1">
                <div className="px-4 py-2 text-xs font-semibold text-gov-text-muted uppercase tracking-wider">
                  Top Results
                </div>
                {mockResults.map((result, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onNavigate(result.action);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3.5 rounded-xl hover:bg-gov-border/40 transition-colors group text-left outline-none"
                  >
                    <div className="flex items-center">
                      <div className="p-2.5 rounded-xl bg-gov-bg mr-4 border border-gov-border/50">
                        {result.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gov-text">{result.title}</h4>
                        <p className="text-xs text-gov-text-muted mt-0.5">{result.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs text-amber-500 mr-2 font-medium">Go to {result.action}</span>
                      <ChevronRight className="w-4 h-4 text-amber-500" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-gov-text-muted">
                <Search className="w-12 h-12 opacity-20 mb-4" />
                <p>No results found for "{query}"</p>
                <p className="text-xs mt-2 opacity-70">Try searching for "mine", "ledger", or "risk"</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
