import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { compressImageFile } from '../../lib/imageUtils.ts';
import type { BusinessSettings, ContentSettings, TranslationRow } from '../../types.ts';

interface AdminContentTabProps {
  onStatus: (msg: string) => void;
}

export function AdminContentTab({ onStatus }: AdminContentTabProps) {
  const { settings, translationRows, adminToken, refreshBootstrap } = useApp();

  const [content, setContent] = useState<ContentSettings | null>(null);
  const [business, setBusiness] = useState<BusinessSettings | null>(null);
  const [rows, setRows] = useState<TranslationRow[]>([]);

  // New translation entry
  const [newKey, setNewKey] = useState('');
  const [newEn, setNewEn] = useState('');
  const [newUr, setNewUr] = useState('');
  const [newHi, setNewHi] = useState('');

  useEffect(() => {
    if (settings) {
      setContent({ ...settings.content });
      setBusiness({ ...settings.business });
    }
    setRows(translationRows.map((r) => ({ ...r })));
  }, [settings, translationRows]);

  const authHeaders = {
    Authorization: `Bearer ${adminToken}`,
    'Content-Type': 'application/json',
  };

  const uploadMediaField = async (
    file: File,
    field: 'logoUrl' | 'heroBannerUrl' | 'aboutBannerUrl' | 'printingBannerUrl'
  ) => {
    if (!business) return;
    const compressed = await compressImageFile(file, 1800, 0.85);
    const fd = new FormData();
    fd.append('files', compressed);
    const upRes = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: fd,
    });
    const upData = await upRes.json();
    if (!upRes.ok || !upData.files?.[0]?.url) {
      onStatus('Image upload failed.');
      return;
    }
    const updated = { ...business, [field]: upData.files[0].url };
    setBusiness(updated);
    await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ key: 'business', value: updated }),
    });
    await refreshBootstrap();
    onStatus(`Updated ${field} successfully.`);
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ key: 'content', value: content }),
    });
    if (res.ok) {
      await refreshBootstrap();
      onStatus('Website headings, About Us, and Footer content saved.');
    } else {
      onStatus('Failed to save content.');
    }
  };

  const handleSaveTranslation = async (row: TranslationRow) => {
    const res = await fetch('/api/admin/translations', {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify(row),
    });
    if (res.ok) {
      await refreshBootstrap();
      onStatus(`Saved translation "${row.tkey}".`);
    }
  };

  const handleAddTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || !newEn.trim()) return;
    const res = await fetch('/api/admin/translations', {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({
        tkey: newKey.trim(),
        en: newEn.trim(),
        ur: newUr.trim() || newEn.trim(),
        hi: newHi.trim() || newEn.trim(),
        category: 'custom',
      }),
    });
    if (res.ok) {
      setNewKey('');
      setNewEn('');
      setNewUr('');
      setNewHi('');
      await refreshBootstrap();
      onStatus('Translation key added.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Logo & Website Banners */}
      {business && (
        <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-5">
          <h2 className="font-semibold text-base text-[#064E3B]">
            Brand Logo &amp; Website Banners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                { field: 'logoUrl', label: 'Website Logo' },
                { field: 'heroBannerUrl', label: 'Homepage Hero Image' },
                { field: 'aboutBannerUrl', label: 'About / Publishing Image' },
                { field: 'printingBannerUrl', label: 'Printing Press Banner' },
              ] as const
            ).map((item) => (
              <div key={item.field} className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] space-y-3">
                <p className="text-xs font-semibold text-[#064E3B]">{item.label}</p>
                {business[item.field] ? (
                  <img
                    src={business[item.field]}
                    alt={item.label}
                    className="w-full h-24 object-contain rounded bg-white border border-[#E5DFD3]"
                  />
                ) : (
                  <div className="w-full h-24 rounded bg-white border border-dashed border-[#E5DFD3] flex items-center justify-center text-xs text-[#6B7280]">
                    Default FG Emblem
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#064E3B] text-white text-xs font-medium cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload New</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadMediaField(f, item.field);
                      }}
                      className="sr-only"
                    />
                  </label>
                  {item.field === 'logoUrl' && business.logoUrl && (
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = { ...business, logoUrl: '' };
                        setBusiness(updated);
                        await fetch('/api/admin/settings', {
                          method: 'PUT',
                          headers: authHeaders,
                          body: JSON.stringify({ key: 'business', value: updated }),
                        });
                        await refreshBootstrap();
                      }}
                      className="text-xs text-red-700 hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Homepage, About & Footer Multilingual Content */}
      {content && (
        <form
          onSubmit={handleSaveContent}
          className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-[#064E3B]">
              Homepage Headings, About Us &amp; Footer Content
            </h2>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Content</span>
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#B4832E]">Hero Main Heading</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <textarea
                rows={2}
                value={content.hero_heading_en}
                onChange={(e) => setContent({ ...content, hero_heading_en: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <textarea
                rows={2}
                dir="rtl"
                value={content.hero_heading_ur}
                onChange={(e) => setContent({ ...content, hero_heading_ur: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <textarea
                rows={2}
                value={content.hero_heading_hi}
                onChange={(e) => setContent({ ...content, hero_heading_hi: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>

            <p className="text-xs font-semibold text-[#B4832E]">Hero Subtitle</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <textarea
                rows={3}
                value={content.hero_sub_en}
                onChange={(e) => setContent({ ...content, hero_sub_en: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <textarea
                rows={3}
                dir="rtl"
                value={content.hero_sub_ur}
                onChange={(e) => setContent({ ...content, hero_sub_ur: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <textarea
                rows={3}
                value={content.hero_sub_hi}
                onChange={(e) => setContent({ ...content, hero_sub_hi: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>

            <p className="text-xs font-semibold text-[#B4832E]">India-Wide Order Acceptance Banner</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                value={content.india_banner_en}
                onChange={(e) => setContent({ ...content, india_banner_en: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={content.india_banner_ur}
                onChange={(e) => setContent({ ...content, india_banner_ur: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <input
                type="text"
                value={content.india_banner_hi}
                onChange={(e) => setContent({ ...content, india_banner_hi: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>

            <p className="text-xs font-semibold text-[#B4832E]">About Us Description</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <textarea
                rows={4}
                value={content.about_intro_en}
                onChange={(e) => setContent({ ...content, about_intro_en: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <textarea
                rows={4}
                dir="rtl"
                value={content.about_intro_ur}
                onChange={(e) => setContent({ ...content, about_intro_ur: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <textarea
                rows={4}
                value={content.about_intro_hi}
                onChange={(e) => setContent({ ...content, about_intro_hi: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>

            <p className="text-xs font-semibold text-[#B4832E]">Footer Description</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                value={content.footer_note_en}
                onChange={(e) => setContent({ ...content, footer_note_en: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={content.footer_note_ur}
                onChange={(e) => setContent({ ...content, footer_note_ur: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <input
                type="text"
                value={content.footer_note_hi}
                onChange={(e) => setContent({ ...content, footer_note_hi: e.target.value })}
                className="p-2.5 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>
          </div>
        </form>
      )}

      {/* Translations Editor */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-5">
        <h2 className="font-semibold text-base text-[#064E3B]">
          Multilingual Translation Keys (Add &amp; Edit)
        </h2>

        <form onSubmit={handleAddTranslation} className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
          <input
            type="text"
            required
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="key (e.g., nav.home)"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs font-mono-tabular"
          />
          <input
            type="text"
            required
            value={newEn}
            onChange={(e) => setNewEn(e.target.value)}
            placeholder="English"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs"
          />
          <input
            type="text"
            dir="rtl"
            value={newUr}
            onChange={(e) => setNewUr(e.target.value)}
            placeholder="اردو"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs font-urdu"
          />
          <input
            type="text"
            value={newHi}
            onChange={(e) => setNewHi(e.target.value)}
            placeholder="हिन्दी"
            className="px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Key</span>
          </button>
        </form>

        <div className="divide-y divide-[#F1EDE4]">
          {rows.map((row, idx) => (
            <div key={row.tkey} className="py-3 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
              <span className="md:col-span-2 font-mono-tabular text-xs font-semibold text-[#064E3B] truncate">
                {row.tkey}
              </span>
              <input
                type="text"
                value={row.en}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx].en = e.target.value;
                  setRows(next);
                }}
                className="md:col-span-3 px-2.5 py-1.5 rounded border border-[#E5DFD3] text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={row.ur}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx].ur = e.target.value;
                  setRows(next);
                }}
                className="md:col-span-3 px-2.5 py-1.5 rounded border border-[#E5DFD3] text-xs font-urdu"
              />
              <input
                type="text"
                value={row.hi}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx].hi = e.target.value;
                  setRows(next);
                }}
                className="md:col-span-3 px-2.5 py-1.5 rounded border border-[#E5DFD3] text-xs"
              />
              <div className="md:col-span-1 flex items-center gap-1 justify-end">
                <button
                  type="button"
                  onClick={() => handleSaveTranslation(row)}
                  className="p-1.5 rounded border border-[#E5DFD3] text-[#064E3B] hover:border-[#047857]"
                  title="Save Key"
                >
                  <Save className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/translations/${encodeURIComponent(row.tkey)}`, {
                      method: 'DELETE',
                      headers: { Authorization: `Bearer ${adminToken}` },
                    });
                    await refreshBootstrap();
                  }}
                  className="p-1.5 rounded border border-red-200 text-red-700"
                  title="Delete Key"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
