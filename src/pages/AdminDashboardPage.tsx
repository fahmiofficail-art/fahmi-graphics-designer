import { useCallback, useEffect, useState } from 'react';
import {
  Briefcase,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
} from 'lucide-react';
import { AdminContentTab } from '../components/admin/AdminContentTab.tsx';
import { AdminInquiriesTab } from '../components/admin/AdminInquiriesTab.tsx';
import { AdminPortfolioTab } from '../components/admin/AdminPortfolioTab.tsx';
import { AdminServicesTab } from '../components/admin/AdminServicesTab.tsx';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab.tsx';
import { useApp } from '../context/AppContext.tsx';
import type { ActivityLog, DashboardStats } from '../types.ts';

type AdminTab = 'dashboard' | 'portfolio' | 'services' | 'inquiries' | 'content' | 'settings';

export function AdminDashboardPage() {
  const { adminToken, adminUser, setAdminSession, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [statusBanner, setStatusBanner] = useState<string>('');

  const showStatus = useCallback((msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => {
      setStatusBanner((prev) => (prev === msg ? '' : prev));
    }, 4500);
  }, []);

  const fetchDashboard = useCallback(async () => {
    if (!adminToken) return;
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.status === 401) {
      setAdminSession(null, null);
      navigate('/admin/login');
      return;
    }
    if (res.ok) {
      const data = await res.json();
      setStats(data.stats);
      setActivities(data.recentActivities || []);
    }
  }, [adminToken, navigate, setAdminSession]);

  useEffect(() => {
    if (!adminToken) {
      navigate('/admin/login');
      return;
    }
    fetchDashboard();
  }, [adminToken, navigate, fetchDashboard]);

  const handleLogout = async () => {
    if (adminToken) {
      await fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
    }
    setAdminSession(null, null);
    navigate('/admin/login');
  };

  if (!adminToken) {
    return null;
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'portfolio', label: 'Portfolio Gallery', icon: ImageIcon },
    { id: 'services', label: 'Services & Products', icon: Briefcase },
    { id: 'inquiries', label: 'Customer Inquiries', icon: Inbox },
    { id: 'content', label: 'Content & Translations', icon: FileText },
    { id: 'settings', label: 'Settings & Security', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col lg:flex-row" dir="ltr">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#043927] text-[#FAF8F4] border-b lg:border-b-0 lg:border-r border-[#C99A3E]/30 flex flex-col justify-between shrink-0">
        <div className="p-5 space-y-6">
          <div>
            <p className="font-display text-lg font-bold text-white">FAHMI GRAPHICS</p>
            <p className="text-xs text-[#E2C07D]">Admin Control Panel</p>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 text-left ${
                    active
                      ? 'bg-[#047857] text-white'
                      : 'text-[#FAF8F4]/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/15 space-y-3 hidden lg:block">
          <div className="text-xs">
            <p className="font-semibold text-white truncate">{adminUser?.displayName}</p>
            <p className="text-[#FAF8F4]/70 truncate">{adminUser?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center p-2 rounded-lg bg-red-500/20 hover:bg-red-500/35 text-red-100"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="bg-white border-b border-[#E5DFD3] px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-sm font-medium text-[#374151]">
            <span className="text-[#6B7280]">Admin / </span>
            <span className="text-[#064E3B] font-semibold">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {statusBanner && (
              <span className="text-xs font-medium text-[#047857] bg-[#047857]/10 px-3 py-1.5 rounded-lg">
                {statusBanner}
              </span>
            )}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="lg:hidden px-3 py-1.5 rounded-lg border border-[#E5DFD3] text-xs font-medium text-[#064E3B]"
            >
              View Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="lg:hidden px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="p-6 max-w-6xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Total Products & Services', val: stats?.totalProducts ?? 0 },
                  { label: 'Service Categories', val: stats?.totalCategories ?? 0 },
                  { label: 'Portfolio Images', val: stats?.totalPortfolio ?? 0 },
                  { label: 'New Inquiries', val: stats?.newInquiries ?? 0 },
                  { label: 'Pending Inquiries', val: stats?.pendingInquiries ?? 0 },
                  { label: 'Completed Orders', val: stats?.completedOrders ?? 0 },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl bg-white border border-[#E5DFD3] p-5 space-y-1"
                  >
                    <p className="text-xs text-[#6B7280]">{kpi.label}</p>
                    <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#064E3B]">
                      {kpi.val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Navigation Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="p-4 rounded-xl bg-[#064E3B] text-white text-left hover:bg-[#047857] transition-colors"
                >
                  <p className="text-sm font-semibold">Manage Inquiries</p>
                  <p className="text-xs text-white/80 mt-1">
                    Review customer quotes, uploaded files, and send WhatsApp replies.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('portfolio')}
                  className="p-4 rounded-xl bg-white border border-[#E5DFD3] text-left hover:border-[#047857] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#064E3B]">Upload Portfolio Work</p>
                  <p className="text-xs text-[#4B5563] mt-1">
                    Replace sample layouts with genuine completed client prints.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className="p-4 rounded-xl bg-white border border-[#E5DFD3] text-left hover:border-[#047857] transition-colors"
                >
                  <p className="text-sm font-semibold text-[#064E3B]">Edit Logo &amp; Text</p>
                  <p className="text-xs text-[#4B5563] mt-1">
                    Update brand logo, banners, headings, and Urdu/English/Hindi translations.
                  </p>
                </button>
              </div>

              {/* Recent Activities */}
              <div className="rounded-xl bg-white border border-[#E5DFD3] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#E5DFD3]">
                  <h2 className="font-semibold text-sm text-[#064E3B]">Recent Activities</h2>
                </div>
                {activities.length === 0 ? (
                  <div className="p-6 text-xs text-[#6B7280]">No recent activities recorded.</div>
                ) : (
                  <div className="divide-y divide-[#F1EDE4]">
                    {activities.map((act) => (
                      <div
                        key={act.id}
                        className="px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#064E3B]">{act.action}</span> ·{' '}
                          <span className="text-[#374151]">{act.details}</span>
                        </div>
                        <span className="font-mono-tabular text-[#6B7280] shrink-0">
                          {act.actor} · {new Date(act.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <AdminPortfolioTab
              onStatus={(m) => {
                showStatus(m);
                fetchDashboard();
              }}
            />
          )}

          {activeTab === 'services' && (
            <AdminServicesTab
              onStatus={(m) => {
                showStatus(m);
                fetchDashboard();
              }}
            />
          )}

          {activeTab === 'inquiries' && (
            <AdminInquiriesTab onStatus={showStatus} onUpdated={fetchDashboard} />
          )}

          {activeTab === 'content' && <AdminContentTab onStatus={showStatus} />}

          {activeTab === 'settings' && <AdminSettingsTab onStatus={showStatus} />}
        </main>
      </div>
    </div>
  );
}
