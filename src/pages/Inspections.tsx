import React from 'react';
import { inspectionsList } from '../data/mockData';
import { FileSignature, Camera, ListChecks } from 'lucide-react';

export function Inspections() {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">Inspections & Audits (Field App)</h2>
          <p className="text-sm text-gov-text-muted mt-1">
            Digital audit trails with geo-tagged media and automated scoring.
          </p>
        </div>
        <button className="bg-amber-500 text-zinc-950 px-4 py-2 font-bold rounded-lg text-sm hover:bg-amber-400 transition-colors shadow-sm">
          + New Audit Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="gov-card p-5 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl border border-amber-500/20">
              <FileSignature className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gov-text">Smart Checklists</h3>
          </div>
          <p className="text-sm text-zinc-500">
            Inspectors use dynamic forms that adapt based on the mine type and recent violations.
          </p>
        </div>

        <div className="gov-card p-5 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl border border-amber-500/20">
              <Camera className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gov-text">Geo-Tagged Evidence</h3>
          </div>
          <p className="text-sm text-zinc-500">
            All photos and measurements are automatically stamped with GPS coordinates and timestamps.
          </p>
        </div>

        <div className="gov-card p-5 rounded-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl border border-emerald-500/20">
              <ListChecks className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gov-text">Auto Scoring</h3>
          </div>
          <p className="text-sm text-zinc-500">
            Final compliance score is calculated instantly on the edge device and synced to the ledger.
          </p>
        </div>
      </div>

      <div className="gov-card flex-1 flex flex-col overflow-hidden rounded-xl">
        <div className="px-5 py-4 border-b border-gov-border flex justify-between items-center bg-gov-surface">
          <h3 className="font-semibold text-gov-text">Recent Field Reports</h3>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="gov-table-header">
                <th className="px-5 py-3 border-b border-gov-border">Report ID</th>
                <th className="px-5 py-3 border-b border-gov-border">Mine</th>
                <th className="px-5 py-3 border-b border-gov-border">Audit Type</th>
                <th className="px-5 py-3 border-b border-gov-border">Inspector</th>
                <th className="px-5 py-3 border-b border-gov-border">Date</th>
                <th className="px-5 py-3 border-b border-gov-border">Score</th>
                <th className="px-5 py-3 border-b border-gov-border">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gov-border bg-gov-surface text-sm">
              {inspectionsList.map((insp) => (
                <tr key={insp.id} className="hover:bg-gov-bg transition-colors">
                  <td className="px-5 py-4 font-medium text-amber-500 underline cursor-pointer">
                    {insp.id}
                  </td>
                  <td className="px-5 py-4 text-gov-text font-medium">{insp.mine}</td>
                  <td className="px-5 py-4 text-zinc-400">{insp.type}</td>
                  <td className="px-5 py-4 text-zinc-400">{insp.inspector}</td>
                  <td className="px-5 py-4 text-zinc-500">{insp.date}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`font-bold ${
                        insp.score >= 80
                          ? 'text-green-600'
                          : insp.score >= 60
                          ? 'text-amber-600'
                          : 'text-red-600'
                      }`}
                    >
                      {insp.score}/100
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {insp.status === 'Closed' ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                        {insp.status}
                      </span>
                    ) : insp.status === 'Action Required' ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                        {insp.status} ({insp.flagged} Flags)
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
                        {insp.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
