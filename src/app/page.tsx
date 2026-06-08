'use client';

import React, { useEffect, useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import type { Id } from '../../convex/_generated/dataModel';
import { getSessionCompanyId, CONVEX_API_TOKEN } from '@/lib/tenant';
import {
  ExternalLink,
  ShieldCheck,
  Award,
  Sparkles,
  Terminal,
  Store,
  Users,
  Compass,
  AlertOctagon,
} from 'lucide-react';

const OS_ACCENT = 'var(--os-500)';

/* ── App Launcher Definition ── */
interface SubApp {
  name: string;
  url: string;
  description: string;
  accent: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}

const subApps: SubApp[] = [
  {
    name: 'Prism Intelligence',
    url: process.env.NEXT_PUBLIC_INTELLIGENCE_URL || 'http://localhost:3000',
    description: 'AI-Native telemetry dashboard, audit analysis, and operational health scoring.',
    accent: '#10B37D',
    icon: Sparkles,
  },
  {
    name: 'Prism Escalations',
    url: process.env.NEXT_PUBLIC_ESCALATIONS_URL || 'http://localhost:3002',
    description: 'Critical issue workflow management, ticket assignments, and CAPA follow-ups.',
    accent: '#F59E0B',
    icon: ShieldCheck,
  },
  {
    name: 'Prism Tracker',
    url: process.env.NEXT_PUBLIC_TRACKER_URL || 'http://localhost:3004',
    description: 'Field compliance monitoring, geo-tracked audits, and task reminders.',
    accent: '#3B82F6',
    icon: Compass,
  },
  {
    name: 'Prism Learning',
    url: process.env.NEXT_PUBLIC_LEARNING_URL || 'http://localhost:3005',
    description: 'Ingestion of ZingHR employee training courses, LMS matches, and scorecards.',
    accent: '#8B5CF6',
    icon: Award,
  },
];

/* ── Sub-App Launcher Card ── */
function SubAppCard({ app }: { app: SubApp }) {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    let active = true;
    const checkStatus = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        await fetch(`${app.url}/favicon.ico?_=${Date.now()}`, {
          method: 'GET',
          mode: 'no-cors',
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (active) setStatus('online');
      } catch {
        if (active) setStatus('offline');
      }
    };
    checkStatus();
    const id = setInterval(checkStatus, 10000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [app.url]);

  const IconComponent = app.icon;
  const generateToken = useMutation(api.sso.generateSsoToken);
  const [launching, setLaunching] = useState(false);

  const handleLaunch = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      setLaunching(true);
      const token = await generateToken();
      const separator = app.url.includes('?') ? '&' : '?';
      window.open(`${app.url}${separator}sso_token=${token}`, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error("Failed to launch app with SSO token", err);
      // Fallback: launch without token
      window.open(app.url, '_blank', 'noopener,noreferrer');
    } finally {
      setLaunching(false);
    }
  };

  return (
    <div className="glass-interactive p-6 flex flex-col justify-between h-[190px]">
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8.5 h-8.5 rounded-lg flex items-center justify-center border"
              style={{
                backgroundColor: `${app.accent}12`,
                borderColor: `${app.accent}20`,
              }}
            >
              <IconComponent size={15} color={app.accent} />
            </div>
            <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">{app.name}</h3>
          </div>
          <span className="flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status === 'online'
                  ? 'bg-[var(--success)] shadow-[0_0_8px_var(--success)] animate-pulse'
                  : status === 'offline'
                  ? 'bg-[var(--danger)] shadow-[0_0_8px_var(--danger)]'
                  : 'bg-slate-600'
              }`}
            />
            <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
              {status}
            </span>
          </span>
        </div>
        <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
          {app.description}
        </p>
      </div>

      <button
        onClick={handleLaunch}
        disabled={launching}
        className="flex items-center justify-center gap-1.5 w-full py-2 bg-[var(--bg-tertiary)] hover:bg-[var(--obsidian-600)] border border-[var(--border-subtle)] rounded-xl text-[10px] font-bold text-[var(--text-primary)] transition-colors uppercase tracking-widest disabled:opacity-50"
      >
        {launching ? "Authenticating..." : "Launch Module"}
        <ExternalLink size={10} className="text-[var(--text-muted)] group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}

/* ── KPI Card ── */
function KpiCard({
  label,
  value,
  sub,
  accent,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  sub?: string;
  accent?: string;
  icon: React.ComponentType<{ size?: number; className?: string; color?: string }>;
}) {
  return (
    <div className="glass p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <Icon size={16} color={accent || OS_ACCENT} />
        </div>
      </div>
      <p className="text-3xl font-black font-mono-value tracking-tight leading-none mb-2" style={{ color: accent || 'var(--text-primary)' }}>
        {value}
      </p>
      <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">{label}</p>
      {sub && <p className="text-[10px] text-[var(--text-tertiary)] font-medium">{sub}</p>}
    </div>
  );
}

export default function LauncherPage() {
  const companyId = getSessionCompanyId();

  const overview = useQuery(
    api.osQueries.overview,
    companyId
      ? { apiToken: CONVEX_API_TOKEN, companyId: companyId as Id<'companies'> }
      : 'skip'
  );

  const loading = overview === undefined;

  return (
    <div className="space-y-8 py-4 animate-fadeInUp stagger-1">
      {/* Page Header */}
      <div className="border-b border-[var(--border-subtle)] pb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center">
          <Terminal className="text-[var(--os-400)]" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
            PRISM <span className="text-[var(--os-500)]">OS</span> Command Centre
          </h1>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">
            Master Launcher and Governance Portal
          </p>
        </div>
      </div>

      {/* Sub-app Launcher Section */}
      <section className="space-y-4 animate-fadeInUp stagger-2">
        <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Standalone Modules Launcher
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subApps.map((app) => (
            <SubAppCard key={app.name} app={app} />
          ))}
        </div>
      </section>

      {/* Shared Data KPIs Section */}
      <section className="space-y-4 animate-fadeInUp stagger-3">
        <h2 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Master Database Telemetry (Convex)
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              label="Active Stores"
              value={overview.totals.activeStores}
              sub={`of ${overview.totals.stores} total`}
              accent="var(--success)"
              icon={Store}
            />
            <KpiCard
              label="Active Employees"
              value={overview.totals.activeEmployees}
              sub={`of ${overview.totals.employees} total`}
              accent="var(--os-400)"
              icon={Users}
            />
            <KpiCard
              label="Regions & Cities"
              value={overview.totals.regions}
              sub={`${overview.totals.departments} departments`}
              accent={OS_ACCENT}
              icon={Compass}
            />
            <KpiCard
              label="Data Quality Warnings"
              value={overview.dataQuality.totalIssues}
              sub={overview.dataQuality.totalIssues > 0 ? 'Requires reconciliation' : 'All clear'}
              accent={overview.dataQuality.totalIssues > 0 ? 'var(--danger)' : 'var(--success)'}
              icon={overview.dataQuality.totalIssues > 0 ? AlertOctagon : ShieldCheck}
            />
          </div>
        )}
      </section>
    </div>
  );
}
