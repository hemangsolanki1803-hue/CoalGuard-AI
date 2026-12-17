import React, { useState } from 'react';
import { workforceData } from '../data/mockData';
import { Users, HardHat, Activity, RadioTower, Filter } from 'lucide-react';

export function Workforce() {
  const [selectedMine, setSelectedMine] = useState('All Mines');

  const uniqueMines = ['All Mines', ...Array.from(new Set(workforceData.map((d) => d.mine)))];
  const filteredData =
    selectedMine === 'All Mines'
      ? workforceData
      : workforceData.filter((d) => d.mine === selectedMine);

  const totalMiners = filteredData.reduce((acc, curr) => acc + curr.activeMiners, 0);
  const totalRfid = filteredData.reduce((acc, curr) => acc + curr.rfidActive, 0);
  const totalSos = filteredData.reduce((acc, curr) => acc + curr.sosAlerts, 0);
  const totalContractors = filteredData.reduce((acc, curr) => acc + curr.contractors, 0);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">Contractor & Workforce (Smart IoT)</h2>
          <p className="text-sm text-gov-text-muted mt-1">
            Live tracking of underground personnel via RFID and wearable health monitors.
          </p>
        </div>

        {/* Mine Filter Dropdown */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gov-text-muted" />
          <select
            value={selectedMine}
            onChange={(e) => setSelectedMine(e.target.value)}
            className="bg-gov-surface border border-gov-border text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-500 text-gov-text shadow-sm"
          >
            {uniqueMines.map((mine) => (
              <option key={mine} value={mine}>
                {mine}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dynamic Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="gov-card p-4 flex items-center rounded-xl">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl mr-4 border border-amber-500/20">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gov-text">{totalMiners.toLocaleString()}</div>
            <div className="text-xs text-gov-text-muted uppercase font-semibold">Total Miners Active</div>
          </div>
        </div>

        <div className="gov-card p-4 flex items-center rounded-xl">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl mr-4 border border-emerald-500/20">
            <RadioTower className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gov-text">{totalRfid.toLocaleString()}</div>
            <div className="text-xs text-gov-text-muted uppercase font-semibold">RFID Tags Connected</div>
          </div>
        </div>

        <div className="gov-card p-4 flex items-center rounded-xl">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl mr-4 border border-rose-500/20">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-rose-500">{totalSos}</div>
            <div className="text-xs text-gov-text-muted uppercase font-semibold">Active SOS Alerts</div>
          </div>
        </div>

        <div className="gov-card p-4 flex items-center rounded-xl">
          <div className="p-3 bg-gov-bg text-gov-text-muted rounded-xl mr-4 border border-gov-border">
            <HardHat className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gov-text">{totalContractors}</div>
            <div className="text-xs text-gov-text-muted uppercase font-semibold">Contractors On-Site</div>
          </div>
        </div>
      </div>

      <div className="gov-card flex-1 flex flex-col overflow-hidden rounded-xl">
        <div className="px-5 py-4 border-b border-gov-border flex justify-between items-center bg-gov-surface">
          <h3 className="font-semibold text-gov-text">
            {selectedMine === 'All Mines' ? 'National Live Site Roster' : `${selectedMine} Roster`}
          </h3>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="gov-table-header">
                <th className="px-5 py-3 border-b border-gov-border">Zone ID</th>
                <th className="px-5 py-3 border-b border-gov-border">Mine</th>
                <th className="px-5 py-3 border-b border-gov-border">Current Shift</th>
                <th className="px-5 py-3 border-b border-gov-border">Total Miners</th>
                <th className="px-5 py-3 border-b border-gov-border">Connected (RFID)</th>
                <th className="px-5 py-3 border-b border-gov-border">SOS Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gov-border bg-gov-surface text-sm">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-gov-text-muted">
                    No active roster data for this location.
                  </td>
                </tr>
              ) : (
                filteredData.map((data) => (
                  <tr key={data.id} className="hover:bg-gov-bg transition-colors">
                    <td className="px-5 py-4 font-medium text-gov-text">{data.id}</td>
                    <td className="px-5 py-4 text-gov-text-muted font-medium">{data.mine}</td>
                    <td className="px-5 py-4 text-gov-text">{data.shift}</td>
                    <td className="px-5 py-4 font-bold">{data.activeMiners}</td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          data.activeMiners !== data.rfidActive
                            ? "text-amber-500 font-bold"
                            : "text-emerald-500 font-bold"
                        }
                      >
                        {data.rfidActive} / {data.activeMiners}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {data.sosAlerts > 0 ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-rose-500/10 text-rose-500 animate-pulse border border-rose-500/20">
                          {data.sosAlerts} ALERT
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          Clear
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
