import React from 'react';
import { aiRiskPredictions } from '../data/mockData';
import { BrainCircuit, AlertTriangle, TrendingUp, Radar } from 'lucide-react';

export function AiRisk() {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">AI Risk & Predictive Alerts</h2>
          <p className="text-sm text-gov-text-muted mt-1">
            Machine Learning models predicting safety and environmental violations.
          </p>
        </div>
        <div className="flex items-center text-xs font-medium text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
          <BrainCircuit className="w-4 h-4 mr-2" /> Models Retrained: 2 Hours Ago
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="gov-card p-6 flex flex-col justify-center items-center text-center rounded-xl">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-full mb-3 border border-red-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="text-3xl font-bold text-gov-text">3</div>
          <div className="text-sm text-gov-text-muted font-medium mt-1">High-Probability Risks</div>
        </div>

        <div className="gov-card p-6 flex flex-col justify-center items-center text-center rounded-xl">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full mb-3 border border-amber-500/20">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="text-3xl font-bold text-gov-text">82%</div>
          <div className="text-sm text-gov-text-muted font-medium mt-1">Model Accuracy (Last 30 Days)</div>
        </div>

        <div className="gov-card p-6 flex flex-col justify-center items-center text-center rounded-xl">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full mb-3 border border-amber-500/20">
            <Radar className="w-6 h-6" />
          </div>
          <div className="text-3xl font-bold text-gov-text">15+</div>
          <div className="text-sm text-gov-text-muted font-medium mt-1">Data Sources Analyzed</div>
        </div>
      </div>

      <div className="gov-card flex-1 flex flex-col overflow-hidden rounded-xl">
        <div className="px-5 py-4 border-b border-gov-border flex justify-between items-center bg-gov-surface">
          <h3 className="font-semibold text-gov-text">Active Predictions</h3>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="gov-table-header">
                <th className="px-5 py-3 border-b border-gov-border">Risk ID</th>
                <th className="px-5 py-3 border-b border-gov-border">Mine</th>
                <th className="px-5 py-3 border-b border-gov-border">Risk Type</th>
                <th className="px-5 py-3 border-b border-gov-border">Probability</th>
                <th className="px-5 py-3 border-b border-gov-border">Timeframe</th>
                <th className="px-5 py-3 border-b border-gov-border">Key Factors (Explainability)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gov-border bg-gov-surface text-sm">
              {aiRiskPredictions.map((pred) => (
                <tr key={pred.id} className="hover:bg-gov-bg transition-colors">
                  <td className="px-5 py-4 font-medium text-gov-text">{pred.id}</td>
                  <td className="px-5 py-4 text-gov-text-muted">
                    {pred.mine} <span className="text-xs">({pred.subsidiary})</span>
                  </td>
                  <td className="px-5 py-4 font-medium text-gov-text">{pred.riskType}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center">
                      <div className="w-20 bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full mr-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pred.probability > 80
                              ? 'bg-red-500'
                              : pred.probability > 60
                              ? 'bg-amber-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${pred.probability}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-xs text-gov-text">{pred.probability}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gov-text-muted">{pred.timeframe}</td>
                  <td className="px-5 py-4">
                    <ul className="list-disc list-inside text-xs text-zinc-500 space-y-0.5">
                      {pred.factors.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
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
