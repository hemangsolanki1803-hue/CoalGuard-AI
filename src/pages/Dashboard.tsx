import React, { useState } from 'react';
import { 
  Download, Filter, Map, FileText, AlertTriangle, Link as LinkIcon, 
  ShieldCheck, Satellite, ArrowUpRight, ArrowDownRight, CheckCircle2, XCircle, Clock,
  LogOut, UserCheck, Lock, Database, ArrowRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';
import { mines, recentAlerts, auditLogs } from '../data/mockData';
import type { ComplianceStatus } from '../data/mockData';
import type { UserRole } from '../components/SidebarDockMenu';
import { useLanguage } from '../lib/LanguageContext';

const StatusBadge = ({ status }: { status: ComplianceStatus | string }) => {
  if (status === 'Compliant' || status === 'Safe' || status === 'Resolved') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 border border-green-200">
        <CheckCircle2 className="w-3 h-3 mr-1" /> {status}
      </span>
    );
  }
  if (status === 'At Risk' || status === 'Warning') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3 mr-1" /> {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 border border-red-200">
      <XCircle className="w-3 h-3 mr-1" /> {status}
    </span>
  );
};

const KPICard = ({
  title,
  value,
  subtext,
  trend,
}: {
  title: string;
  value: string | number;
  subtext: string;
  trend?: 'up' | 'down' | 'neutral';
}) => (
  <div className="gov-card p-4 flex flex-col justify-between">
    <h3 className="text-sm font-medium text-gov-text-muted">{title}</h3>
    <div className="mt-2 flex items-baseline gap-2">
      <span className="text-2xl font-bold text-gov-text">{value}</span>
      {trend && (
        <span
          className={cn(
            "text-xs font-medium flex items-center",
            trend === 'up' ? "text-red-600" : trend === 'down' ? "text-green-600" : "text-zinc-500"
          )}
        >
          {trend === 'up' ? (
            <ArrowUpRight className="w-3 h-3 mr-0.5" />
          ) : trend === 'down' ? (
            <ArrowDownRight className="w-3 h-3 mr-0.5" />
          ) : null}
          {subtext}
        </span>
      )}
    </div>
  </div>
);

