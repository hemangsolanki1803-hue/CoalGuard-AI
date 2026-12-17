import React, { useState } from "react";
import { complianceForms } from "../data/mockData";
import {
  FileText,
  CheckCircle2,
  Clock,
  UploadCloud,
  AlertTriangle,
  Activity,
  MapPin,
  Camera,
  ShieldAlert,
  Wrench,
  Check,
  User,
} from "lucide-react";
import { cn } from "../lib/utils";

const mockFieldReports = [
  {
    id: "FR-104",
    mine: "Rajmahal OCP",
    inspector: "A. Kumar",
    location: "Sector 4B - Pit Edge",
    hazard: "Slope Instability",
    severity: "High",
    time: "10 mins ago",
    image: true,
  },
  {
    id: "FR-103",
    mine: "Block II Project",
    inspector: "S. Das",
    location: "Vent Shaft 2",
    hazard: "Abnormal Gas Levels",
    severity: "Critical",
    time: "2 hours ago",
    image: false,
  },
  {
    id: "FR-102",
    mine: "Gevra OCP",
    inspector: "M. Patel",
    location: "Haul Road 7",
    hazard: "Excessive Dust PM10",
    severity: "Medium",
    time: "Yesterday",
    image: true,
  },
];

const mockCARs = [
  {
    id: "CAR-892",
    relatedTo: "FR-103 (Gas Levels)",
    assigned: "Ventilation Team",
    status: "In Progress",
    deadline: "Today, 18:00",
    progress: 45,
  },
  {
    id: "CAR-891",
    relatedTo: "FR-104 (Slope Instability)",
    assigned: "Geotech Division",
    status: "Pending",
    deadline: "Tomorrow, 12:00",
    progress: 10,
  },
];

