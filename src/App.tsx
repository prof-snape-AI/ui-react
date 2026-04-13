import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  FlaskConical, 
  History, 
  UserCheck, 
  Settings,
  Search,
  Bell,
  HelpCircle,
  MoreVertical,
  ChevronRight,
  TrendingUp,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
  Plus,
  Download,
  Filter,
  Rocket,
  ListFilter,
  Edit3,
  Lock,
  Network,
  ExternalLink,
  Calendar,
  Zap,
  Play,
  Copy,
  ChevronDown,
  Info,
  Clock,
  Check,
  ArrowRight,
  Sparkles,
  Code,
  Eye,
  FileText
} from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'dashboard' | 'rule-management' | 'simulation-sandbox' | 'execution-history' | 'approval-queue' | 'settings';

interface Rule {
  id: string;
  name: string;
  status: 'Active' | 'Draft' | 'Archived' | 'Testing';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  lastModified: string;
  author: string;
  description?: string;
  tags?: string[];
}

type RuleManagementState = 
  | { type: 'list' }
  | { type: 'detail', ruleId: string, tab: 'details' | 'logic' | 'history' }
  | { type: 'wizard', step: 1 | 2 | 3 };

// --- Components ---

const Sidebar = ({ activeView, setView }: { activeView: View, setView: (v: View) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'rule-management', label: 'Rule Management', icon: ShieldCheck },
    { id: 'simulation-sandbox', label: 'Simulation Sandbox', icon: FlaskConical },
    { id: 'execution-history', label: 'Execution History', icon: History },
    { id: 'approval-queue', label: 'Approval Queue', icon: UserCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <aside className="fixed left-0 top-0 h-full w-[240px] bg-slate-950 flex flex-col py-6 z-50 shadow-2xl">
      <div className="px-6 mb-10">
        <h1 className="text-lg font-bold text-white tracking-tight">Credit System</h1>
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Decision Engine</p>
      </div>
      
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={cn(
              "w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium tracking-tight",
              activeView === item.id 
                ? "bg-primary/10 text-blue-400 border-r-2 border-primary" 
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            )}
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-3 mb-6">
        <button 
          onClick={() => {
            setView('rule-management');
            // We'll need a way to trigger the creation wizard from here
            window.dispatchEvent(new CustomEvent('trigger-create-rule'));
          }}
          className="w-full py-3 bg-primary text-white rounded-lg font-bold text-xs tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary/20"
        >
          NEW DECISION RULE
        </button>
      </div>

      <div className="px-6 mt-auto pt-6 border-t border-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 overflow-hidden ring-1 ring-slate-700">
            <img 
              src="https://picsum.photos/seed/admin/100/100" 
              alt="Admin" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">Admin User</p>
            <p className="text-[10px] text-slate-500 truncate">System Authority</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ title, subtitle }: { title: string, subtitle?: string }) => {
  return (
    <header className="h-16 fixed top-0 right-0 left-[240px] bg-white/70 backdrop-blur-xl border-b border-surface-container-highest flex items-center justify-between px-8 z-40">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
        {subtitle && (
          <>
            <div className="h-4 w-px bg-slate-200 mx-2" />
            <span className="text-sm text-slate-500 font-medium">{subtitle}</span>
          </>
        )}
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search rules or logs..."
            className="bg-surface-container-low border-none rounded-full pl-10 pr-4 py-1.5 text-xs w-64 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-500"
          />
        </div>
        
        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-slate-50 rounded-full transition-all text-slate-600">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <button className="p-2 hover:bg-slate-50 rounded-full transition-all text-slate-600">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200" />

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden ring-2 ring-white shadow-sm">
            <img 
              src="https://picsum.photos/seed/architect/100/100" 
              alt="User" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-bold text-on-surface">System Architect</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Enterprise Authority</p>
          </div>
        </div>
      </div>
    </header>
  );
};

// --- Views ---