export function Dashboard({
  currentRole = 'Director General',
  currentMine,
  onNavigate,
  onLogout,
}: {
  currentRole?: UserRole;
  currentMine?: string;
  onNavigate?: (tab: string) => void;
  onLogout?: () => void;
}) {
  const { language, t } = useLanguage();
  const [isVerifyingLedger, setIsVerifyingLedger] = useState(false);
  const [verifiedLedger, setVerifiedLedger] = useState(false);

  const handleVerifyLedger = () => {
    setIsVerifyingLedger(true);
    setVerifiedLedger(false);
    setTimeout(() => {
      setIsVerifyingLedger(false);
      setVerifiedLedger(true);
      setTimeout(() => setVerifiedLedger(false), 4000);
    }, 900);
  };

  // Extract mine name without subsidiary if it's formatted like "Rajmahal OCP (ECL)"
  const mineBaseName = currentMine ? currentMine.split(' (')[0] : 'Rajmahal OCP';

  // Filter based on Role and selected Mine
  const filteredMines =
    currentRole === 'Director General'
      ? mines
      : mines.filter(
          (m) =>
            m.name === mineBaseName ||
            m.name.includes(mineBaseName) ||
            mineBaseName.includes(m.name) ||
            (currentRole === 'Field Inspector' && (m.name === 'Jharia Colliery' || m.name === 'Rajmahal OCP'))
        );

  const filteredAlerts =
    currentRole === 'Director General'
      ? recentAlerts
      : recentAlerts.filter(
          (a) => a.mine === mineBaseName || a.mine.includes(mineBaseName) || mineBaseName.includes(a.mine)
        );

  const nationalScore =
    currentRole === 'Mine Manager' && filteredMines.length > 0
      ? filteredMines[0].complianceScore
      : 85.6;

  return (
    <>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">
            {currentRole === 'Director General'
              ? t('dash.national_overview')
              : currentRole === 'Mine Manager'
              ? t('dash.mine_command_center')
              : t('dash.field_inspector_hub')}
          </h2>
          <p className="text-sm text-gov-text-muted mt-1">
            {currentRole === 'Director General'
              ? t('dash.desc_dg')
              : currentRole === 'Mine Manager'
              ? `${currentMine} - ${t('dash.desc_mm')}`
              : `${currentMine} - ${t('dash.desc_fi')}`}
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-1.5 text-sm font-medium border border-gov-border rounded-md bg-gov-surface hover:bg-gov-bg text-gov-text transition-colors">
            <Filter className="w-4 h-4 mr-2" /> {t('dash.btn_filter')}
          </button>
          <button className="flex items-center px-3 py-1.5 text-sm font-medium border border-gov-border rounded-md bg-gov-surface hover:bg-gov-bg text-gov-text transition-colors">
            <Download className="w-4 h-4 mr-2" /> {t('dash.btn_export')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title={t('dash.kpi.total_mines')}
          value={5}
          subtext={t('dash.kpi.pilot_program')}
        />
        <KPICard
          title={t('dash.kpi.avg_compliance')}
          value={`${nationalScore}%`}
          subtext={t('dash.kpi.this_quarter')}
          trend="down"
        />
        <KPICard
          title={t('dash.kpi.active_critical')}
          value={filteredAlerts.length}
          subtext={t('dash.kpi.since_yesterday')}
          trend="up"
        />
        <KPICard
          title={t('dash.kpi.pending_inspections')}
          value={currentRole === 'Director General' ? 3 : 1}
          subtext={
            currentRole === 'Director General'
              ? t('dash.kpi.across_subsidiaries')
              : t('dash.kpi.in_jurisdiction')
          }
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          
          {/* Interactive Chart for Compliance Trend */}
          <div className="gov-card flex flex-col p-5 bg-zinc-950">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gov-text">{t('dash.kpi.avg_compliance')} {t('dash.trend')}</h3>
              <span className="text-xs text-amber-500 font-medium">{t('dash.past_6_months')}</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={[
                    { name: 'Apr', score: 82.5 },
                    { name: 'May', score: 84.1 },
                    { name: 'Jun', score: 83.2 },
                    { name: 'Jul', score: 86.8 },
                    { name: 'Aug', score: 88.5 },
                    { name: 'Sep', score: nationalScore },
                  ]}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#71717a" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#71717a" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    domain={['dataMin - 5', 'dataMax + 5']}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090b',
                      borderColor: '#3f3f46',
                      borderRadius: '0.75rem',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                      color: '#f4f4f5',
                    }}
                    itemStyle={{ color: '#f59e0b', fontWeight: 'bold' }}
                    labelStyle={{ color: '#a1a1aa', marginBottom: '0.25rem' }}
                    cursor={{ stroke: '#3f3f46', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    name="Compliance"
                    stroke="#f59e0b" 
                    strokeWidth={3}
                    dot={{ fill: '#09090b', stroke: '#f59e0b', strokeWidth: 2, r: 4 }}
                    activeDot={{ fill: '#f59e0b', stroke: '#09090b', strokeWidth: 2, r: 6 }}
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="gov-card flex flex-col">
            <div className="px-5 py-4 border-b border-gov-border flex justify-between items-center bg-gov-surface">
              <h3 className="font-semibold text-gov-text">{t('dash.matrix.title')}</h3>
              <button className="text-sm text-gov-blue hover:underline">
                {t('dash.matrix.view_all')}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="gov-table-header">
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.mine_id')}</th>
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.subsidiary')}</th>
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.score')}</th>
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.status')}</th>
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.violations')}</th>
                    <th className="px-5 py-3 border-b border-gov-border">{t('dash.matrix.trend')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gov-border bg-gov-surface text-sm">
                  {filteredMines.map((mine) => (
                    <tr key={mine.id} className="hover:bg-gov-bg transition-colors">
                      <td className="px-5 py-3 font-medium text-gov-text">
                        {mine.id}
                        <div className="text-xs text-gov-text-muted font-normal">{mine.name}</div>
                      </td>
                      <td className="px-5 py-3 text-gov-text-muted font-medium">{mine.subsidiary}</td>
                      <td className="px-5 py-3 font-semibold">{mine.complianceScore}%</td>
                      <td className="px-5 py-3">
                        <StatusBadge status={mine.status} />
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={cn(
                            "font-medium",
                            mine.activeViolations > 2 ? "text-red-600" : "text-gov-text"
                          )}
                        >
                          {mine.activeViolations}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        {mine.aiRiskTrend === 'up' ? (
                          <span className="flex items-center text-red-600">
                            <ArrowUpRight className="w-4 h-4 mr-1" /> {t('dash.matrix.trend_increasing')}
                          </span>
                        ) : mine.aiRiskTrend === 'down' ? (
                          <span className="flex items-center text-green-600">
                            <ArrowDownRight className="w-4 h-4 mr-1" /> {t('dash.matrix.trend_decreasing')}
                          </span>
                        ) : (
                          <span className="flex items-center text-zinc-500">
                            {t('dash.matrix.trend_stable')}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="gov-card p-4 flex flex-col">
              <div className="flex items-center space-x-2 mb-3">
                <div className="p-1.5 bg-amber-100 text-gov-blue rounded">
                  <Satellite className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-gov-text">{t('dash.cards.satellite')}</h4>
              </div>
              <div className="flex-1 bg-gov-bg rounded border border-gov-border flex items-center justify-center p-2 mb-2 relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
                    backgroundSize: '10px 10px',
                  }}
                ></div>
                <span className="text-[10px] font-bold tracking-widest text-zinc-500 bg-gov-surface/80 px-2 py-1 rounded z-10">
                  {t('dash.cards.satellite_live')}
                </span>
                <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse z-10"></div>
              </div>
              <p className="text-[11px] text-gov-text-muted leading-tight">
                {t('dash.cards.satellite_desc1')}{' '}
                <span className="text-red-600 font-medium">{t('dash.cards.satellite_desc2')}</span>{' '}
                {t('dash.cards.satellite_desc3')}
              </p>
            </div>

            <div className="gov-card p-4 flex flex-col">
              <div className="flex items-center space-x-2 mb-3">
                <div className="p-1.5 bg-amber-100 text-gov-blue rounded">
                  <Map className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-gov-text">{t('dash.cards.gis')}</h4>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-2xl font-bold text-gov-text">3</div>
                <p className="text-xs text-gov-text-muted mb-2">{t('dash.cards.gis_desc')}</p>
              </div>
              <button className="text-xs text-gov-blue hover:underline text-left">
                {t('dash.cards.gis_link')}
              </button>
            </div>

            <div className="gov-card p-4 flex flex-col">
              <div className="flex items-center space-x-2 mb-3">
                <div className="p-1.5 bg-amber-100 text-gov-blue rounded">
                  <FileText className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-gov-text">{t('dash.cards.ocr')}</h4>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-2xl font-bold text-gov-text">420</div>
                <p className="text-xs text-gov-text-muted mb-2">{t('dash.cards.ocr_desc')}</p>
              </div>
              <button className="text-xs text-gov-blue hover:underline text-left">
                {t('dash.cards.ocr_link')}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="gov-card flex flex-col">
            <div className="px-4 py-3 border-b border-gov-border flex justify-between items-center bg-gov-surface">
              <h3 className="font-semibold text-gov-text text-sm flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-red-600" />
                {t('dash.alerts.title')}
              </h3>
            </div>
            <div className="divide-y divide-gov-border bg-gov-surface flex-1">
              {filteredAlerts.length === 0 ? (
                <div className="p-6 text-center text-sm text-gov-text-muted">{t('dash.alerts.empty')}</div>
              ) : (
                filteredAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 hover:bg-gov-bg transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                        {alert.type}
                      </span>
                      <span className="text-[10px] text-zinc-400">{alert.date}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-gov-text">
                      {alert.subsidiary} - {alert.mine}
                    </h4>
                    <p className="text-xs text-gov-text-muted mt-1 leading-snug">{alert.issue}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Immutable Audit Ledger Overview Card */}
          <div className="gov-card flex flex-col rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/70 shadow-lg">
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/90">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-100 text-sm flex items-center">
                    {t('dash.ledger.title')}
                  </h3>
                  <p className="text-[10px] text-zinc-400">DGMS Nodal Blockchain Cluster</p>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1.5"></span>
                12/12 NODES SYNCED
              </span>
            </div>

            {/* Verification Success Toast */}
            {verifiedLedger && (
              <div className="p-2.5 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center justify-between text-xs text-emerald-400 animate-in fade-in">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {t('dash.ledger.verified_msg')}
                </span>
                <span className="text-[10px] font-mono bg-emerald-500/20 px-1.5 py-0.5 rounded">100% BIT-MATCH</span>
              </div>
            )}

            {/* Card Content */}
            <div className="p-4 space-y-3 bg-zinc-950/80">
              <div className="flex justify-between items-center border-b border-zinc-800/80 pb-2 text-[11px] text-zinc-400">
                <span>STATUTORY AUDIT RECORD</span>
                <span>TIME OF RECORDING</span>
              </div>

              <div className="space-y-3">
                {auditLogs.slice(0, 3).map((log, idx) => {
                  const blockNumber = 1483792 - idx;
                  return (
                    <div 
                      key={log.id} 
                      className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all flex flex-col space-y-1.5 group"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">
                            {log.id}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-mono">
                            Block #{blockNumber}
                          </span>
                        </div>
                        <span className="text-[11px] text-zinc-400 flex items-center gap-1 font-sans">
                          <Clock className="w-3 h-3 text-zinc-500" />
                          {log.time}
                        </span>
                      </div>

                      <div className="text-zinc-200 font-semibold text-xs truncate">
                        {log.action}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Sealed on Ledger</span>
                        </span>

                        <span className="text-[10px] text-zinc-400 truncate flex items-center gap-1">
                          <UserCheck className="w-3 h-3 text-zinc-500" />
                          <span className="text-zinc-300 font-medium">{log.user}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons Bar */}
              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleVerifyLedger}
                  disabled={isVerifyingLedger}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-all flex-1 shadow-sm"
                >
                  {isVerifyingLedger ? (
                    <>
                      <div className="w-3 h-3 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mr-1" />
                      <span>Validating Merkle Tree...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                      <span>{t('dash.ledger.verify')}</span>
                    </>
                  )}
                </button>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('Blockchain Ledger')}
                    className="flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 transition-all"
                    title="Open full Ledger section"
                  >
                    <span>{language === 'hi' ? 'पूर्ण लेजर' : 'Full Ledger'}</span>
                    <ArrowRight className="w-3 h-3 text-zinc-400" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
