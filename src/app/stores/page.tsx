'use client';

import React, { useState, useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import { getSessionCompanyId, CONVEX_API_TOKEN } from '@/lib/tenant';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Store,
  MapPin,
  Calendar,
} from 'lucide-react';

const OS_ACCENT = 'var(--os-500)';

/* ── Health Pill ── */
function HealthPill({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[9px] font-bold"
      style={{
        backgroundColor: ok ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
        color: ok ? 'var(--success)' : 'var(--danger)',
        border: `1px solid ${ok ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`
      }}
    >
      {ok ? '✓' : '✗'} {label}
    </span>
  );
}

/* ── Status Badge ── */
function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
      style={{
        backgroundColor: active ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
        color: active ? 'var(--success)' : 'var(--danger)',
        border: `1px solid ${active ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)'}`
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse"
        style={{ backgroundColor: active ? 'var(--success)' : 'var(--danger)' }}
      />
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}

export default function OsStoresPage() {
  const companyId = getSessionCompanyId();
  const [search, setSearch] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const stores = useQuery(
    api.osQueries.storeMaster,
    companyId
      ? {
          apiToken: CONVEX_API_TOKEN,
          companyId: companyId as Id<'companies'>,
          activeOnly: showInactive ? undefined : true,
        }
      : 'skip'
  );

  // Client-side search filter
  const filtered = useMemo(() => {
    if (!stores) return [];
    if (!search) return stores;
    const term = search.toLowerCase();
    return stores.filter(
      (s: any) =>
        s.storeName?.toLowerCase().includes(term) ||
        s.storeCode?.toLowerCase().includes(term) ||
        s.city?.toLowerCase().includes(term) ||
        s.regionName?.toLowerCase().includes(term)
    );
  }, [stores, search]);

  // Health summary metrics
  const healthSummary = useMemo(() => {
    if (!stores) return { total: 0, healthy: 0, missingAm: 0, missingHr: 0, missingTrainer: 0 };
    const active = stores.filter((s: any) => s.isActive);
    return {
      total: active.length,
      healthy: active.filter((s: any) => s.health.hasAm && s.health.hasHr && s.health.hasTrainer).length,
      missingAm: active.filter((s: any) => !s.health.hasAm).length,
      missingHr: active.filter((s: any) => !s.health.hasHr).length,
      missingTrainer: active.filter((s: any) => !s.health.hasTrainer).length,
    };
  }, [stores]);

  if (!companyId) {
    return <p className="text-sm text-[var(--text-muted)]">No company context configuration found.</p>;
  }

  const loading = stores === undefined;

  return (
    <div className="space-y-6 py-4 animate-fadeInUp stagger-1">
      {/* Page Header */}
      <div className="border-b border-[var(--border-subtle)] pb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center">
          <Store className="text-[var(--os-400)]" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
            Stores Registry
          </h1>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">
            Monitor store operational health and field assignments
          </p>
        </div>
      </div>

      {/* Health Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 animate-fadeInUp stagger-2">
        {[
          { label: 'Total Active', value: healthSummary.total, color: OS_ACCENT },
          { label: 'Fully Staffed', value: healthSummary.healthy, color: 'var(--success)' },
          { label: 'Missing AM', value: healthSummary.missingAm, color: healthSummary.missingAm > 0 ? 'var(--danger)' : 'var(--success)' },
          { label: 'Missing HRBP', value: healthSummary.missingHr, color: healthSummary.missingHr > 0 ? 'var(--warning)' : 'var(--success)' },
          { label: 'Missing Trainer', value: healthSummary.missingTrainer, color: healthSummary.missingTrainer > 0 ? 'var(--warning)' : 'var(--success)' },
        ].map((item) => (
          <div
            key={item.label}
            className="glass px-4 py-3"
          >
            <p className="text-2xl font-black font-mono-value" style={{ color: item.color }}>{loading ? '—' : item.value}</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 animate-fadeInUp stagger-3">
        <div className="relative flex-1 min-w-[260px] max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            size={14}
          />
          <input
            type="text"
            placeholder="Search stores by name, code, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-[12px] font-medium bg-[var(--input-bg)] border-[var(--border-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--os-600)]/45 transition-colors"
          />
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showInactive}
              onChange={(e) => setShowInactive(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-8 h-[18px] rounded-full bg-[var(--obsidian-600)] peer-checked:bg-[var(--os-500)] transition-colors relative">
              <div
                className="absolute top-[2px] left-[2px] w-[14px] h-[14px] rounded-full bg-slate-100 transition-transform"
                style={{ transform: showInactive ? 'translateX(14px)' : 'translateX(0)' }}
              />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">Show inactive</span>
          </label>
          <span className="text-[11px] font-bold text-[var(--text-muted)] font-mono-value">
            {loading ? '...' : `${filtered.length} stores`}
          </span>
        </div>
      </div>

      {/* Store Table */}
      <div className="glass overflow-hidden animate-fadeInUp stagger-4">
        {/* Header */}
        <div className="grid grid-cols-[1fr_80px_100px_100px_100px_auto] gap-2 px-5 py-3.5 border-b border-[var(--border-primary)] text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] bg-[var(--bg-secondary)]/50">
          <span>Store</span>
          <span>Code</span>
          <span>City</span>
          <span>Region</span>
          <span>Status</span>
          <span>Assignment Health</span>
        </div>

        {/* Rows */}
        {loading ? (
          <div className="divide-y divide-[var(--border-subtle)]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="px-5 py-5 animate-pulse">
                <div className="h-4 bg-[var(--bg-secondary)] rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-[var(--text-muted)] text-[11px] uppercase tracking-wider font-bold">
            No stores registered matching the current filters.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {filtered.map((store: any) => {
              const expanded = expandedId === store._id;
              return (
                <div key={store._id} className="transition-colors hover:bg-[var(--card-bg-hover)]">
                  <button
                    onClick={() => setExpandedId(expanded ? null : store._id)}
                    className="w-full grid grid-cols-[1fr_80px_100px_100px_100px_auto] gap-2 items-center px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5 truncate">
                      {store.storeName}
                      {expanded ? <ChevronUp size={12} className="text-[var(--text-muted)]" /> : <ChevronDown size={12} className="text-[var(--text-muted)]" />}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">{store.storeCode || '—'}</span>
                    <span className="text-[11px] text-[var(--text-secondary)] truncate">{store.city || '—'}</span>
                    <span className="text-[11px] text-[var(--text-secondary)] truncate">{store.regionName || '—'}</span>
                    <StatusBadge active={store.isActive} />
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <HealthPill ok={store.health.hasAm} label="AM" />
                      <HealthPill ok={store.health.hasHr} label="HR" />
                      <HealthPill ok={store.health.hasTrainer} label="Trainer" />
                    </div>
                  </button>

                  {/* Expanded detail widget */}
                  {expanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 space-y-4">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--os-500)] pt-2">
                        Operational Mapping Assignments
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <AssignmentCard label="Area Manager" id={store.assignments.amId} name={store.assignments.amName} />
                        <AssignmentCard label="HRBP" id={store.assignments.hrbp1Id} name={store.assignments.hrbp1Name} />
                        <AssignmentCard label="Trainer" id={store.assignments.trainer1Id} name={store.assignments.trainer1Name} />
                        <AssignmentCard label="Regional Trainer" id={store.assignments.regionalTrainerId} name={store.assignments.regionalTrainerName} />
                        <AssignmentCard label="Regional HR" id={store.assignments.regionalHrId} name={store.assignments.regionalHrName} />
                        <AssignmentCard label="HR Head" id={store.assignments.hrHeadId} name={store.assignments.hrHeadName} />
                      </div>
                      <div className="flex items-center gap-5 text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Store size={12} className="text-[var(--os-500)]" /> Format: {store.storeFormat || '—'}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} className="text-[var(--os-500)]" /> State: {store.state || '—'}</span>
                        <span className="flex items-center gap-1"><Calendar size={12} className="text-[var(--os-500)]" /> Updated: {store.updatedAt ? new Date(store.updatedAt).toLocaleDateString() : '—'}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function AssignmentCard({ label, id, name }: { label: string; id?: string; name?: string }) {
  const assigned = !!(id || name);
  return (
    <div
      className="rounded-lg border px-3 py-2.5"
      style={{
        backgroundColor: assigned ? 'rgba(16,185,129,0.01)' : 'rgba(239,68,68,0.01)',
        borderColor: assigned ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
      }}
    >
      <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-1">{label}</p>
      <p className="text-[11px] font-bold truncate" style={{ color: assigned ? 'var(--text-primary)' : 'var(--danger)' }}>
        {name || (id ? `ID: ${id}` : 'Not Configured')}
      </p>
    </div>
  );
}
