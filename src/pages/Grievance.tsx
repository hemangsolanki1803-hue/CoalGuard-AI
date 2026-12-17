import React from 'react';
import { grievanceReports } from '../data/mockData';
import { Mailbox, Lock, ShieldAlert, CheckCircle2, Users } from 'lucide-react';

export function Grievance() {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gov-text">Whistleblower & Grievance Drop</h2>
        <p className="text-sm text-gov-text-muted mt-1">
          Secure, blockchain-backed anonymous reporting for safety and operational issues.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="gov-card p-6 bg-zinc-900 border-zinc-700 flex flex-col justify-between relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Lock className="w-24 h-24 text-white" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center text-green-400 mb-2 text-sm font-semibold">
              <Lock className="w-4 h-4 mr-2" /> End-to-End Encrypted
            </div>
            <h3 className="text-white font-bold text-lg mb-1">Submit Anonymous Report</h3>
            <p className="text-zinc-400 text-xs mb-4">
              Your identity is protected cryptographically. Reports cannot be altered or deleted once submitted.
            </p>
            <button className="bg-gov-blue hover:bg-gov-amber-dark text-white text-sm font-medium py-2 px-4 rounded-md transition-colors">
              Open Secure Form
            </button>
          </div>
        </div>

        <div className="md:col-span-2 gov-card flex flex-col overflow-hidden rounded-xl">
          <div className="px-5 py-4 border-b border-gov-border flex justify-between items-center bg-gov-surface">
            <h3 className="font-semibold text-gov-text flex items-center">
              <Mailbox className="w-5 h-5 mr-2 text-gov-blue" /> Inbox (Authorized DGMS Only)
            </h3>
          </div>
          <div className="flex-1 overflow-auto p-0">
            <div className="divide-y divide-gov-border">
              {grievanceReports.map((grv) => (
                <div key={grv.id} className="p-5 hover:bg-gov-bg transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center">
                      <span className="text-xs font-bold bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded mr-3">
                        {grv.id}
                      </span>
                      <span className="text-sm font-semibold text-gov-text">{grv.type}</span>
                    </div>
                    <span className="text-xs text-zinc-500">{grv.date}</span>
                  </div>
                  <p className="text-sm text-gov-text-muted mb-3">{grv.description}</p>
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-100">
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="font-medium text-zinc-600">
                        Location: <span className="font-semibold">{grv.mine}</span>
                      </span>
                      {grv.anonymous ? (
                        <span className="flex items-center text-amber-600 font-semibold">
                          <Lock className="w-3 h-3 mr-1" /> Anonymous
                        </span>
                      ) : (
                        <span className="flex items-center text-zinc-500">
                          <Users className="w-3 h-3 mr-1" /> Named
                        </span>
                      )}
                    </div>
                    <div>
                      {grv.status === 'Resolved' ? (
                        <span className="inline-flex items-center text-xs font-medium text-green-700">
                          <CheckCircle2 className="w-4 h-4 mr-1" /> Resolved
                        </span>
                      ) : grv.status === 'Investigating' ? (
                        <span className="inline-flex items-center text-xs font-medium text-amber-600">
                          <ShieldAlert className="w-4 h-4 mr-1" /> Investigating
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-xs font-medium text-amber-600">
                          Open
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