const DashboardView = ({ setView }: { setView: (v: View) => void }) => {
  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      <section className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Dashboard</h2>
          <p className="text-on-surface-variant mt-1">Overview of system status and recent activity</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-surface-container-highest text-on-surface font-semibold text-sm rounded-lg hover:bg-surface-bright transition-all">
            Export Logs
          </button>
          <button 
            onClick={() => {
              setView('rule-management');
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('trigger-create-rule'));
              }, 0);
            }}
            className="px-5 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white font-semibold text-sm rounded-lg shadow-sm hover:brightness-110 transition-all"
          >
            New Rule
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* System Status */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between h-48">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">System Status</p>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-2xl font-bold tracking-tight uppercase text-secondary">ACTIVE</span>
            </div>
            <p className="text-sm text-on-surface-variant">FICO Status: <span className="font-semibold text-on-surface">Online</span></p>
          </div>
          <div className="mt-4 h-12 flex items-end gap-1">
            <div className="w-full bg-secondary/10 h-4 rounded-sm" />
            <div className="w-full bg-secondary/20 h-6 rounded-sm" />
            <div className="w-full bg-secondary/40 h-8 rounded-sm" />
            <div className="w-full bg-secondary h-10 rounded-sm" />
          </div>
        </div>

        {/* Decisions Today */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm h-48">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Decisions Today</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tighter mono-data">1,247</span>
            <span className="text-secondary text-sm font-bold flex items-center gap-1">
              +8.2% <TrendingUp className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-8 flex justify-between items-end h-8">
            {[4, 5, 7, 6, 8, 10].map((h, i) => (
              <div key={i} className={cn("w-2 rounded-full", i === 5 ? "bg-primary h-8" : "bg-primary/20 h-" + h)} style={{ height: `${h * 4}px` }} />
            ))}
          </div>
        </div>

        {/* Avg Response Time */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm h-48">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Avg Response Time</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tighter mono-data">42<span className="text-2xl font-normal ml-1">ms</span></span>
            <span className="text-secondary text-sm font-bold flex items-center gap-1">
              -5ms <ArrowDown className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-8 relative h-8 flex items-center">
            <div className="w-full h-0.5 bg-slate-100" />
            <div className="absolute left-0 w-2/3 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(0,93,170,0.4)]" />
          </div>
        </div>

        {/* Error Rate */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm h-48">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Error Rate</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tighter mono-data">0.02<span className="text-2xl font-normal ml-1">%</span></span>
            <span className="text-secondary text-sm font-bold flex items-center gap-1">
              -0.01% <CheckCircle className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-8 flex gap-1 h-4">
            {[0.1, 0.2, 0.3, 1].map((o, i) => (
              <div key={i} className="flex-1 bg-secondary rounded-sm" style={{ opacity: o }} />
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-outline-variant/10 flex justify-between items-center">
            <h3 className="text-lg font-semibold tracking-tight">Recent Rule Changes</h3>
            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Rule Name</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Author</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Change Type</th>
                  <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date</th>
                  <th className="px-8 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { name: 'Auto-Approval Threshold', author: 'S. Miller', type: 'Updated', date: '2023-11-24 14:22', color: 'secondary' },
                  { name: 'Student Loan Multiplier v4', author: 'M. Chen', type: 'Created', date: '2023-11-24 11:05', color: 'primary' },
                  { name: 'Legacy Risk Filter', author: 'System', type: 'Deleted', date: '2023-11-23 18:45', color: 'error' },
                  { name: 'DTI Override (Tier 1)', author: 'A. Johansen', type: 'Updated', date: '2023-11-23 09:12', color: 'secondary' },
                ].map((rule, i) => (
                  <tr key={i} className="hover:bg-surface-bright transition-colors group">
                    <td className="px-8 py-5 font-medium text-sm">{rule.name}</td>
                    <td className="px-8 py-5 text-sm text-on-surface-variant">{rule.author}</td>
                    <td className="px-8 py-5">
                      <span className={cn(
                        "px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-tighter border",
                        rule.color === 'secondary' && "bg-secondary/10 text-secondary border-secondary/20",
                        rule.color === 'primary' && "bg-primary/10 text-primary border-primary/20",
                        rule.color === 'error' && "bg-red-100 text-red-600 border-red-200"
                      )}>
                        {rule.type}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm mono-data text-on-surface-variant">{rule.date}</td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 rounded-full hover:bg-surface-container hover:text-primary transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="bg-primary p-8 rounded-xl text-white shadow-lg overflow-hidden relative">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2">Rule Health Score</p>
              <h4 className="text-5xl font-bold tracking-tighter mb-4">98.4<span className="text-xl font-normal ml-1">/100</span></h4>
              <div className="w-full bg-white/20 h-2 rounded-full mb-6">
                <div className="bg-secondary-container w-[98%] h-full rounded-full" />
              </div>
              <p className="text-sm opacity-90 leading-relaxed">System performance is optimal. Stand-in logic successfully handled 12% of peak traffic.</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex-1">
            <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6">Performance Trend</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-semibold">Decisions</span>
                </div>
                <span className="text-xs mono-data font-bold">+12%</span>
              </div>
              <div className="h-16 flex items-end gap-1">
                {[10, 12, 8, 14, 11, 16].map((h, i) => (
                  <div key={i} className={cn("w-full rounded-sm transition-all", i === 5 ? "bg-primary" : "bg-primary/20")} style={{ height: `${h * 4}px` }} />
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-xs font-semibold">Latency</span>
                </div>
                <span className="text-xs mono-data font-bold text-secondary">-2.4ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass flex border border-outline-variant/20 rounded-xl p-4 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-tertiary/10 flex items-center justify-center rounded-lg">
            <AlertTriangle className="w-5 h-5 text-tertiary" />
          </div>
          <div>
            <p className="text-sm font-bold text-on-surface">Upcoming Scheduled Maintenance</p>
            <p className="text-xs text-on-surface-variant">November 30, 02:00 AM UTC - Expected duration: 15 mins</p>
          </div>
        </div>
        <button className="px-4 py-2 text-xs font-bold text-primary hover:bg-primary/5 rounded-lg transition-all">DISMISS</button>
      </div>
    </div>
  );
};

const ApprovalQueueView = () => {
  return (
    <div className="flex h-full gap-8 w-full">
      <div className="flex-1 flex flex-col space-y-6 max-w-2xl">
        <header>
          <h1 className="text-3xl font-semibold text-on-surface tracking-tight">Manual Approval Queue</h1>
          <p className="text-sm text-on-surface-variant mt-1">14 Applications requiring editorial intervention.</p>
        </header>
        
        <div className="flex items-center gap-2">
          <button className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold">All Pending</button>
          <button className="px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant text-xs font-semibold hover:bg-surface-container-high">High Priority</button>
          <button className="px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant text-xs font-semibold hover:bg-surface-container-high">Stale (&gt;4h)</button>
        </div>

        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-separate border-spacing-0">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Applicant</th>
                <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Wait Time</th>
                <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Priority</th>
                <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {[
                { name: 'Elena Rodriguez', id: 'APP-9210-XC', wait: '1h 12m', priority: 'Urgent', score: 742, active: true },
                { name: 'Marcus Thorne', id: 'APP-8441-ML', wait: '4h 45m', priority: 'Normal', score: 620 },
                { name: 'Julianne West', id: 'APP-1029-ZZ', wait: '12m', priority: 'Stale', score: 585 },
                { name: 'David Chen', id: 'APP-5512-KP', wait: '2h 30m', priority: 'Normal', score: 810 },
              ].map((app, i) => (
                <tr key={i} className={cn(
                  "group hover:bg-primary/5 transition-colors cursor-pointer",
                  app.active ? "bg-surface-bright" : "bg-surface-container-lowest"
                )}>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-on-surface">{app.name}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{app.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="mono-data text-xs text-on-surface">{app.wait}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                      app.priority === 'Urgent' && "bg-tertiary/10 text-tertiary",
                      app.priority === 'Normal' && "bg-surface-container-highest text-on-surface-variant",
                      app.priority === 'Stale' && "bg-red-100 text-red-600"
                    )}>
                      {app.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "mono-data text-sm font-bold",
                      app.score > 700 ? "text-secondary" : "text-on-surface"
                    )}>{app.score}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex-1 bg-surface-container-lowest rounded-2xl shadow-2xl flex flex-col overflow-hidden ring-1 ring-outline-variant/10">
        <div className="p-8 border-b border-outline-variant/5 bg-surface-bright">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1 block">Active Review</span>
              <h2 className="text-4xl font-black text-on-surface tracking-tight">Elena Rodriguez</h2>
              <p className="mono-data text-xs text-on-surface-variant mt-1">Applicant Reference: <span className="font-bold">#APP-9210-XC</span></p>
            </div>
            <div className="text-right">
              <span className="block text-[3.5rem] font-bold leading-none text-on-surface-variant/20 mono-data">742</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-secondary block">Qualified Score</span>
            </div>
          </div>
          <div className="bg-tertiary/10 p-4 rounded-xl flex gap-4 items-start ring-1 ring-tertiary/10">
            <AlertTriangle className="w-5 h-5 text-tertiary mt-1" />
            <div>
              <h4 className="text-sm font-bold text-tertiary leading-tight">Policy Trigger: DTI Threshold Conflict</h4>
              <p className="text-xs text-on-surface-variant mt-1">Manual review required because Debt-to-Income (42.5%) exceeds the strict limit for 5-year fixed loans, but the credit score is in the top 10th percentile.</p>
            </div>
          </div>
        </div>

        <div className="flex-grow p-8 overflow-y-auto space-y-8">
          <section>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" /> Core Discrepancy
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-5 rounded-xl">
                <p className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Declared Income</p>
                <p className="mono-data text-xl font-bold text-on-surface">$12,500 <span className="text-xs font-normal opacity-50">/ mo</span></p>
              </div>
              <div className="bg-surface-container-low p-5 rounded-xl border-2 border-primary/20">
                <p className="text-[10px] uppercase font-bold text-primary mb-1">Verified Liabilities</p>
                <p className="mono-data text-xl font-bold text-on-surface">$5,312 <span className="text-xs font-normal opacity-50">/ mo</span></p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" /> Comparative Insight
            </h3>
            <div className="flex flex-col space-y-3">
              {[
                { label: 'LTV (Loan to Value)', value: '78.00%' },
                { label: 'Employment Tenure', value: '8y 4m' },
                { label: 'Late Payments (24m)', value: '0', highlight: true },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                  <span className="text-xs text-on-surface-variant">{item.label}</span>
                  <span className={cn("mono-data text-sm font-bold", item.highlight && "text-secondary")}>{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 rounded-2xl p-6 relative overflow-hidden group">
            <div className="relative z-10 flex justify-between items-end">
              <div>
                <h4 className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Decision Confidence</h4>
                <p className="text-3xl font-bold text-white mono-data">94.2%</p>
              </div>
              <div className="w-32 h-12 flex items-end gap-1">
                {[30, 45, 60, 55, 85, 100].map((h, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-secondary rounded-t-sm transition-all duration-500" 
                    style={{ height: `${h}%`, opacity: (i + 3) / 10 }} 
                  />
                ))}
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent opacity-50" />
          </section>
        </div>

        <div className="p-8 glass border-t border-white/50 flex gap-4">
          <button className="flex-1 py-4 bg-primary text-white rounded-xl font-bold tracking-widest text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            APPROVE APPLICATION
          </button>
          <button className="flex-1 py-4 bg-surface-container-highest text-on-surface rounded-xl font-bold tracking-widest text-sm hover:bg-surface-variant active:scale-[0.98] transition-all">
            REQUEST INFO
          </button>
          <button className="px-6 py-4 bg-red-100 text-red-600 rounded-xl font-bold tracking-widest text-sm hover:bg-red-200 active:scale-[0.98] transition-all">
            DECLINE
          </button>
        </div>
      </div>
    </div>
  );
};

const SimulationSandboxView = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-1 block">Testing Environment</span>
          <h1 className="text-4xl font-bold text-on-surface tracking-tight">Strategy Validation</h1>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-surface-container-highest text-on-surface font-semibold rounded-xl hover:bg-surface-bright transition-colors">
          <Plus className="w-5 h-5" />
          New Test
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                Select Rules to Test
              </h3>
              <button className="text-sm font-bold text-primary hover:underline">Select All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: '034', name: 'High Credit Approval', meta: 'Risk Grade: A-C • Limit: $50k', checked: true },
                { id: '012', name: 'First Time Buyer', meta: 'Exp. Factor: 0.85 • Intro Rate' },
                { id: '088', name: 'Debt-to-Income Filter', meta: 'Max Threshold: 42.5%', checked: true },
                { id: '102', name: 'Geo-Variance Adj.', meta: 'Regional Cost Index: 1.2x' },
              ].map((rule) => (
                <label key={rule.id} className="group flex items-center p-4 bg-surface-container-low rounded-xl cursor-pointer hover:bg-surface-bright transition-all border border-transparent hover:border-primary/20">
                  <input type="checkbox" defaultChecked={rule.checked} className="w-5 h-5 rounded border-outline text-primary focus:ring-primary/20" />
                  <div className="ml-4">
                    <p className="text-sm font-bold text-on-surface">#{rule.id} {rule.name}</p>
                    <p className="text-[11px] text-on-surface-variant font-medium">{rule.meta}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-primary" />
              Upload Test Dataset
            </h3>
            <div className="border-2 border-dashed border-outline-variant rounded-2xl p-10 text-center hover:border-primary/50 transition-colors group cursor-pointer bg-surface-container-low/50">
              <Download className="w-10 h-10 text-outline mb-4 group-hover:text-primary mx-auto transition-colors rotate-180" />
              <p className="text-on-surface font-bold">Drag and drop your dataset here</p>
              <p className="text-xs text-on-surface-variant mt-2 font-medium">Supports CSV, JSON, or XML (Max 50MB)</p>
              <div className="mt-6 flex justify-center gap-3">
                <button className="px-4 py-2 bg-white border border-outline-variant rounded-lg text-sm font-bold hover:shadow-sm">Browse Files</button>
                <button className="px-4 py-2 bg-primary/5 text-primary rounded-lg text-sm font-bold hover:bg-primary/10 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Generate Synthetic Data
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-semibold">Results Panel</h3>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Last Run: 14 mins ago</p>
              </div>
              <div className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-secondary/20">
                Validated
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-surface-container-low rounded-xl">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Total Tests</p>
                <p className="text-3xl font-bold tracking-tight mono-data">12,402</p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Avg Execution</p>
                <p className="text-3xl font-bold tracking-tight mono-data text-primary">142ms</p>
              </div>
              <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/10">
                <p className="text-[10px] font-bold text-secondary uppercase mb-1">Approved</p>
                <p className="text-3xl font-bold tracking-tight mono-data text-secondary">8,931</p>
                <div className="w-full bg-secondary/10 h-1 rounded-full mt-2 overflow-hidden">
                  <div className="bg-secondary h-full" style={{ width: '72%' }} />
                </div>
              </div>
              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Declined</p>
                <p className="text-3xl font-bold tracking-tight mono-data text-red-600">3,471</p>
                <div className="w-full bg-red-100 h-1 rounded-full mt-2 overflow-hidden">
                  <div className="bg-red-600 h-full" style={{ width: '28%' }} />
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 flex-1 mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase">Performance Pulse</span>
                <span className="text-[11px] font-bold text-secondary">99.9% Success</span>
              </div>
              <div className="h-24 w-full flex items-end gap-1 px-1">
                {[40, 60, 45, 70, 90, 65, 80, 55, 40, 95, 75, 85, 60, 45, 70].map((h, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "w-full rounded-t transition-all hover:bg-primary",
                      i === 14 ? "bg-primary shadow-[0_0_12px_rgba(0,93,170,0.3)]" : "bg-primary/10"
                    )} 
                    style={{ height: `${h}%` }} 
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full py-4 bg-surface-container-high text-on-surface font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors">
                <TrendingUp className="w-5 h-5" />
                View Detailed Results
              </button>
              <button className="w-full py-4 border-2 border-primary/10 text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors">
                <Download className="w-5 h-5" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 left-[calc(240px+2rem)] right-8 z-30">
        <div className="glass p-4 border border-outline-variant/30 rounded-2xl shadow-2xl flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-4 pl-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active rules</span>
              <span className="text-sm font-bold text-primary">3 selected for simulation</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-6 py-3 text-on-surface font-bold text-sm hover:bg-surface-container-high rounded-xl transition-all">Reset Configuration</button>
            <button className="bg-gradient-to-br from-primary to-primary-container text-white px-10 py-3 rounded-xl font-black text-sm shadow-xl shadow-primary/20 active:scale-[0.97] transition-all flex items-center gap-2">
              <Play className="w-4 h-4 fill-current" />
              RUN SIMULATION
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const RuleWizardView = ({ state, setState }: { state: Extract<RuleManagementState, { type: 'wizard' }>, setState: (s: RuleManagementState) => void }) => {
  const steps = [
    { id: 1, label: 'Logic Definition' },
    { id: 2, label: 'Configuration' },
    { id: 3, label: 'Review & Launch' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Wizard Header */}
      <div className="flex justify-between items-center">
        <div>
          <button 
            onClick={() => setState({ type: 'list' })}
            className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface mb-2 text-sm font-bold"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Back to Rules
          </button>
          <h1 className="text-3xl font-bold tracking-tight">Create New Decision Rule</h1>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2.5 bg-surface-container-highest text-on-surface font-bold text-sm rounded-xl">Save as Draft</button>
          <button 
            onClick={() => {
              if (state.step < 3) setState({ ...state, step: (state.step + 1) as any });
            }}
            className="px-8 py-2.5 bg-primary text-white font-bold text-sm rounded-xl shadow-lg shadow-primary/20"
          >
            {state.step === 3 ? 'Launch Rule' : 'Continue'}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-between relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant/20 -translate-y-1/2 -z-10" />
        {steps.map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-2 bg-surface px-4">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all",
              state.step === s.id ? "bg-primary border-primary text-white scale-110 shadow-lg" : 
              state.step > s.id ? "bg-secondary border-secondary text-white" : "bg-white border-outline-variant text-on-surface-variant"
            )}>
              {state.step > s.id ? <Check className="w-4 h-4" /> : s.id}
            </div>
            <span className={cn(
              "text-[10px] font-black uppercase tracking-widest",
              state.step === s.id ? "text-primary" : "text-on-surface-variant"
            )}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-[500px]">
        {state.step === 1 && <WizardStep1 />}
        {state.step === 2 && <WizardStep2 />}
        {state.step === 3 && <WizardStep3 />}
      </div>
    </div>
  );
};

const WizardStep1 = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 space-y-8">
        <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Natural Language Intent</h3>
              <p className="text-xs text-on-surface-variant">Describe your rule in plain English, and AI will generate the logic.</p>
            </div>
          </div>
          <textarea 
            placeholder="e.g., Approve applicants if their FICO score is above 700 and they have been employed for more than 2 years..."
            className="w-full h-32 bg-surface-bright border border-outline-variant/30 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 resize-none"
          />
          <div className="mt-4 flex justify-between items-center">
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded border border-primary/10">Detected: FICO</span>
              <span className="px-2 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded border border-primary/10">Detected: Employment</span>
            </div>
            <button className="text-xs font-bold text-primary flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Generate Logic
            </button>
          </div>
        </div>

        <div className="bg-slate-950 rounded-xl overflow-hidden flex flex-col border border-white/10">
          <div className="px-4 py-3 bg-slate-900 border-b border-white/5 flex justify-between items-center">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Logic Builder</span>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-white/5 rounded text-white/40"><Copy className="w-3 h-3" /></button>
              <button className="p-1.5 hover:bg-white/5 rounded text-white/40"><MoreVertical className="w-3 h-3" /></button>
            </div>
          </div>
          <div className="p-6 font-mono text-sm text-white/80 leading-relaxed min-h-[300px]">
            <span className="text-blue-400">export default async function</span> <span className="text-yellow-400">evaluate</span>(applicant) {'{'}
            <div className="pl-4">
              <span className="text-white/40">// Logic will be generated here...</span>
            </div>
            {'}'}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-widest text-on-surface mb-4">Available Fields</h3>
          <div className="space-y-4">
            {['Applicant Info', 'Loan Details', 'History Reference'].map(cat => (
              <div key={cat}>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-2">{cat}</p>
                <div className="flex flex-wrap gap-2">
                  {['fico', 'dti', 'income', 'term', 'amount'].slice(0, 3).map(f => (
                    <div key={f} className="px-3 py-1.5 bg-surface-bright rounded-lg border border-outline-variant/10 text-[10px] font-mono hover:border-primary/30 cursor-pointer">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const WizardStep2 = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 space-y-8">
        <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
          <h3 className="text-lg font-bold mb-6">Operational Configuration</h3>
          <div className="space-y-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-3">Operational Rank</p>
              <div className="grid grid-cols-4 gap-4">
                {['Critical', 'High', 'Medium', 'Low'].map(rank => (
                  <button key={rank} className={cn(
                    "py-4 rounded-xl border-2 font-bold text-xs transition-all",
                    rank === 'High' ? "border-primary bg-primary/5 text-primary" : "border-outline-variant/10 hover:border-outline-variant/30"
                  )}>
                    {rank}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Sequence Order</p>
                <input type="number" defaultValue={10} className="w-full bg-surface-bright border border-outline-variant/30 rounded-xl px-4 py-3 text-sm" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Deployment State</p>
                <select className="w-full bg-surface-bright border border-outline-variant/30 rounded-xl px-4 py-3 text-sm">
                  <option>Active</option>
                  <option>Draft</option>
                  <option>Testing / Dry Run</option>
                </select>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Effective Temporal Range</p>
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                  <input type="text" placeholder="Start Date" className="w-full bg-surface-bright border border-outline-variant/30 rounded-xl pl-10 pr-4 py-3 text-sm" />
                </div>
                <ArrowRight className="w-4 h-4 text-on-surface-variant" />
                <div className="flex-1 relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                  <input type="text" placeholder="End Date (Optional)" className="w-full bg-surface-bright border border-outline-variant/30 rounded-xl pl-10 pr-4 py-3 text-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden">
          <h3 className="text-xs font-black uppercase tracking-widest opacity-60 mb-4">Deployment Impact</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <span className="text-xs opacity-80">Estimated Traffic</span>
              <span className="text-xl font-bold">14.2%</span>
            </div>
            <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
              <div className="bg-primary h-full" style={{ width: '14%' }} />
            </div>
            <p className="text-[10px] opacity-60 leading-relaxed">Based on historical data, this rule will influence approximately 14.2% of all incoming credit applications.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const WizardStep3 = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 space-y-8">
        <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
          <h3 className="text-lg font-bold mb-6">Final Review</h3>
          <div className="space-y-6">
            <div className="p-6 bg-slate-950 rounded-xl font-mono text-xs text-white/60 leading-relaxed">
              <span className="text-blue-400">export default async function</span> <span className="text-yellow-400">evaluate</span>(applicant) {'{'}
              <div className="pl-4">
                <span className="text-purple-400">const</span> {'{'} fico, dti {'}'} = applicant;
                <div className="mt-2 text-white/40">// Auto-approval threshold check</div>
                <span className="text-purple-400">if</span> (fico &gt; <span className="text-orange-400">700</span> &amp;&amp; dti &lt; <span className="text-orange-400">0.40</span>) {'{'}
                <div className="pl-4">
                  <span className="text-purple-400">return</span> {'{'} decision: <span className="text-green-400">'APPROVE'</span> {'}'};
                </div>
                {'}'}
              </div>
              {'}'}
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-3">Identified Fields</p>
                <div className="flex flex-wrap gap-2">
                  {['fico', 'dti'].map(f => (
                    <span key={f} className="px-3 py-1 bg-surface-bright rounded-lg border border-outline-variant/10 text-[10px] font-mono">{f}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-3">Rule Dependencies</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-bright rounded-lg border border-outline-variant/10 text-[10px] font-bold">FICO API v2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-primary p-8 rounded-xl text-white shadow-xl relative overflow-hidden">
          <h3 className="text-xs font-black uppercase tracking-widest opacity-80 mb-6">System Impact Pulse</h3>
          <div className="h-32 flex items-end gap-1 mb-6">
            {[20, 40, 30, 60, 80, 50, 70, 90, 60, 40, 50, 30].map((h, i) => (
              <div key={i} className="flex-1 bg-white/20 rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="text-xs opacity-90 leading-relaxed">No critical conflicts detected with existing rules. System latency impact estimated at &lt; 2ms.</p>
        </div>
      </div>
    </div>
  );
};

const RuleDetailsTab = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Exec Count', value: '142.5k', trend: '+12%', icon: Play },
            { label: 'Avg Time', value: '18ms', trend: '-2ms', icon: Clock },
            { label: 'Success Rate', value: '99.9%', trend: 'Stable', icon: CheckCircle },
            { label: 'Error Rate', value: '0.01%', trend: '-0.01%', icon: AlertTriangle },
          ].map((m, i) => (
            <div key={i} className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{m.label}</p>
                <m.icon className="w-3 h-3 text-on-surface-variant" />
              </div>
              <p className="text-xl font-bold tracking-tight">{m.value}</p>
              <p className="text-[10px] font-bold text-secondary mt-1">{m.trend}</p>
            </div>
          ))}
        </div>

        {/* Charts Placeholder */}
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6">Execution Trend (7 Days)</h3>
          <div className="h-48 flex items-end gap-2">
            {[40, 60, 45, 70, 90, 65, 80].map((h, i) => (
              <div key={i} className="flex-1 bg-primary/20 rounded-t-lg relative group">
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" style={{ height: `${h}%` }} />
                <div className="bg-primary/40 w-full rounded-t-lg" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6">Basic Information</h3>
          <div className="grid grid-cols-2 gap-y-6 gap-x-12">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Description</p>
              <p className="text-sm text-on-surface leading-relaxed">Approves applicants with FICO &gt; 720 and DTI &lt; 35% automatically for standard retail credit lines up to $50,000.</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Category</p>
              <p className="text-sm text-on-surface">Eligibility &amp; Approval</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Operational Rank</p>
              <span className="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-black uppercase rounded">Critical</span>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Sequence Order</p>
              <p className="text-sm text-on-surface font-bold">12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-widest text-on-surface mb-4">Configuration Settings</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-on-surface-variant">Dry Run Mode</span>
              <div className="w-8 h-4 bg-slate-200 rounded-full relative">
                <div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-on-surface-variant">Enable Stand-in</span>
              <div className="w-8 h-4 bg-secondary rounded-full relative">
                <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 text-white">
          <h3 className="text-xs font-black uppercase tracking-widest opacity-60 mb-4">Stand-in Health</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-3xl font-bold tracking-tighter">99.8%</div>
            <div className="px-2 py-0.5 bg-secondary text-white text-[8px] font-black uppercase rounded">Optimal</div>
          </div>
          <p className="text-[10px] opacity-60 leading-relaxed">Fallback logic is synchronized with production data. Last sync: 4 mins ago.</p>
        </div>
      </div>
    </div>
  );
};

const RuleLogicTab = () => {
  return (
    <div className="flex gap-8 h-full">
      <div className="flex-1 bg-slate-950 rounded-xl overflow-hidden flex flex-col border border-white/10">
        <div className="px-4 py-2 bg-slate-900 border-b border-white/5 flex justify-between items-center">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
            <div className="w-3 h-3 rounded-full bg-green-500/20" />
          </div>
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">logic_engine.ts</span>
        </div>
        <div className="flex-1 p-6 font-mono text-sm leading-relaxed">
          <div className="flex gap-4">
            <div className="text-white/20 text-right select-none w-8">
              {Array.from({ length: 15 }).map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <div className="text-white/80">
              <div className="text-blue-400">export default async function</div> <span className="text-yellow-400">evaluate</span>(applicant, context) {'{'}
              <div className="pl-4">
                <span className="text-purple-400">const</span> {'{'} fico, dti {'}'} = applicant;
                <div className="mt-2 text-white/40">// Auto-approval threshold check</div>
                <span className="text-purple-400">if</span> (fico &gt; <span className="text-orange-400">720</span> &amp;&amp; dti &lt; <span className="text-orange-400">0.35</span>) {'{'}
                <div className="pl-4">
                  <span className="text-purple-400">return</span> {'{'}
                  <div className="pl-4">
                    decision: <span className="text-green-400">'APPROVE'</span>,
                    reason: <span className="text-green-400">'High credit quality'</span>,
                    limit: <span className="text-orange-400">50000</span>
                  </div>
                  {'}'};
                </div>
                {'}'}
                <div className="mt-2">
                  <span className="text-purple-400">return</span> {'{'} decision: <span className="text-yellow-400">'REVIEW'</span> {'}'};
                </div>
              </div>
              {'}'}
            </div>
          </div>
        </div>
      </div>

      <div className="w-72 space-y-6">
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-widest text-on-surface mb-4">Available Fields</h3>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-2">Applicant Info</p>
              <div className="space-y-1">
                {['fico', 'dti', 'income', 'employment_years'].map(f => (
                  <div key={f} className="flex items-center gap-2 p-2 bg-surface-bright rounded border border-outline-variant/10 text-xs font-mono group cursor-pointer hover:border-primary/30">
                    <Code className="w-3 h-3 text-primary" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-2">Loan Details</p>
              <div className="space-y-1">
                {['amount', 'term', 'purpose'].map(f => (
                  <div key={f} className="flex items-center gap-2 p-2 bg-surface-bright rounded border border-outline-variant/10 text-xs font-mono group cursor-pointer hover:border-primary/30">
                    <Code className="w-3 h-3 text-primary" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RuleHistoryTab = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-widest text-on-surface mb-6">Audit Information</h3>
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Created By</p>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://picsum.photos/seed/1/20/20" alt="" referrerPolicy="no-referrer" />
                </div>
                <span className="text-sm font-bold">S. Miller</span>
                <span className="text-[10px] text-on-surface-variant">Nov 12, 2023</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Last Modified By</p>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://picsum.photos/seed/2/20/20" alt="" referrerPolicy="no-referrer" />
                </div>
                <span className="text-sm font-bold">M. Chen</span>
                <span className="text-[10px] text-on-surface-variant">2h ago</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/10">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Deployed to Production</p>
              <div className="flex items-center gap-2 text-secondary">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-bold">Version 4.2.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-8">Recent Activity</h3>
          <div className="space-y-8 relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-px bg-outline-variant/20" />
            {[
              { type: 'deploy', user: 'M. Chen', action: 'Deployed Version 4.2.0 to Production', time: '2h ago', icon: Rocket, color: 'text-primary' },
              { type: 'edit', user: 'M. Chen', action: 'Updated DTI threshold from 0.38 to 0.35', time: '4h ago', icon: Edit3, color: 'text-secondary' },
              { type: 'test', user: 'S. Miller', action: 'Ran simulation on Q3 Dataset (14k records)', time: '1d ago', icon: FlaskConical, color: 'text-tertiary' },
              { type: 'create', user: 'S. Miller', action: 'Created initial rule draft', time: '12d ago', icon: Plus, color: 'text-on-surface-variant' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 relative">
                <div className={cn("w-6 h-6 rounded-full bg-white border-2 border-surface flex items-center justify-center z-10 shadow-sm", item.color)}>
                  <item.icon className="w-3 h-3" />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{item.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-on-surface-variant font-medium">{item.user}</span>
                    <div className="w-1 h-1 rounded-full bg-outline-variant" />
                    <span className="text-xs text-on-surface-variant font-medium">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RuleListSidebar = ({ activeId, onSelect }: { activeId: string, onSelect: (id: string) => void }) => {
  return (
    <div className="w-80 flex flex-col bg-surface-container-lowest border-r border-outline-variant/10 h-full">
      <div className="p-6 border-b border-outline-variant/10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Rules</h2>
          <button className="p-1.5 bg-primary text-white rounded-lg">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search rules..."
            className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-xs"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-3">
              <ChevronDown className="w-3 h-3" />
              Approval Rules
            </div>
            <div className="space-y-2">
              {[
                { id: 'R-001', name: 'High Credit Approval', tags: ['Auto-Decision', 'Retail'], status: 'Active', time: '2h ago' },
                { id: 'R-002', name: 'Student Starter Tier', tags: ['Low Limit'], status: 'Active', time: '1d ago' },
              ].map((rule) => (
                <button
                  key={rule.id}
                  onClick={() => onSelect(rule.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl transition-all border",
                    activeId === rule.id 
                      ? "bg-primary/5 border-primary shadow-sm" 
                      : "bg-surface-bright border-transparent hover:border-outline-variant/30"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Rule #{rule.id.split('-')[1]}</span>
                    <span className="px-1.5 py-0.5 bg-secondary/10 text-secondary text-[8px] font-black uppercase rounded">Active</span>
                  </div>
                  <p className="text-sm font-bold text-on-surface mb-2">{rule.name}</p>
                  <div className="flex gap-1 mb-3">
                    {rule.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-surface-container-highest text-on-surface-variant text-[9px] font-bold rounded-full">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[9px] text-on-surface-variant font-medium">
                    <Clock className="w-3 h-3" />
                    Last modified: {rule.time}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-3">
              <ChevronRight className="w-3 h-3" />
              Decline Rules
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RuleDetailView = ({ state, setState }: { state: Extract<RuleManagementState, { type: 'detail' }>, setState: (s: RuleManagementState) => void }) => {
  return (
    <div className="flex -mx-8 -mt-24 -mb-12 h-[calc(100vh-64px)] overflow-hidden">
      <RuleListSidebar 
        activeId={state.ruleId} 
        onSelect={(id) => setState({ ...state, ruleId: id })} 
      />
      
      <div className="flex-1 flex flex-col bg-surface overflow-hidden">
        {/* Detail Header */}
        <header className="bg-white border-b border-outline-variant/10 px-8 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Rule Name</p>
              <h2 className="text-2xl font-bold tracking-tight">High Credit Approval</h2>
            </div>
            <div className="h-10 w-px bg-outline-variant/20" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">Status</p>
              <div className="relative">
                <select className="appearance-none bg-surface-container-low border border-outline-variant/30 rounded-lg pl-3 pr-8 py-1.5 text-xs font-bold focus:ring-2 focus:ring-primary/20">
                  <option>Active</option>
                  <option>Draft</option>
                  <option>Archived</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant pointer-events-none" />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-xs font-bold text-on-surface hover:bg-surface-container rounded-lg transition-all">Validate</button>
            <button className="px-4 py-2 text-xs font-bold text-on-surface hover:bg-surface-container rounded-lg transition-all">Test</button>
            <button className="px-6 py-2 bg-surface-container-highest text-on-surface font-bold text-xs rounded-lg hover:bg-surface-bright transition-all">Save</button>
            <button className="px-6 py-2 bg-primary text-white font-bold text-xs rounded-lg shadow-lg shadow-primary/20 hover:brightness-110 transition-all">Deploy</button>
          </div>
        </header>

        {/* Tabs */}
        <div className="px-8 bg-white border-b border-outline-variant/10 flex gap-8 shrink-0">
          {[
            { id: 'details', label: 'Details' },
            { id: 'logic', label: 'Logic Editor' },
            { id: 'history', label: 'History' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setState({ ...state, tab: tab.id as any })}
              className={cn(
                "py-4 text-sm font-bold transition-all border-b-2",
                state.tab === tab.id 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {state.tab === 'details' && <RuleDetailsTab />}
          {state.tab === 'logic' && <RuleLogicTab />}
          {state.tab === 'history' && <RuleHistoryTab />}
        </div>
      </div>
    </div>
  );
};

const RuleManagementView = () => {
  const [state, setState] = useState<RuleManagementState>({ type: 'list' });

  // Listen for the sidebar button event
  React.useEffect(() => {
    const handleCreate = () => setState({ type: 'wizard', step: 1 });
    window.addEventListener('trigger-create-rule', handleCreate);
    return () => window.removeEventListener('trigger-create-rule', handleCreate);
  }, []);

  if (state.type === 'wizard') {
    return <RuleWizardView state={state} setState={setState} />;
  }

  if (state.type === 'detail') {
    return <RuleDetailView state={state} setState={setState} />;
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">Rule Management</h1>
          <p className="text-sm text-on-surface-variant mt-1">Configure and manage decision logic for the credit engine.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-surface-container-highest text-on-surface font-semibold text-sm rounded-lg hover:bg-surface-bright transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Rules
          </button>
          <button 
            onClick={() => setState({ type: 'wizard', step: 1 })}
            className="px-5 py-2.5 bg-primary text-white font-semibold text-sm rounded-lg shadow-sm hover:brightness-110 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create New Rule
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search rules..."
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
            />
          </div>
          
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant/10 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Rule Categories</span>
              <ListFilter className="w-3 h-3 text-on-surface-variant" />
            </div>
            <div className="p-2 space-y-1">
              {[
                { label: 'All Rules', count: 42, active: true },
                { label: 'Eligibility', count: 12 },
                { label: 'Risk Scoring', count: 8 },
                { label: 'Pricing', count: 15 },
                { label: 'Compliance', count: 7 },
              ].map((cat, i) => (
                <button 
                  key={i} 
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                    cat.active ? "bg-primary/10 text-primary font-bold" : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  )}
                >
                  <span>{cat.label}</span>
                  <span className="text-[10px] mono-data opacity-60">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Rule Name</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Priority</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Last Modified</th>
                  <th className="px-6 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {[
                  { name: 'FICO Score Floor', priority: 'High', status: 'Active', date: '2h ago', id: 'R-001' },
                  { name: 'DTI Ratio Limit', priority: 'Critical', status: 'Active', date: '1d ago', id: 'R-002' },
                  { name: 'State-Specific APR', priority: 'Medium', status: 'Draft', date: '3d ago', id: 'R-003' },
                  { name: 'First-Time Buyer Bonus', priority: 'Low', status: 'Active', date: '1w ago', id: 'R-004' },
                  { name: 'Fraud Pattern Check', priority: 'Critical', status: 'Testing', date: '5h ago', id: 'R-005' },
                ].map((rule, i) => (
                  <tr 
                    key={i} 
                    onClick={() => setState({ type: 'detail', ruleId: rule.id, tab: 'details' })}
                    className="hover:bg-surface-bright transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-on-surface">{rule.name}</span>
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{rule.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter border",
                        rule.priority === 'Critical' ? "bg-red-50 text-red-600 border-red-100" : "bg-surface-container-highest text-on-surface-variant border-outline-variant/10"
                      )}>
                        {rule.priority}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          rule.status === 'Active' ? "bg-secondary" : rule.status === 'Draft' ? "bg-slate-300" : "bg-primary"
                        )} />
                        <span className="text-xs font-medium text-on-surface-variant">{rule.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-xs mono-data text-on-surface-variant">{rule.date}</td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10 flex justify-between items-center">
              <div className="max-w-md">
                <h3 className="text-xl font-bold mb-2">Decision Logic Visualizer</h3>
                <p className="text-sm text-white/60 leading-relaxed">View a graphical representation of how rules interact and conflict. Identify bottlenecks in your decision flow.</p>
                <button className="mt-6 px-6 py-2.5 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-slate-100 transition-all flex items-center gap-2">
                  <Network className="w-4 h-4" />
                  Launch Visualizer
                </button>
              </div>
              <div className="hidden lg:block">
                <div className="w-32 h-32 border-4 border-white/10 rounded-full flex items-center justify-center relative">
                  <div className="w-20 h-20 border-4 border-primary/40 rounded-full animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ExecutionHistoryView = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight">Execution History</h1>
          <p className="text-sm text-on-surface-variant mt-1">Audit log of all decisions processed by the engine.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2">
            <Calendar className="w-4 h-4 text-on-surface-variant mr-2" />
            <span className="text-xs font-bold text-on-surface">Last 24 Hours</span>
          </div>
          <button className="px-5 py-2.5 bg-surface-container-highest text-on-surface font-semibold text-sm rounded-lg hover:bg-surface-bright transition-all flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Advanced Filters
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <div className="flex gap-8">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Processed</p>
              <p className="text-2xl font-bold mono-data">14,209</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Auto-Approved</p>
              <p className="text-2xl font-bold mono-data text-secondary">68%</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Manual Review</p>
              <p className="text-2xl font-bold mono-data text-primary">24%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-32 h-8 bg-surface-container-low rounded-lg overflow-hidden flex items-end px-1 gap-0.5">
              {[20, 40, 30, 60, 50, 80, 70, 90].map((h, i) => (
                <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Execution ID</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Applicant</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Decision</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Latency</th>
              <th className="px-6 py-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/10">
            {[
              { id: 'EXE-9901-X', time: '14:22:01', name: 'James Wilson', decision: 'Approved', latency: '38ms', status: 'success' },
              { id: 'EXE-9902-X', time: '14:21:58', name: 'Sarah Connor', decision: 'Manual Review', latency: '142ms', status: 'warning' },
              { id: 'EXE-9903-X', time: '14:21:45', name: 'Robert Paulson', decision: 'Declined', latency: '42ms', status: 'error' },
              { id: 'EXE-9904-X', time: '14:21:30', name: 'Linda Hamilton', decision: 'Approved', latency: '35ms', status: 'success' },
              { id: 'EXE-9905-X', time: '14:21:12', name: 'Kyle Reese', decision: 'Approved', latency: '40ms', status: 'success' },
              { id: 'EXE-9906-X', time: '14:20:55', name: 'Ellen Ripley', decision: 'Manual Review', latency: '156ms', status: 'warning' },
            ].map((log, i) => (
              <tr key={i} className="hover:bg-surface-bright transition-colors group">
                <td className="px-6 py-4 text-xs font-bold mono-data text-on-surface">{log.id}</td>
                <td className="px-6 py-4 text-xs mono-data text-on-surface-variant">{log.time}</td>
                <td className="px-6 py-4 text-sm font-medium text-on-surface">{log.name}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-tighter border",
                    log.status === 'success' && "bg-secondary/10 text-secondary border-secondary/20",
                    log.status === 'warning' && "bg-primary/10 text-primary border-primary/20",
                    log.status === 'error' && "bg-red-100 text-red-600 border-red-200"
                  )}>
                    {log.decision}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs mono-data text-on-surface-variant">{log.latency}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-primary transition-all">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/10 flex justify-center">
          <button className="text-xs font-bold text-primary hover:underline">Load More Records</button>
        </div>
      </div>
    </div>
  );
};

const SettingsView = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-on-surface tracking-tight">System Settings</h1>
        <p className="text-sm text-on-surface-variant mt-1">Manage global configurations, API keys, and user permissions.</p>
      </header>

      <div className="space-y-6">
        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Rocket className="w-5 h-5 text-primary" />
              Engine Configuration
            </h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-on-surface">Auto-Approval Mode</p>
                <p className="text-xs text-on-surface-variant">Enable fully automated decisions for low-risk applications.</p>
              </div>
              <div className="w-12 h-6 bg-secondary rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-on-surface">Strict Compliance Check</p>
                <p className="text-xs text-on-surface-variant">Enforce state-level regulatory requirements on all decisions.</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/10">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Default Decision Threshold</p>
              <div className="flex items-center gap-6">
                <input type="range" className="flex-1 h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-primary" />
                <span className="text-xl font-bold mono-data text-primary">720</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Security & API
            </h3>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <p className="text-sm font-bold text-on-surface mb-2">Production API Key</p>
              <div className="flex gap-2">
                <div className="flex-1 bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2.5 text-xs mono-data flex items-center justify-between">
                  <span className="opacity-50">sk_prod_••••••••••••••••••••••••</span>
                  <button className="text-primary font-bold hover:underline">Reveal</button>
                </div>
                <button className="px-4 py-2.5 bg-surface-container-highest text-on-surface font-bold text-xs rounded-lg hover:bg-surface-bright transition-all">Rotate Key</button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
              <div>
                <p className="text-sm font-bold text-on-surface">IP Whitelisting</p>
                <p className="text-xs text-on-surface-variant">Restrict engine access to approved corporate networks.</p>
              </div>
              <button className="text-xs font-bold text-primary hover:underline">Manage IPs</button>
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-4">
          <button className="px-6 py-3 text-on-surface-variant font-bold text-sm hover:bg-surface-container-high rounded-xl transition-all">Discard Changes</button>
          <button className="px-8 py-3 bg-primary text-white font-bold text-sm rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeView, setView] = useState<View>('dashboard');

  const getTitle = () => {
    switch(activeView) {
      case 'dashboard': return 'Dashboard';
      case 'rule-management': return 'Rule Management';
      case 'simulation-sandbox': return 'Simulation Sandbox';
      case 'execution-history': return 'Execution History';
      case 'approval-queue': return 'Approval Queue';
      case 'settings': return 'Settings';
    }
  };

  const getSubtitle = () => {
    if (activeView === 'simulation-sandbox') return 'System Active';
    return undefined;
  };

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar activeView={activeView} setView={setView} />
      <Topbar title={getTitle()} subtitle={getSubtitle()} />
      
      <main className="ml-[240px] pt-24 px-8 pb-12 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {activeView === 'dashboard' && <DashboardView setView={setView} />}
            {activeView === 'approval-queue' && <ApprovalQueueView />}
            {activeView === 'simulation-sandbox' && <SimulationSandboxView />}
            {activeView === 'execution-history' && <ExecutionHistoryView />}
            {activeView === 'rule-management' && <RuleManagementView />}
            {activeView === 'settings' && <SettingsView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center text-primary hover:scale-110 transition-transform cursor-pointer border border-slate-100">
          <HelpCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
