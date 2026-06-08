'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Terminal,
  LayoutDashboard,
  Store,
  Users,
  Activity,
  Menu,
  X,
} from 'lucide-react';

const OS_ACCENT = 'var(--os-500)';

const menuItems = [
  { label: 'Launcher Hub', href: '/', icon: LayoutDashboard, exact: true },
  { label: 'Stores Master', href: '/stores', icon: Store },
  { label: 'Employees Master', href: '/employees', icon: Users },
  { label: 'Data Quality', href: '/data-quality', icon: Activity },
];

export default function SidebarNavigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <header className="md:hidden flex items-center justify-between px-5 py-4 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] sticky top-0 z-40 w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--os-950)] border border-[var(--os-600)]/30 flex items-center justify-center">
            <Terminal size={16} className="text-[var(--os-400)]" />
          </div>
          <span className="font-bold tracking-tight text-sm text-[var(--text-primary)]">
            PRISM <span className="text-[var(--os-500)]">OS</span>
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-[var(--sidebar-bg)] border-r border-[var(--sidebar-border)] p-5 transform md:translate-x-0 transition-transform duration-200 ease-in-out md:sticky md:h-screen flex flex-col justify-between ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="hidden md:flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center shadow-lg shadow-[var(--os-950)]/40">
              <Terminal size={18} className="text-[var(--os-400)]" />
            </div>
            <div>
              <h1 className="font-black text-base tracking-tight leading-none text-[var(--text-primary)]">
                PRISM <span className="text-[var(--os-500)]">OS</span>
              </h1>
              <p className="text-[9px] text-[var(--text-muted)] font-bold uppercase tracking-wider mt-1.5">
                Parent Command Centre
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const active = isActive(item.href, item.exact);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    active
                      ? 'bg-[var(--os-950)] border border-[var(--os-600)]/30 text-[var(--os-400)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--card-bg-hover)] border border-transparent'
                  }`}
                >
                  <Icon size={16} color={active ? OS_ACCENT : undefined} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info */}
        <div className="px-2 pt-4 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)] font-medium">
          <p>© 2026 PRISM OS v1.2</p>
          <p className="text-[9px] text-[var(--text-tertiary)] mt-0.5">Control Centre Layer</p>
        </div>
      </aside>

      {/* Backdrop overlay for mobile drawer */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-20 bg-slate-950/60 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
}
