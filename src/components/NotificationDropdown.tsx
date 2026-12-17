import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, AlertTriangle, FileText, Clock, ShieldCheck, 
  Activity, CheckCheck, ChevronRight 
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NotificationItem {
  id: string;
  category: 'risk' | 'paperwork' | 'request';
  title: string;
  message: string;
  time: string;
  severity?: 'critical' | 'warning' | 'info';
  read: boolean;
}

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'risk' | 'paperwork' | 'request'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      category: 'risk',
      title: 'Critical Slope Shift Warning',
      message: 'Rajmahal OCP Section 4 slope displacement rate exceeded 2.4mm/hr threshold.',
      time: '12 min ago',
      severity: 'critical',
      read: false,
    },
    {
      id: 'n2',
      category: 'paperwork',
      title: 'Statutory Form IV Due Tomorrow',
      message: 'Quarterly environmental compliance certificate pending DGMS upload.',
      time: '45 min ago',
      severity: 'warning',
      read: false,
    },
    {
      id: 'n3',
      category: 'request',
      title: 'Blasting Clearance Authorization',
      message: 'Sub-divisional magistrate clearance requested for Jharia Colliery expansion.',
      time: '2 hrs ago',
      severity: 'info',
      read: false,
    },
    {
      id: 'n4',
      category: 'risk',
      title: 'PM10 Air Quality Alert',
      message: 'Eastern coal corridor particulate sensor logged 145 µg/m³ (Hazardous).',
      time: '4 hrs ago',
      severity: 'warning',
      read: true,
    },
    {
      id: 'n5',
      category: 'paperwork',
      title: 'Mine Safety Audit Verification',
      message: 'DGMS nodal inspector approved statutory ventilation ledger for Sector 7.',
      time: 'Yesterday',
      severity: 'info',
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const filteredNotifications =
    filter === 'all'
      ? notifications
      : notifications.filter((n) => n.category === filter);

  return (
    <div ref={containerRef} className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative flex items-center justify-center w-9 h-9 rounded-lg border transition-all outline-none",
          isOpen
            ? "bg-gov-surface border-amber-500/50 text-amber-500 shadow-sm"
            : "bg-gov-surface/80 border-gov-border text-gov-text-muted hover:text-gov-text hover:border-gov-border/80"
        )}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white shadow-sm ring-2 ring-gov-surface">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full right-0 mt-2 w-88 bg-gov-surface border border-gov-border rounded-xl shadow-2xl overflow-hidden backdrop-blur-md"
          >
            {/* Header */}
            <div className="p-3.5 border-b border-gov-border flex items-center justify-between bg-gov-bg/60">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-gov-text">Compliance Alerts</h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-bold bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full border border-amber-500/20">
                    {unreadCount} pending
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 text-[11px] font-semibold text-amber-500 hover:text-amber-400 transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center border-b border-gov-border bg-gov-surface px-2 py-1 gap-1 text-[11px] font-medium">
              {[
                { id: 'all', label: 'All' },
                { id: 'risk', label: 'Risks' },
                { id: 'paperwork', label: 'Paperwork' },
                { id: 'request', label: 'Requests' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={cn(
                    "px-2.5 py-1 rounded-md transition-colors",
                    filter === tab.id
                      ? "bg-amber-500 text-zinc-950 font-bold shadow-sm"
                      : "text-gov-text-muted hover:text-gov-text hover:bg-gov-bg"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Notification List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-gov-border/60">
              {filteredNotifications.length === 0 ? (
                <div className="p-6 text-center text-xs text-gov-text-muted">
                  No notifications in this category.
                </div>
              ) : (
                filteredNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markAsRead(notif.id)}
                    className={cn(
                      "p-3.5 flex items-start gap-3 hover:bg-gov-bg/60 transition-colors cursor-pointer",
                      !notif.read && "bg-amber-500/[0.03]"
                    )}
                  >
                    <div
                      className={cn(
                        "p-2 rounded-lg shrink-0 mt-0.5",
                        notif.severity === 'critical'
                          ? "bg-red-500/10 text-red-500 border border-red-500/20"
                          : notif.severity === 'warning'
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      )}
                    >
                      {notif.category === 'risk' ? (
                        <AlertTriangle className="w-4 h-4" />
                      ) : notif.category === 'paperwork' ? (
                        <FileText className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className={cn(
                          "text-xs font-semibold truncate",
                          notif.read ? "text-zinc-400" : "text-gov-text"
                        )}>
                          {notif.title}
                        </p>
                        {!notif.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        )}
                      </div>

                      <p className="text-[11px] text-gov-text-muted mt-0.5 leading-snug line-clamp-2">
                        {notif.message}
                      </p>

                      <div className="flex items-center justify-between mt-1.5 text-[10px] text-zinc-500">
                        <span className="uppercase font-medium tracking-wider">
                          {notif.category}
                        </span>
                        <span>{notif.time}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-gov-border bg-gov-bg/50 text-center">
              <span className="text-[10px] text-gov-text-muted">
                Audited & synced with DGMS Regulatory Gateway
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
