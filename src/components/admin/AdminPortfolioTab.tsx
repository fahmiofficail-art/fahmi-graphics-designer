import React, { useState } from 'react';
import { Eye, Plus, Star, Trash2, Upload, X } from 'lucide-react';
import { ResilientImage } from '../ResilientImage.tsx';
import { useApp } from '../../context/AppContext.tsx';
import { compressImageFile } from '../../lib/imageUtils.ts';
import { PORTFOLIO_CATEGORIES, type PortfolioItem } from '../../types.ts';

interface AdminPortfolioTabProps {
  onStatus: (msg: string) => void;
}

export function AdminPortfolioTab({ onStatus }: AdminPortfolioTabProps) {
  const { portfolio, adminToken, refreshBootstrap } = useApp();

  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState<string>(PORTFOLIO_CATEGORIES[0]);
  const [titleEn, setTitleEn] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descUr, setDescUr] = useState('');
  const [descHi, setDescHi] = useState('');
  const [featured, setFeatured] = useState(false);
  const [isSample, setIsSample] = useState(false);
  const [displayOrder, setDisplayOrder] = useState(1);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [previewItem, setPreviewItem] = useState<PortfolioItem | null>(null);

  const authHeaders = { Authorization: `Bearer ${adminToken}` };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      onStatus('Please select one or more images to upload.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      for (const file of selectedFiles) {
        const compressed = await compressImageFile(file, 1800, 0.85);
        formData.append('files', compressed);
      }

      const upRes = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: authHeaders,
        body: formData,
      });
      const upData = await upRes.json();
      if (!upRes.ok) {
        onStatus(upData.error || 'Upload failed.');
        return;
      }

      const itemsToCreate = (upData.files as Array<{ url: string; originalName: string }>).map(
        (f, i) => ({
          category,
          title_en: titleEn.trim() || f.originalName.replace(/\.[^.]+$/, ''),
          title_ur: titleUr.trim() || titleEn.trim() || f.originalName,
          title_hi: titleHi.trim() || titleEn.trim() || f.originalName,
          description_en: descEn.trim(),
          description_ur: descUr.trim(),
          description_hi: descHi.trim(),
          image_url: f.url,
          featured,
          is_sample: isSample,
          display_order: displayOrder + i,
        })
      );

      const saveRes = await fetch('/api/admin/portfolio', {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: itemsToCreate }),
      });

      if (!saveRes.ok) {
        onStatus('Uploaded image, but failed saving portfolio entry.');
        return;
      }

      setSelectedFiles([]);
      setTitleEn('');
      setTitleUr('');
      setTitleHi('');
      setDescEn('');
      setDescUr('');
      setDescHi('');
      await refreshBootstrap();
      onStatus(`Added ${itemsToCreate.length} portfolio item(s) successfully.`);
    } catch {
      onStatus('Network error uploading portfolio images.');
    } finally {
      setUploading(false);
    }
  };

  const handleUpdateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const res = await fetch(`/api/admin/portfolio/${editing.id}`, {
      method: 'PUT',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      setEditing(null);
      await refreshBootstrap();
      onStatus('Portfolio item updated.');
    } else {
      onStatus('Could not update portfolio item.');
    }
  };

  const handleToggleFeatured = async (item: PortfolioItem) => {
    await fetch(`/api/admin/portfolio/${item.id}`, {
      method: 'PUT',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, featured: item.featured ? 0 : 1 }),
    });
    await refreshBootstrap();
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/portfolio/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      await refreshBootstrap();
      onStatus('Portfolio item removed.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Single or Multiple Images */}
      <form
        onSubmit={handleUploadSubmit}
        className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-base text-[#064E3B] flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>Upload Portfolio Images (Single or Multiple)</span>
          </h2>
          <span className="text-xs text-[#6B7280]">Auto-compressed before upload</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
            >
              {PORTFOLIO_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Display Order</label>
            <input
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-mono-tabular"
            />
          </div>
          <div className="flex items-end gap-5 pb-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              <span>Featured on Home</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
              <input
                type="checkbox"
                checked={isSample}
                onChange={(e) => setIsSample(e.target.checked)}
              />
              <span>Mark as Sample Layout</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Title (English)</label>
            <input
              type="text"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="Project title in English"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Title (Urdu)</label>
            <input
              type="text"
              dir="rtl"
              value={titleUr}
              onChange={(e) => setTitleUr(e.target.value)}
              placeholder="عنوان اردو میں"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-urdu"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">Title (Hindi)</label>
            <input
              type="text"
              value={titleHi}
              onChange={(e) => setTitleHi(e.target.value)}
              placeholder="शीर्षक हिन्दी में"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <textarea
            rows={2}
            value={descEn}
            onChange={(e) => setDescEn(e.target.value)}
            placeholder="Description (English)"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs"
          />
          <textarea
            rows={2}
            dir="rtl"
            value={descUr}
            onChange={(e) => setDescUr(e.target.value)}
            placeholder="تفصیل اردو میں"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs font-urdu"
          />
          <textarea
            rows={2}
            value={descHi}
            onChange={(e) => setDescHi(e.target.value)}
            placeholder="विवरण हिन्दी में"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-dashed border-[#047857] bg-[#FAF8F4] cursor-pointer text-xs font-medium text-[#064E3B]">
            <Upload className="w-4 h-4" />
            <span>
              {selectedFiles.length > 0
                ? `${selectedFiles.length} image(s) selected`
                : 'Select Image(s) (PNG, JPG, WebP)'}
            </span>
            <input
              type="file"
              multiple
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
              className="sr-only"
            />
          </label>

          <button
            type="submit"
            disabled={uploading}
            className="px-5 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white text-xs font-semibold"
          >
            {uploading ? 'Uploading & Optimizing...' : 'Upload & Publish to Portfolio'}
          </button>
        </div>
      </form>

      {/* Portfolio List */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5DFD3] flex items-center justify-between">
          <h3 className="font-semibold text-sm text-[#064E3B]">
            All Portfolio Items ({portfolio.length})
          </h3>
        </div>
        <div className="divide-y divide-[#F1EDE4]">
          {portfolio.map((item) => (
            <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-24 h-18 rounded-lg overflow-hidden border border-[#E5DFD3] shrink-0 bg-[#FAF8F4]">
                <ResilientImage
                  src={item.image_url}
                  alt={item.title_en}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-xs text-[#6B7280]">
                  <span className="font-mono-tabular">#{item.display_order}</span> · {item.category}{' '}
                  ·{' '}
                  <span className={item.is_sample ? 'text-[#B4832E]' : 'text-[#047857]'}>
                    {item.is_sample ? 'Sample Layout' : 'Genuine Studio Work'}
                  </span>
                </p>
                <p className="text-sm font-semibold text-[#17201C] truncate">{item.title_en}</p>
                <p className="text-xs text-[#4B5563] truncate">{item.title_ur}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(item)}
                  title="Toggle Featured"
                  className={`p-2 rounded-lg border text-xs ${
                    item.featured
                      ? 'bg-[#C99A3E]/15 border-[#C99A3E] text-[#B4832E]'
                      : 'border-[#E5DFD3] text-[#6B7280]'
                  }`}
                >
                  <Star className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="p-2 rounded-lg border border-[#E5DFD3] text-[#374151] hover:border-[#047857]"
                  title="Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing({ ...item })}
                  className="px-3 py-1.5 rounded-lg border border-[#E5DFD3] text-xs font-medium text-[#064E3B] hover:border-[#064E3B]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleUpdateItem}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <h3 className="font-semibold text-base text-[#064E3B]">Edit Portfolio Item</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
                >
                  {PORTFOLIO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Display Order</label>
                <input
                  type="number"
                  value={editing.display_order}
                  onChange={(e) => setEditing({ ...editing, display_order: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
                />
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={editing.title_en}
                onChange={(e) => setEditing({ ...editing, title_en: e.target.value })}
                placeholder="English Title"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
              <input
                type="text"
                dir="rtl"
                value={editing.title_ur}
                onChange={(e) => setEditing({ ...editing, title_ur: e.target.value })}
                placeholder="Urdu Title"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm font-urdu"
              />
              <input
                type="text"
                value={editing.title_hi}
                onChange={(e) => setEditing({ ...editing, title_hi: e.target.value })}
                placeholder="Hindi Title"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
              <textarea
                rows={2}
                value={editing.description_en}
                onChange={(e) => setEditing({ ...editing, description_en: e.target.value })}
                placeholder="English Description"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
              <textarea
                rows={2}
                dir="rtl"
                value={editing.description_ur}
                onChange={(e) => setEditing({ ...editing, description_ur: e.target.value })}
                placeholder="Urdu Description"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
              />
              <textarea
                rows={2}
                value={editing.description_hi}
                onChange={(e) => setEditing({ ...editing, description_hi: e.target.value })}
                placeholder="Hindi Description"
                className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
              />
            </div>

            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked ? 1 : 0 })}
                />
                <span>Featured on Homepage</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_sample)}
                  onChange={(e) => setEditing({ ...editing, is_sample: e.target.checked ? 1 : 0 })}
                />
                <span>Sample Layout Label</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-[#E5DFD3] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Quick Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5DFD3]">
              <span className="text-sm font-semibold text-[#064E3B]">{previewItem.title_en}</span>
              <button type="button" onClick={() => setPreviewItem(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={previewItem.image_url}
              alt={previewItem.title_en}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
