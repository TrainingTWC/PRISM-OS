'use client';

import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import { getSessionCompanyId, CONVEX_API_TOKEN } from '@/lib/tenant';
import {
  Activity,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';

const OS_ACCENT = 'var(--os-500)';

export default function OsDataQualityPage() {
  const companyId = getSessionCompanyId();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const report = useQuery(
    api.osQueries.dataQualityReport,
    companyId
      ? {
          apiToken: CONVEX_API_TOKEN,
          companyId: companyId as Id<'companies'>,
        }
      : 'skip'
  );

  if (!companyId) {
    return <p className="text-sm text-[var(--text-muted)]">No company context configuration found.</p>;
  }

  const loading = report === undefined;

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    {
      id: 'duplicateStoreCodes',
      title: 'Duplicate Store Codes',
      severity: 'critical' as const,
      count: report?.duplicateStoreCodes?.length ?? 0,
      description: 'Multiple stores using the exact same store identification code in the master registry.',
      data: report?.duplicateStoreCodes,
      headers: ['Store Code', 'Stores Found'],
      renderRow: (item: any) => (
        <tr key={item.storeCode} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-mono font-bold text-[var(--text-primary)]">{item.storeCode}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">
            {item.stores.map((s: any) => `${s.storeName} (${s.city})`).join(' · ')}
          </td>
        </tr>
      ),
    },
    {
      id: 'duplicateEmployeeCodes',
      title: 'Duplicate Employee Codes',
      severity: 'critical' as const,
      count: report?.duplicateEmployeeCodes?.length ?? 0,
      description: 'Multiple employee records sharing the same unique employee identification code.',
      data: report?.duplicateEmployeeCodes,
      headers: ['Employee Code', 'Employees Found'],
      renderRow: (item: any) => (
        <tr key={item.employeeCode} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-mono font-bold text-[var(--text-primary)]">{item.employeeCode}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">
            {item.employees.map((e: any) => `${e.name} (${e.email || 'No email'})`).join(' · ')}
          </td>
        </tr>
      ),
    },
    {
      id: 'storesMissingAm',
      title: 'Stores Missing Area Manager (AM)',
      severity: 'warning' as const,
      count: report?.storesMissingAm?.length ?? 0,
      description: 'Active stores currently lacking an assigned Area Manager (AM) reference.',
      data: report?.storesMissingAm,
      headers: ['Store Name', 'Store Code', 'City', 'Region'],
      renderRow: (item: any) => (
        <tr key={item._id} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-bold text-[var(--text-primary)]">{item.storeName}</td>
          <td className="px-4 py-3 font-mono text-[var(--text-muted)]">{item.storeCode || '—'}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.city}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.regionName || '—'}</td>
        </tr>
      ),
    },
    {
      id: 'storesMissingHr',
      title: 'Stores Missing HRBP',
      severity: 'warning' as const,
      count: report?.storesMissingHr?.length ?? 0,
      description: 'Active stores lacking a mapped HR Business Partner (HRBP) assignment.',
      data: report?.storesMissingHr,
      headers: ['Store Name', 'Store Code', 'City', 'Region'],
      renderRow: (item: any) => (
        <tr key={item._id} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-bold text-[var(--text-primary)]">{item.storeName}</td>
          <td className="px-4 py-3 font-mono text-[var(--text-muted)]">{item.storeCode || '—'}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.city}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.regionName || '—'}</td>
        </tr>
      ),
    },
    {
      id: 'storesMissingTrainer',
      title: 'Stores Missing Trainer',
      severity: 'warning' as const,
      count: report?.storesMissingTrainer?.length ?? 0,
      description: 'Active stores without an assigned Trainer mapping.',
      data: report?.storesMissingTrainer,
      headers: ['Store Name', 'Store Code', 'City', 'Region'],
      renderRow: (item: any) => (
        <tr key={item._id} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-bold text-[var(--text-primary)]">{item.storeName}</td>
          <td className="px-4 py-3 font-mono text-[var(--text-muted)]">{item.storeCode || '—'}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.city}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.regionName || '—'}</td>
        </tr>
      ),
    },
    {
      id: 'employeesMissingStore',
      title: 'Employees Without Store Assignment',
      severity: 'info' as const,
      count: report?.employeesMissingStore?.length ?? 0,
      description: 'Active profiles with no designated store references mapped in the registry.',
      data: report?.employeesMissingStore,
      headers: ['Name', 'Employee Code', 'Email', 'Department'],
      renderRow: (item: any) => (
        <tr key={item._id} className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <td className="px-4 py-3 font-bold text-[var(--text-primary)]">{item.name}</td>
          <td className="px-4 py-3 font-mono text-[var(--text-muted)]">{item.employeeCode || '—'}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.email || '—'}</td>
          <td className="px-4 py-3 text-[var(--text-secondary)]">{item.department || '—'}</td>
        </tr>
      ),
    },
  ];

  const totalIssues = sections.reduce((sum, s) => sum + s.count, 0);

  return (
    <div className="space-y-6 py-4 animate-fadeInUp stagger-1">
      {/* Page Header */}
      <div className="border-b border-[var(--border-subtle)] pb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center">
          <Activity className="text-[var(--os-400)]" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
            Data Quality Report
          </h1>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">
            Perform registry checks and diagnostic audits on master data
          </p>
        </div>
      </div>

      {/* Overview Banner */}
      {loading ? (
        <div className="h-16 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 animate-pulse" />
      ) : totalIssues > 0 ? (
        <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-rose-950/30 bg-rose-950/10 animate-fadeInUp stagger-2">
          <ShieldAlert className="text-[var(--danger)] flex-shrink-0" size={20} />
          <div>
            <p className="text-xs font-bold text-[var(--text-primary)]">
              Found {totalIssues} inconsistencies in Master Data
            </p>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5 font-bold uppercase tracking-wider">
              Review individual sections below to reconcile and clean up database configurations.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-emerald-950/30 bg-emerald-950/10 animate-fadeInUp stagger-2">
          <CheckCircle2 className="text-[var(--success)] flex-shrink-0" size={20} />
          <div>
            <p className="text-xs font-bold text-[var(--text-primary)]">All data quality audits passed</p>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5 font-bold uppercase tracking-wider">
              No duplicate identifiers, missing assignments, or unlinked profiles found.
            </p>
          </div>
        </div>
      )}

      {/* Sections List */}
      <div className="space-y-3 animate-fadeInUp stagger-3">
        {sections.map((sec) => {
          const expanded = expandedSection === sec.id;
          const critical = sec.severity === 'critical';
          const warning = sec.severity === 'warning';

          const pillBg = critical
            ? 'rgba(239,68,68,0.08)'
            : warning
            ? 'rgba(245,158,11,0.08)'
            : 'rgba(59,130,246,0.08)';
          const pillColor = critical ? 'var(--danger)' : warning ? 'var(--warning)' : 'var(--os-400)';
          const borderStyle = critical
            ? 'border-rose-950/35'
            : warning
            ? 'border-amber-950/30'
            : 'border-[var(--border-subtle)]';

          return (
            <div
              key={sec.id}
              className={`rounded-2xl border bg-[var(--bg-secondary)]/10 overflow-hidden transition-all duration-200 ${
                expanded ? 'border-[var(--border-primary)] bg-[var(--bg-secondary)]/30' : borderStyle
              }`}
            >
              {/* Accordion Trigger */}
              <button
                onClick={() => toggleSection(sec.id)}
                disabled={loading || sec.count === 0}
                className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${
                  sec.count > 0 ? 'cursor-pointer hover:bg-[var(--card-bg-hover)]' : 'opacity-40'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: pillColor, boxShadow: `0 0 6px ${pillColor}35` }}
                  />
                  <div>
                    <h3 className="text-xs font-bold text-[var(--text-primary)] leading-snug">{sec.title}</h3>
                    <p className="text-[10px] text-[var(--text-muted)] font-medium leading-relaxed mt-0.5">
                      {sec.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-black font-mono-value border"
                    style={{ backgroundColor: pillBg, color: pillColor, borderColor: `${pillColor}20` }}
                  >
                    {sec.count}
                  </span>
                  {sec.count > 0 && (
                    <div className="text-[var(--text-muted)]">
                      {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  )}
                </div>
              </button>

              {/* Table Data list */}
              {expanded && sec.data && (
                <div className="border-t border-[var(--border-primary)] bg-[var(--bg-secondary)]/45 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border-primary)] text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)] bg-[var(--bg-primary)]/40">
                        {sec.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {sec.data.map((item: any) => sec.renderRow(item))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
