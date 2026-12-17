import React from 'react';
import { Wind, Droplets, ThermometerSun, Activity, TreePine } from 'lucide-react';

export function Environment() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="mb-6 flex justify-between items-end shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">Sustainability & Environment</h2>
          <p className="text-sm text-gov-text-muted mt-1">
            Live IoT sensor feeds, AI emissions tracking, and reclamation progress.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm bg-gov-surface border border-gov-border px-3 py-1.5 rounded-lg shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
          <span className="text-emerald-500 font-semibold text-xs">Sensors Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-auto pr-2 pb-6 space-y-6">
        {/* AI Prediction Alert */}
        <div className="gov-card p-4 border-l-4 border-l-amber-500 rounded-xl flex items-start bg-gradient-to-r from-amber-500/10 to-transparent">
          <Wind className="w-5 h-5 text-amber-500 mr-3 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-gov-text">AI Dust Propagation Warning</h4>
            <p className="text-sm text-gov-text-muted mt-1">
              Wind direction shifting East at 18 km/h. High probability of PM10 dust cloud reaching nearby residential sector in 45 minutes.{' '}
              <strong className="text-amber-500">Recommendation: Activate sprinklers in Sector 4 & 5.</strong>
            </p>
          </div>
          <button className="ml-auto text-xs bg-amber-500 text-zinc-950 px-4 py-2 font-bold rounded-lg hover:bg-amber-400 transition-colors shadow-sm shrink-0">
            Activate Sprinklers
          </button>
        </div>

        {/* Live Sensor Grids */}
        <h3 className="text-lg font-semibold text-gov-text pt-2">Live Air Quality (AQI) & Emissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="gov-card p-5 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Wind className="w-16 h-16" />
            </div>
            <p className="text-sm text-gov-text-muted font-medium mb-1">PM 10 (Dust)</p>
            <div className="flex items-end gap-2 mb-2">
              <h3 className="text-4xl font-bold text-rose-500">142</h3>
              <span className="text-sm text-gov-text-muted pb-1">µg/m³</span>
            </div>
            <div className="w-full bg-gov-bg h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-rose-500 h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-rose-500 font-medium">Exceeds limit (100)</p>
          </div>

          <div className="gov-card p-5 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Wind className="w-16 h-16" />
            </div>
            <p className="text-sm text-gov-text-muted font-medium mb-1">PM 2.5</p>
            <div className="flex items-end gap-2 mb-2">
              <h3 className="text-4xl font-bold text-amber-500">48</h3>
              <span className="text-sm text-gov-text-muted pb-1">µg/m³</span>
            </div>
            <div className="w-full bg-gov-bg h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-xs text-amber-500 font-medium">Moderate</p>
          </div>

          <div className="gov-card p-5 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-16 h-16" />
            </div>
            <p className="text-sm text-gov-text-muted font-medium mb-1">Noise Levels</p>
            <div className="flex items-end gap-2 mb-2">
              <h3 className="text-4xl font-bold text-emerald-500">65</h3>
              <span className="text-sm text-gov-text-muted pb-1">dB(A)</span>
            </div>
            <div className="w-full bg-gov-bg h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '45%' }}></div>
            </div>
            <p className="text-xs text-emerald-500 font-medium">Normal</p>
          </div>

          <div className="gov-card p-5 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ThermometerSun className="w-16 h-16" />
            </div>
            <p className="text-sm text-gov-text-muted font-medium mb-1">Temperature</p>
            <div className="flex items-end gap-2 mb-2">
              <h3 className="text-4xl font-bold text-gov-text">32</h3>
              <span className="text-sm text-gov-text-muted pb-1">°C</span>
            </div>
            <p className="text-xs text-gov-text-muted mt-3">Humidity: 45%</p>
          </div>
        </div>

        {/* Water Quality & Land Reclamation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="gov-card flex flex-col rounded-xl overflow-hidden">
            <div className="p-4 border-b border-gov-border flex items-center justify-between bg-gov-bg">
              <h3 className="text-sm font-semibold text-gov-text flex items-center">
                <Droplets className="w-4 h-4 mr-2 text-amber-500" /> Effluent Water Discharge
              </h3>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                Safe
              </span>
            </div>
            <div className="p-5 flex-1 grid grid-cols-2 gap-4">
              <div className="bg-gov-surface p-3 rounded-lg border border-gov-border/60">
                <p className="text-xs text-gov-text-muted mb-1">pH Level</p>
                <p className="text-2xl font-bold text-gov-text">7.2</p>
                <p className="text-[10px] text-gov-text-muted mt-1">Limit: 5.5 - 9.0</p>
              </div>
              <div className="bg-gov-surface p-3 rounded-lg border border-gov-border/60">
                <p className="text-xs text-gov-text-muted mb-1">Total Suspended Solids</p>
                <p className="text-2xl font-bold text-gov-text">
                  42 <span className="text-sm font-normal text-gov-text-muted">mg/l</span>
                </p>
                <p className="text-[10px] text-gov-text-muted mt-1">Limit: &lt; 100 mg/l</p>
              </div>
              <div className="bg-gov-surface p-3 rounded-lg border border-gov-border/60">
                <p className="text-xs text-gov-text-muted mb-1">Chemical Oxygen Demand</p>
                <p className="text-2xl font-bold text-gov-text">
                  180 <span className="text-sm font-normal text-gov-text-muted">mg/l</span>
                </p>
                <p className="text-[10px] text-gov-text-muted mt-1">Limit: &lt; 250 mg/l</p>
              </div>
              <div className="bg-gov-surface p-3 rounded-lg border border-gov-border/60">
                <p className="text-xs text-gov-text-muted mb-1">Discharge Rate</p>
                <p className="text-2xl font-bold text-gov-text">
                  1.2 <span className="text-sm font-normal text-gov-text-muted">MLD</span>
                </p>
              </div>
            </div>
          </div>

          <div className="gov-card flex flex-col rounded-xl overflow-hidden">
            <div className="p-4 border-b border-gov-border flex items-center justify-between bg-gov-bg">
              <h3 className="text-sm font-semibold text-gov-text flex items-center">
                <TreePine className="w-4 h-4 mr-2 text-emerald-500" /> Land Reclamation & Afforestation
              </h3>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                On Track
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gov-text-muted font-medium">Mined Area Reclaimed</span>
                <span className="font-bold text-emerald-500">68%</span>
              </div>
              <div className="w-full h-3 bg-gov-bg rounded-full overflow-hidden mb-6">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '68%' }}></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gov-bg p-3.5 rounded-xl border border-gov-border text-center">
                  <h4 className="text-xl font-bold text-gov-text">450</h4>
                  <p className="text-xs text-gov-text-muted mt-0.5">Hectares Planted</p>
                </div>
                <div className="bg-gov-bg p-3.5 rounded-xl border border-gov-border text-center">
                  <h4 className="text-xl font-bold text-gov-text">125,000</h4>
                  <p className="text-xs text-gov-text-muted mt-0.5">Saplings Surviving</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
