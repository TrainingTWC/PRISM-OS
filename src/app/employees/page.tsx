'use client';

import React, { useState, useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import type { Id } from '../../../convex/_generated/dataModel';
import { getSessionCompanyId, CONVEX_API_TOKEN } from '@/lib/tenant';
import {
  Search,
  Users,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';

const OS_ACCENT = 'var(--os-500)';

/* ── Status Pill ── */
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
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: active ? 'var(--success)' : 'var(--danger)' }}
      />
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}

export default function OsEmployeesPage() {
  const companyId = getSessionCompanyId();
  const [search, setSearch] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  const [selectedDept, setSelectedDept] = useState('ALL');

  const employees = useQuery(
    api.osQueries.employeeMaster,
    companyId
      ? {
          apiToken: CONVEX_API_TOKEN,
          companyId: companyId as Id<'companies'>,
          activeOnly: showInactive ? undefined : true,
        }
      : 'skip'
  );

  // Derive unique departments list
  const departmentsList = useMemo(() => {
    if (!employees) return [];
    const depts = new Set<string>();
    employees.forEach((e: any) => {
      if (e.department) depts.add(e.department);
    });
    return Array.from(depts).sort();
  }, [employees]);

  // Client-side search and department filters
  const filtered = useMemo(() => {
    if (!employees) return [];
    let list = employees;
    if (selectedDept !== 'ALL') {
      list = list.filter((e: any) => e.department === selectedDept);
    }
    if (search) {
      const term = search.toLowerCase();
      list = list.filter(
        (e: any) =>
          e.name?.toLowerCase().includes(term) ||
          e.email?.toLowerCase().includes(term) ||
          e.employeeCode?.toLowerCase().includes(term)
      );
    }
    return list;
  }, [employees, search, selectedDept]);

  // Sync / Quality Stats
  const stats = useMemo(() => {
    if (!employees) return { total: 0, missingStore: 0, activeCount: 0 };
    return {
      total: employees.length,
      missingStore: employees.filter((e: any) => e.isActive && !e.storeId).length,
      activeCount: employees.filter((e: any) => e.isActive).length,
    };
  }, [employees]);

  if (!companyId) {
    return <p className="text-sm text-[var(--text-muted)]">No company context configuration found.</p>;
  }

  const loading = employees === undefined;

  return (
    <div className="space-y-6 py-4 animate-fadeInUp stagger-1">
      {/* Page Header */}
      <div className="border-b border-[var(--border-subtle)] pb-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center">
          <Users className="text-[var(--os-400)]" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
            Employee Registry
          </h1>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">
            Review employee mappings and profile configurations
          </p>
        </div>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeInUp stagger-2">
        {[
          { label: 'Total Registered', value: stats.total, color: 'var(--text-primary)' },
          { label: 'Active Personnel', value: stats.activeCount, color: OS_ACCENT },
          { label: 'Missing Store Mapping', value: stats.missingStore, color: stats.missingStore > 0 ? 'var(--danger)' : 'var(--success)' },
        ].map((item) => (
          <div
            key={item.label}
            className="glass px-5 py-3.5"
          >
            <p className="text-2xl font-black font-mono-value" style={{ color: item.color }}>{loading ? '—' : item.value}</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Filter and Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 animate-fadeInUp stagger-3">
        <div className="flex flex-1 flex-wrap items-center gap-3 min-w-[300px]">
          {/* Search Box */}
          <div className="relative flex-1 max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              size={14}
            />
            <input
              type="text"
              placeholder="Search by name, email, or employee code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border text-[12px] font-medium bg-[var(--input-bg)] border-[var(--border-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--os-600)]/45 transition-colors"
            />
          </div>

          {/* Department Filter */}
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border text-[12px] font-medium bg-[var(--input-bg)] border-[var(--border-primary)] text-[var(--text-secondary)] focus:outline-none focus:border-[var(--os-600)]/45 cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            {departmentsList.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Checkbox controls */}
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
            {loading ? '...' : `${filtered.length} employees`}
          </span>
        </div>
      </div>

      {/* Employees Datatable */}
      <div className="glass overflow-hidden animate-fadeInUp stagger-4">
        {/* Header */}
        <div className="grid grid-cols-[1.2fr_1.2fr_0.8fr_1fr_1fr_100px_auto] gap-2 px-5 py-3.5 border-b border-[var(--border-primary)] text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] bg-[var(--bg-secondary)]/50">
          <span>Name</span>
          <span>Email</span>
          <span>Code</span>
          <span>Department</span>
          <span>Designation</span>
          <span>Status</span>
          <span>Profile Inconsistencies</span>
        </div>

        {/* Rows */}
        {loading ? (
          <div className="divide-y divide-[var(--border-subtle)]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="px-5 py-5 animate-pulse">
                <div className="h-4 bg-[var(--bg-secondary)] rounded w-1/4" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-[var(--text-muted)] text-[11px] font-bold uppercase tracking-wider">
            No profiles matching the search query found.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {filtered.map((emp: any) => {
              const missingStore = emp.isActive && !emp.storeId;
              return (
                <div
                  key={emp._id}
                  className="grid grid-cols-[1.2fr_1.2fr_0.8fr_1fr_1fr_100px_auto] gap-2 items-center px-5 py-3.5 text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--card-bg-hover)]"
                >
                  <span className="font-bold text-[var(--text-primary)] truncate">{emp.name}</span>
                  <span className="text-[var(--text-tertiary)] truncate font-mono text-[11px]">{emp.email || '—'}</span>
                  <span className="font-mono text-[var(--text-muted)]">{emp.employeeCode || '—'}</span>
                  <span className="text-[var(--text-tertiary)] truncate">{emp.department || '—'}</span>
                  <span className="text-[var(--text-tertiary)] truncate">{emp.designation || '—'}</span>
                  <StatusBadge active={emp.isActive} />
                  <div>
                    {missingStore ? (
                      <span className="inline-flex items-center gap-1 text-[9px] text-[var(--danger)] font-bold bg-rose-500/5 px-2.5 py-0.5 rounded border border-rose-500/10 uppercase tracking-wider">
                        <AlertTriangle size={10} /> Missing Store Assignment
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[9px] text-[var(--success)] font-bold bg-emerald-500/5 px-2.5 py-0.5 rounded border border-emerald-500/10 uppercase tracking-wider">
                        <UserCheck size={10} /> Configured
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
