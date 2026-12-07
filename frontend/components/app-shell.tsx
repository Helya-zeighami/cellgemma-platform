"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  ChevronDown,
  Command,
  Database,
  Dna,
  FlaskConical,
  LayoutDashboard,
  Menu,
  Microscope,
  PlusCircle,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Experiments", href: "/experiments", icon: FlaskConical },
  { label: "New Experiment", href: "/experiments/new", icon: PlusCircle },
  { label: "Datasets", href: "/datasets", icon: Database },
  { label: "Gene Explorer", href: "/genes", icon: Dna },
  { label: "Documentation", href: "/documentation", icon: BookOpen },
  { label: "Settings", href: "/settings", icon: Settings },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="OncoPilot home">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#173b5f] text-white shadow-sm">
        <Microscope size={17} strokeWidth={2} />
      </span>
      <span className="text-[15px] font-bold tracking-[-0.02em] text-slate-950">OncoPilot</span>
    </Link>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <div className="flex h-16 items-center border-b border-slate-200 px-5"><Logo /></div>
      <div className="border-b border-slate-200 p-3">
        <button className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left hover:bg-slate-50">
          <span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.08em] text-slate-400">Workspace</span>
            <span className="mt-0.5 block text-sm font-semibold text-slate-700">Cell Response Lab</span>
          </span>
          <ChevronDown size={15} className="text-slate-400" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Main navigation">
        {navItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                active ? "bg-[#e9f1f8] text-[#204e79]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950",
              )}
            >
              <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-3 border-t border-slate-200 p-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Model not connected
          </div>
          <p className="mt-1.5 text-[11px] leading-4 text-slate-500">Frontend demonstration mode</p>
        </div>
        <button className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-slate-50">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#dce8f2] text-xs font-bold text-[#285d8f]">HZ</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-700">Helya Z.</span>
            <span className="block truncate text-xs text-slate-400">Research workspace</span>
          </span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </>
  );
}

function breadcrumb(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return ["Overview"];
  return parts.map((part) => part === "new" ? "New Experiment" : part === "demo-panobinostat" ? "Panobinostat analysis" : part.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()));
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const crumbs = breadcrumb(pathname);

  return (
    <div className="min-h-screen bg-[#f5f6f8]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-slate-200 bg-white lg:flex">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close navigation" className="absolute inset-0 bg-slate-950/25" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-full w-[280px] flex-col bg-white shadow-2xl">
            <button aria-label="Close navigation" className="absolute right-3 top-3 z-10 rounded-md p-2 text-slate-500" onClick={() => setMobileOpen(false)}><X size={18} /></button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19} /></button>
            <div className="hidden items-center gap-2 text-sm sm:flex">
              <span className="text-slate-400">Cell Response Lab</span>
              {crumbs.map((crumb) => <span key={crumb} className="flex items-center gap-2"><span className="text-slate-300">/</span><span className="font-medium capitalize text-slate-700">{crumb}</span></span>)}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="hidden h-9 w-64 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 md:flex">
              <Search size={15} className="text-slate-400" />
              <input aria-label="Search experiments or genes" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search experiments or genes" />
              <span className="flex items-center gap-0.5 text-[10px] text-slate-400"><Command size={11} />K</span>
            </label>
            <button aria-label="Notifications" className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"><Bell size={16} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#c45e56]" /></button>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#173b5f] text-xs font-bold text-white">HZ</span>
          </div>
        </header>

        <div className="border-b border-amber-200 bg-amber-50/70 px-4 py-2 text-center text-xs text-amber-800 sm:px-6">
          Demonstration interface — all experiment results are simulated sample data. No CellGemma inference has been run.
        </div>
        <main className="mx-auto w-full max-w-[1500px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
