import React, { useCallback, useEffect, useState } from 'react';
import { KeyRound, Plus, Save, Trash2, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import type {
  BusinessSettings,
  LangCode,
  LanguageSettings,
  SeoSettings,
  SocialSettings,
} from '../../types.ts';

interface AdminSettingsTabProps {
  onStatus: (msg: string) => void;
}

interface AdminRow {
  id: number;
  username: string;
  display_name: string;
  email: string;
  role: string;
}

export function AdminSettingsTab({ onStatus }: AdminSettingsTabProps) {
  const { settings, adminToken, adminUser, setAdminSession, refreshBootstrap } = useApp();

  const [business, setBusiness] = useState<BusinessSettings | null>(null);
  const [social, setSocial] = useState<SocialSettings | null>(null);
  const [seo, setSeo] = useState<SeoSettings | null>(null);
  const [languages, setLanguages] = useState<LanguageSettings | null>(null);

  // Admin account & password
  const [profileName, setProfileName] = useState(adminUser?.displayName || '');
  const [profileEmail, setProfileEmail] = useState(adminUser?.email || '');
  const [profileUsername, setProfileUsername] = useState(adminUser?.username || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [admins, setAdmins] = useState<AdminRow[]>([]);

  // New manager user
  const [mgrUsername, setMgrUsername] = useState('');
  const [mgrName, setMgrName] = useState('');
  const [mgrEmail, setMgrEmail] = useState('');
  const [mgrPassword, setMgrPassword] = useState('');

  const loadAdmins = useCallback(async () => {
    const res = await fetch('/api/admin/users', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      const data = await res.json();
      setAdmins(data.users || []);
    }
  }, [adminToken]);

  useEffect(() => {
    if (settings) {
      setBusiness({ ...settings.business });
      setSocial({ ...settings.social });
      setSeo({ ...settings.seo });
      setLanguages({ ...settings.languages });
    }
    loadAdmins();
  }, [settings, loadAdmins]);

  const saveSection = async (key: string, value: unknown, label: string) => {
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ key, value }),
    });
    if (res.ok) {
      await refreshBootstrap();
      onStatus(`${label} saved.`);
    } else {
      const d = await res.json();
      onStatus(d.error || `Failed to save ${label}.`);
    }
  };

  const handleUpdateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/account', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: profileUsername,
        displayName: profileName,
        email: profileEmail,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setAdminSession(adminToken, data.admin);
      await loadAdmins();
      onStatus('Administrator profile updated.');
    } else {
      onStatus(data.error || 'Could not update profile.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/auth/change-password', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (res.ok) {
      setCurrentPassword('');
      setNewPassword('');
      onStatus('Password changed successfully.');
    } else {
      onStatus(data.error || 'Could not change password.');
    }
  };

  const handleAddManager = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: mgrUsername,
        displayName: mgrName,
        email: mgrEmail,
        password: mgrPassword,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setMgrUsername('');
      setMgrName('');
      setMgrEmail('');
      setMgrPassword('');
      await loadAdmins();
      onStatus('New administrator account added.');
    } else {
      onStatus(data.error || 'Could not add administrator.');
    }
  };

  const toggleLang = (code: LangCode) => {
    if (!languages) return;
    const exists = languages.enabled.includes(code);
    if (exists && languages.enabled.length === 1) return; // keep at least 1 language
    const next = exists
      ? languages.enabled.filter((l) => l !== code)
      : [...languages.enabled, code];
    setLanguages({ ...languages, enabled: next });
  };

  return (
    <div className="space-y-8">
      {/* Business & Contact Details */}
      {business && (
        <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-[#064E3B]">
              Business Details, Contact &amp; Maps
            </h2>
            <button
              type="button"
              onClick={() => saveSection('business', business, 'Business settings')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Business Settings</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Business Name</label>
              <input
                type="text"
                value={business.name}
                onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={business.email}
                onChange={(e) => setBusiness({ ...business, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mobile Number</label>
              <input
                type="text"
                value={business.mobile}
                onChange={(e) => setBusiness({ ...business, mobile: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm font-mono-tabular"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={business.whatsapp}
                onChange={(e) => setBusiness({ ...business, whatsapp: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm font-mono-tabular"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Business Address (Optional — leave blank if India-wide online)
              </label>
              <input
                type="text"
                value={business.address}
                onChange={(e) => setBusiness({ ...business, address: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Google Maps Location URL</label>
              <input
                type="url"
                value={business.googleMapsUrl}
                onChange={(e) => setBusiness({ ...business, googleMapsUrl: e.target.value })}
                placeholder="https://maps.google.com/..."
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Social Media & SEO & Languages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {social && (
          <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-base text-[#064E3B]">Social Media URLs</h2>
              <button
                type="button"
                onClick={() => saveSection('social', social, 'Social links')}
                className="px-3.5 py-1.5 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                Save Social
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="url"
                value={social.facebook}
                onChange={(e) => setSocial({ ...social, facebook: e.target.value })}
                placeholder="Facebook Page URL"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <input
                type="url"
                value={social.instagram}
                onChange={(e) => setSocial({ ...social, instagram: e.target.value })}
                placeholder="Instagram URL"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <input
                type="url"
                value={social.youtube}
                onChange={(e) => setSocial({ ...social, youtube: e.target.value })}
                placeholder="YouTube Channel URL"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <input
                type="url"
                value={social.telegram}
                onChange={(e) => setSocial({ ...social, telegram: e.target.value })}
                placeholder="Telegram Channel URL"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>
          </div>
        )}

        {seo && languages && (
          <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-base text-[#064E3B]">SEO &amp; Language Settings</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => saveSection('seo', seo, 'SEO settings')}
                  className="px-3 py-1.5 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
                >
                  Save SEO
                </button>
                <button
                  type="button"
                  onClick={() => saveSection('languages', languages, 'Language settings')}
                  className="px-3 py-1.5 rounded-lg border border-[#064E3B] text-[#064E3B] text-xs font-semibold"
                >
                  Save Languages
                </button>
              </div>
            </div>
            <input
              type="text"
              value={seo.title}
              onChange={(e) => setSeo({ ...seo, title: e.target.value })}
              placeholder="SEO Meta Title"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <textarea
              rows={2}
              value={seo.description}
              onChange={(e) => setSeo({ ...seo, description: e.target.value })}
              placeholder="SEO Meta Description"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <textarea
              rows={2}
              value={seo.keywords}
              onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
              placeholder="SEO Keywords"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <div className="flex items-center gap-4 pt-1">
              <span className="text-xs font-semibold text-[#374151]">Enabled Languages:</span>
              {(['en', 'ur', 'hi'] as LangCode[]).map((code) => (
                <label key={code} className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={languages.enabled.includes(code)}
                    onChange={() => toggleLang(code)}
                  />
                  <span>{code === 'en' ? 'English' : code === 'ur' ? 'Urdu' : 'Hindi'}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Admin Security: Profile, Password Change & Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleUpdateAccount}
          className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4"
        >
          <h2 className="font-semibold text-base text-[#064E3B] flex items-center gap-2">
            <UserCheck className="w-4 h-4" />
            <span>Administrator Profile</span>
          </h2>
          <div className="space-y-3">
            <input
              type="text"
              required
              value={profileUsername}
              onChange={(e) => setProfileUsername(e.target.value)}
              placeholder="Username"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <input
              type="text"
              required
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="Display Name"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <input
              type="email"
              required
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              placeholder="Admin Email"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
          >
            Update Profile
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4"
        >
          <h2 className="font-semibold text-base text-[#064E3B] flex items-center gap-2">
            <KeyRound className="w-4 h-4" />
            <span>Change Password</span>
          </h2>
          <div className="space-y-3">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current Password"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password (min. 8 characters)"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
          >
            Change Password
          </button>
        </form>
      </div>

      {/* Manage Administrator Accounts */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-5">
        <h2 className="font-semibold text-base text-[#064E3B]">Administrator Accounts</h2>

        <form onSubmit={handleAddManager} className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
          <input
            type="text"
            required
            value={mgrUsername}
            onChange={(e) => setMgrUsername(e.target.value)}
            placeholder="Username"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
          />
          <input
            type="text"
            required
            value={mgrName}
            onChange={(e) => setMgrName(e.target.value)}
            placeholder="Full Name"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
          />
          <input
            type="email"
            required
            value={mgrEmail}
            onChange={(e) => setMgrEmail(e.target.value)}
            placeholder="Email"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
          />
          <input
            type="password"
            required
            minLength={8}
            value={mgrPassword}
            onChange={(e) => setMgrPassword(e.target.value)}
            placeholder="Password (8+ chars)"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Manager</span>
          </button>
        </form>

        <div className="divide-y divide-[#F1EDE4]">
          {admins.map((a) => (
            <div key={a.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-[#064E3B]">{a.display_name}</span> ·{' '}
                <span className="font-mono-tabular text-[#4B5563]">@{a.username}</span> ·{' '}
                <span className="text-[#6B7280]">{a.email}</span>
              </div>
              {a.id !== adminUser?.id && (
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/users/${a.id}`, {
                      method: 'DELETE',
                      headers: { Authorization: `Bearer ${adminToken}` },
                    });
                    await loadAdmins();
                  }}
                  className="p-1.5 rounded border border-red-200 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
