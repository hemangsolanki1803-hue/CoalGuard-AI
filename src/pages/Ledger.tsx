import React, { useState } from 'react';
import { auditLogs } from '../data/mockData';
import { 
  ShieldCheck, Download, Database, Key, Server, CheckCircle2, 
  Copy, Check, FileCheck, Cpu, UserCheck, Award, FileText,
  BadgeCheck, Clock, ExternalLink, Network, Layers
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

export function Ledger() {
  const { t } = useLanguage();
  const [selectedTx, setSelectedTx] = useState(auditLogs[0]);
  const [copiedHash, setCopiedHash] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);
  const [viewMode, setViewMode] = useState<'evidence' | 'certificate'>('evidence');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleVerifyIntegrity = () => {
    setIsVerifying(true);
    setVerifiedSuccess(false);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifiedSuccess(true);
      setTimeout(() => setVerifiedSuccess(false), 4000);
    }, 1200);
  };

  const handleDownloadCertificate = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  // Structured details based on the selected audit item
  const getAuditDetails = (tx: any) => {
    const blockNumber = 1482900 + parseInt(tx.id.replace('TX-', '') || '892', 10);
    const fullHash = tx.hash.replace('...', 'a8c9f21d3e4b5a6c7d8e9f0a1b2c3d4e5f');
    const prevHash = '0x' + fullHash.split('').reverse().join('').substring(0, 32);

    return {
      blockNumber,
      fullHash,
      prevHash,
      certificateId: `DGMS-BC-${blockNumber}-${tx.id}`,
      validatorNode: 'DGMS Central Supernode (Jharkhand Cluster #4)',
      initiatorDid: `did:gov:coal:${tx.user.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`,
      designation: tx.user.includes('Inspector') 
        ? 'Senior Directorate General of Mines Safety Inspector'
        : tx.user.includes('Admin')
        ? 'Chief General Manager (Mining Operation / DGMS Liaison)'
        : 'Automated Edge IoT & Regulatory Telemetry Gateway',
      consensus: 'Proof of Authority (PoA) - 12/12 State Nodes Verified',
      encryption: 'AES-256-GCM + SHA-256 Merkle Chain',
      legalFramework: 'Coal Mines Regulations (CMR) 2017 & Mines Act 1952 (Sec. 22A)',
      jurisdiction: 'Eastern Coalfields Limited (ECL) / SECL Regulatory Circle',
      leafIndex: 'Leaf 0x09F / Tree Depth: 16',
    };
  };

  const details = getAuditDetails(selectedTx);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top Header */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Layers className="w-3 h-3 mr-1" /> DGMS Permissioned Ledger
            </span>
          </div>
          <h2 className="text-2xl font-bold text-zinc-100">{t('ledger.page_title')}</h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            {t('ledger.subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleVerifyIntegrity}
            disabled={isVerifying}
            className="flex items-center px-4 py-2 text-sm font-semibold border border-amber-500/40 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 transition-colors shadow-sm"
          >
            {isVerifying ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mr-2" />
                Verifying Merkle Tree...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 mr-2 text-amber-500" /> {t('ledger.verify_integrity')}
              </>
            )}
          </button>
          
          <button 
            onClick={handleDownloadCertificate}
            className="flex items-center px-4 py-2 text-sm font-medium border border-zinc-800 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 transition-colors shadow-sm"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 mr-2 text-emerald-400" /> Exported!
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2 text-zinc-400" /> {t('ledger.export_cert')}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Verification Flash Toast */}
      {verifiedSuccess && (
        <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              <strong>Cryptographic Integrity Confirmed:</strong> Block #{details.blockNumber} matches the distributed Merkle state across all 12 consensus nodes. Zero tampering detected.
            </span>
          </div>
          <span className="text-xs font-mono bg-emerald-500/20 px-2.5 py-1 rounded-full text-emerald-300">
            CONSENSUS 100%
          </span>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* LEFT PANE: LIVE BLOCKCHAIN FEED */}
        <div className="w-full md:w-5/12 flex flex-col rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/60 shadow-lg">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/90 flex justify-between items-center shrink-0">
            <h3 className="font-semibold text-zinc-200 flex items-center text-sm">
              <Database className="w-4 h-4 mr-2 text-amber-500" /> {t('ledger.stream_title')}
            </h3>
            <span className="text-xs text-emerald-400 font-mono flex items-center bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-2"></span> NODE SYNCED
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {auditLogs.map((log) => {
              const isSelected = selectedTx.id === log.id;
              return (
                <button
                  key={log.id}
                  onClick={() => setSelectedTx(log)}
                  className={cn(
                    "w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col text-sm group",
                    isSelected
                      ? "bg-amber-500/10 border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.1)] ring-1 ring-amber-500/30"
                      : "bg-zinc-900/70 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-800/50"
                  )}
                >
                  <div className="flex justify-between items-start w-full mb-1.5">
                    <span className={cn(
                      "font-mono font-bold text-xs tracking-wider px-2 py-0.5 rounded-md",
                      isSelected ? "bg-amber-500 text-zinc-950" : "bg-zinc-800 text-zinc-300"
                    )}>
                      {log.id}
                    </span>
                    <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-zinc-500" /> {log.time}
                    </span>
                  </div>
                  <div className="text-zinc-100 text-sm font-semibold mb-1 truncate">
                    {log.action}
                  </div>
                  <div className="flex items-center justify-between text-zinc-400 text-xs mt-1">
                    <span className="truncate flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-zinc-500" /> {log.user}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                      SEALED
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANE: REGULATORY AUDIT & CERTIFICATE VIEWER */}
        <div className="hidden md:flex w-7/12 flex-col rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 relative shadow-xl">
          {/* Header Bar */}
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/90 flex justify-between items-center shrink-0 z-10">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-amber-500" />
              <h3 className="font-semibold text-zinc-100 text-sm">
                Regulatory Audit Inspection
              </h3>
            </div>

            {/* Mode Toggle */}
            <div className="flex items-center bg-zinc-900 p-0.5 rounded-xl border border-zinc-800">
              <button
                onClick={() => setViewMode('evidence')}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-medium transition-colors",
                  viewMode === 'evidence'
                    ? "bg-amber-500 text-zinc-950 font-bold shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                <FileCheck className="w-3.5 h-3.5" />
                {t('ledger.audit_record')}
              </button>
              <button
                onClick={() => setViewMode('certificate')}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-medium transition-colors",
                  viewMode === 'certificate'
                    ? "bg-amber-500 text-zinc-950 font-bold shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                <Award className="w-3.5 h-3.5" />
                {t('ledger.digital_cert')}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 z-10 space-y-6">
            {/* Top Status Card */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-sm">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-zinc-100">{selectedTx.action}</h2>
                    <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      VALIDATED & ANCHORED
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-zinc-400 mt-0.5 gap-2">
                    <span>Recorded: <strong className="text-zinc-200">{selectedTx.time}</strong></span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold block">Consensus State</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center justify-end mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> 12/12 Nodes Agree
                </span>
              </div>
            </div>

            {viewMode === 'evidence' ? (
              <>
                {/* Signatory & Supernode Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
                    <div className="flex items-center gap-2 text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      <UserCheck className="w-4 h-4 text-amber-500" /> Authorized Signatory
                    </div>
                    <p className="text-sm font-bold text-zinc-100">{selectedTx.user}</p>
                    <p className="text-xs text-amber-400/90 mt-0.5">{details.designation}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[11px] text-emerald-400">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>Class 3 Digital Signature Verified</span>
                    </div>
                  </div>

                  <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
                    <div className="flex items-center gap-2 text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      <Cpu className="w-4 h-4 text-amber-500" /> Mining Ledger Node
                    </div>
                    <p className="text-sm font-bold text-zinc-100">{details.validatorNode}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{details.consensus}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-[11px] text-zinc-400">
                      <Network className="w-3.5 h-3.5 text-amber-500" />
                      <span>DGMS Nodal Cluster Sync: 100%</span>
                    </div>
                  </div>
                </div>

                {/* Structured Audit Parameters */}
                <div className="bg-zinc-900/80 rounded-xl border border-zinc-800 overflow-hidden">
                  <div className="p-3.5 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-amber-500" /> Verified Regulatory Compliance Parameters
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">DGMS Nodal Ledger v2.4</span>
                  </div>

                  <div className="divide-y divide-zinc-800/80 text-xs">
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-zinc-400">Statutory Mandate:</span>
                      <span className="font-semibold text-zinc-200">{details.legalFramework}</span>
                    </div>

                    <div className="p-3 flex items-center justify-between">
                      <span className="text-zinc-400">Regulatory Jurisdiction:</span>
                      <span className="font-semibold text-zinc-200">{details.jurisdiction}</span>
                    </div>

                    <div className="p-3 flex items-center justify-between">
                      <span className="text-zinc-400">Integrity Checksum Status:</span>
                      <span className="inline-flex items-center text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Zero Discrepancies (100% Bit-level Match)
                      </span>
                    </div>

                    <div className="p-3 flex items-center justify-between">
                      <span className="text-zinc-400">Cryptographic Seal Timestamp:</span>
                      <span className="font-mono text-zinc-300">{new Date().toUTCString()}</span>
                    </div>

                    <div className="p-3 flex items-center justify-between">
                      <span className="text-zinc-400">Audit Access Control Level:</span>
                      <span className="font-semibold text-zinc-200">Public DGMS Audit (Multi-party Verified)</span>
                    </div>
                  </div>
                </div>

              </>
            ) : (
              /* DIGITAL GOVERNMENT BLOCKCHAIN CERTIFICATE */
              <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-amber-500/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
                {/* Subtle Background Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                  <Award className="w-96 h-96 text-amber-500" />
                </div>

                {/* Certificate Header */}
                <div className="text-center pb-6 border-b border-zinc-800">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-3 shadow-[0_0_25px_rgba(245,158,11,0.2)]">
                    <Award className="w-7 h-7" />
                  </div>
                  <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                    Government of India • Ministry of Coal
                  </h4>
                  <h3 className="text-lg font-bold text-zinc-100 mt-1">
                    Statutory Mining Regulatory Compliance Certificate
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    DGMS Blockchain Verification Protocol • Certificate ID: <span className="font-mono text-zinc-200">{details.certificateId}</span>
                  </p>
                </div>

                {/* Certificate Body */}
                <div className="py-6 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                      <span className="text-zinc-500 block text-[10px] uppercase font-bold">Action / Event</span>
                      <span className="font-semibold text-zinc-100 text-sm">{selectedTx.action}</span>
                    </div>
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
                      <span className="text-zinc-500 block text-[10px] uppercase font-bold">Signatory Officer</span>
                      <span className="font-semibold text-zinc-100 text-sm">{selectedTx.user}</span>
                    </div>
                  </div>

                  <div className="bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-800 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400">Consensus Witness:</span>
                      <span className="font-semibold text-emerald-400 flex items-center">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> 12 Nodal Mining Authorities Verified
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400">Legal Admissibility:</span>
                      <span className="font-semibold text-zinc-200">Information Technology Act 2000 (Sec. 65B)</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400">Tree Location:</span>
                      <span className="font-mono text-zinc-300">{details.leafIndex}</span>
                    </div>
                  </div>

                  {/* Merkle Path Hierarchy */}
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80">
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block mb-2">
                      Cryptographic Merkle Path
                    </span>
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <div className="text-center p-2 rounded bg-zinc-900 border border-zinc-800 flex-1">
                        <span className="block text-[9px] text-zinc-500">BLOCK ROOT</span>
                        <span className="text-zinc-200">#{details.blockNumber}</span>
                      </div>
                      <span className="px-2 text-zinc-600">→</span>
                      <div className="text-center p-2 rounded bg-zinc-900 border border-zinc-800 flex-1">
                        <span className="block text-[9px] text-zinc-500">TRANSACTION</span>
                        <span className="text-amber-400 font-bold">{selectedTx.id}</span>
                      </div>
                      <span className="px-2 text-zinc-600">→</span>
                      <div className="text-center p-2 rounded bg-zinc-900 border border-zinc-800 flex-1">
                        <span className="block text-[9px] text-zinc-500">SIGNATURE</span>
                        <span className="text-emerald-400 font-bold">SEALED</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Footer */}
                <div className="pt-4 border-t border-zinc-800 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <BadgeCheck className="w-4 h-4 text-emerald-400" />
                    <span>Digitally certified by DGMS Central Repository</span>
                  </div>
                  <button
                    onClick={handleDownloadCertificate}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-bold hover:bg-amber-400 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF Certificate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