export function Compliance() {
  const [activeTab, setActiveTab] = useState<
    "Overview" | "Filings" | "Field Reports" | "CARs"
  >("Overview");

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="mb-6 flex justify-between items-end shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">
            Compliance Command Center
          </h2>
          <p className="text-sm text-gov-text-muted mt-1">
            AI-driven governance, statutory filings, and field inspection sync.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 text-sm font-medium bg-amber-500 text-zinc-950 font-bold rounded-lg hover:bg-amber-400 transition-colors shadow-sm">
          <UploadCloud className="w-4 h-4 mr-2" /> Upload Document
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 border-b border-gov-border mb-6 shrink-0">
        {["Overview", "Filings", "Field Reports", "CARs"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              "pb-3 text-sm font-medium transition-colors relative",
              activeTab === tab
                ? "text-amber-500"
                : "text-gov-text-muted hover:text-gov-text",
            )}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-auto pr-2 pb-6">
        {/* OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <div className="space-y-6">
            {/* Top Metrics row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="gov-card p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-gov-text-muted font-medium mb-1">
                    Global Compliance Score
                  </p>
                  <h3 className="text-3xl font-bold text-emerald-500">92%</h3>
                </div>
                <div className="h-14 w-14 rounded-full border-4 border-emerald-500/20 flex items-center justify-center border-t-emerald-500">
                  <Activity className="text-emerald-500 w-6 h-6" />
                </div>
              </div>

              <div className="gov-card p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-gov-text-muted font-medium mb-1">
                    Critical Deadlines (7d)
                  </p>
                  <h3 className="text-3xl font-bold text-amber-500">3</h3>
                </div>
                <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <Clock className="text-amber-500 w-6 h-6" />
                </div>
              </div>

              <div className="gov-card p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-gov-text-muted font-medium mb-1">
                    Active AI Warnings
                  </p>
                  <h3 className="text-3xl font-bold text-rose-500">2</h3>
                </div>
                <div className="h-12 w-12 rounded-xl bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <ShieldAlert className="text-rose-500 w-6 h-6" />
                </div>
              </div>
            </div>

            {/* AI Risk Warnings */}
            <h3 className="text-lg font-semibold text-gov-text mt-8 mb-4">
              AI Predictive Risk Analysis
            </h3>
            <div className="space-y-3">
              <div className="gov-card p-4 rounded-xl border-l-4 border-l-rose-500 flex items-start">
                <AlertTriangle className="w-5 h-5 text-rose-500 mr-3 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gov-text">
                    Audit Risk: Block II Project
                  </h4>
                  <p className="text-sm text-gov-text-muted mt-1">
                    Mine has missed 2 consecutive ventilation checks this month.
                    89% probability of DGMS penalty if not rectified in 48 hours.
                  </p>
                </div>
                <button className="ml-auto text-xs bg-rose-500/10 text-rose-500 px-3 py-1.5 rounded-lg font-medium hover:bg-rose-500/20 border border-rose-500/20 shrink-0">
                  Generate CAR
                </button>
              </div>

              <div className="gov-card p-4 rounded-xl border-l-4 border-l-amber-500 flex items-start">
                <AlertTriangle className="w-5 h-5 text-amber-500 mr-3 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gov-text">
                    Deadline Risk: Rajmahal OCP
                  </h4>
                  <p className="text-sm text-gov-text-muted mt-1">
                    Form V (Annual Return) deadline is approaching (Oct 1).
                    Previous submissions for this mine have averaged 4 days late.
                  </p>
                </div>
                <button className="ml-auto text-xs bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-lg font-medium hover:bg-amber-500/20 border border-amber-500/20 shrink-0">
                  Send Reminder
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FILINGS TAB */}
        {activeTab === "Filings" && (
          <div className="gov-card rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="gov-table-header">
                  <th className="px-5 py-3 border-b border-gov-border">Form ID</th>
                  <th className="px-5 py-3 border-b border-gov-border">Type</th>
                  <th className="px-5 py-3 border-b border-gov-border">Mine</th>
                  <th className="px-5 py-3 border-b border-gov-border">Deadline</th>
                  <th className="px-5 py-3 border-b border-gov-border">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gov-border bg-gov-surface text-sm">
                {complianceForms.map((form) => (
                  <tr key={form.id} className="hover:bg-gov-bg transition-colors">
                    <td className="px-5 py-4 font-medium text-gov-text">{form.id}</td>
                    <td className="px-5 py-4 text-gov-text flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-gov-text-muted" />
                      {form.form}
                    </td>
                    <td className="px-5 py-4 text-gov-text-muted">{form.mine}</td>
                    <td className="px-5 py-4 text-gov-text-muted">{form.deadline}</td>
                    <td className="px-5 py-4">
                      {form.status === "Verified" || form.status === "Approved" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> {form.status}
                        </span>
                      ) : form.status === "Pending" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          <Clock className="w-3 h-3 mr-1" /> {form.status}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          {form.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* FIELD REPORTS TAB */}
        {activeTab === "Field Reports" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm text-gov-text-muted">
                Live feed of geo-tagged reports from the mobile inspector app.
              </p>
              <button className="flex items-center px-3.5 py-1.5 text-sm font-medium bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600/20 border border-emerald-500/20 rounded-lg transition-colors">
                <UploadCloud className="w-4 h-4 mr-2" /> Submit Inspection Report
              </button>
            </div>
            {mockFieldReports.map((report) => (
              <div
                key={report.id}
                className="gov-card p-5 rounded-xl flex flex-col md:flex-row md:items-center gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-gov-text bg-gov-bg px-2 py-1 rounded">
                      {report.id}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded",
                        report.severity === "Critical"
                          ? "bg-rose-500/10 text-rose-500"
                          : report.severity === "High"
                          ? "bg-orange-500/10 text-orange-500"
                          : "bg-amber-500/10 text-amber-500",
                      )}
                    >
                      {report.severity} Hazard
                    </span>
                    <span className="text-xs text-gov-text-muted flex items-center ml-auto">
                      <Clock className="w-3 h-3 mr-1" /> {report.time}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-gov-text">{report.hazard}</h4>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-gov-text-muted">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1.5" /> {report.mine} ({report.location})
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1.5" /> Inspector: {report.inspector}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {report.image && (
                    <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-gov-bg text-gov-text-muted hover:text-amber-500 transition-colors">
                      <Camera className="w-5 h-5" />
                    </button>
                  )}
                  <button className="px-4 py-2 bg-gov-surface border border-gov-border hover:bg-gov-bg rounded-lg text-sm font-medium text-gov-text transition-colors shadow-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CARs TAB */}
        {activeTab === "CARs" && (
          <div className="grid grid-cols-1 gap-4">
            {mockCARs.map((car) => (
              <div key={car.id} className="gov-card p-5 rounded-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-gov-text">{car.id}</h4>
                    <p className="text-sm text-gov-text-muted mt-0.5">
                      Related to: {car.relatedTo}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium px-2.5 py-1 rounded-full flex items-center",
                      car.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-amber-500/10 text-amber-500",
                    )}
                  >
                    {car.status === "Completed" ? (
                      <Check className="w-3 h-3 mr-1" />
                    ) : (
                      <Wrench className="w-3 h-3 mr-1" />
                    )}
                    {car.status}
                  </span>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gov-text-muted">Progress</span>
                    <span className="font-medium text-gov-text">{car.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gov-bg rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        car.progress === 100 ? "bg-emerald-500" : "bg-amber-500",
                      )}
                      style={{ width: `${car.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gov-text-muted">
                    <User className="w-4 h-4 mr-2" /> Assigned: {car.assigned}
                  </div>
                  <div className="flex items-center text-gov-text-muted">
                    <Clock className="w-4 h-4 mr-2" /> Deadline: {car.deadline}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
