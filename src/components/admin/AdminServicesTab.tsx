import React, { useMemo, useState } from 'react';
import { Plus, Star, Trash2, Upload, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { compressImageFile } from '../../lib/imageUtils.ts';
import type { ServiceCategory, ServiceItem } from '../../types.ts';

interface AdminServicesTabProps {
  onStatus: (msg: string) => void;
}

export function AdminServicesTab({ onStatus }: AdminServicesTabProps) {
  const { categories, services, adminToken, refreshBootstrap } = useApp();
  const [filterCat, setFilterCat] = useState('ALL');
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null);

  // Add new service state
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'madrasa-services');
  const [titleEn, setTitleEn] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descUr, setDescUr] = useState('');
  const [descHi, setDescHi] = useState('');
  const [priceLabel, setPriceLabel] = useState('Contact for Price');
  const [imageUrl, setImageUrl] = useState('');
  const [featured, setFeatured] = useState(false);

  const authHeaders = { Authorization: `Bearer ${adminToken}` };

  const visibleServices = useMemo(() => {
    if (filterCat === 'ALL') return services;
    return services.filter((s) => s.category_id === filterCat);
  }, [services, filterCat]);

  const uploadSingleImage = async (file: File): Promise<string> => {
    const compressed = await compressImageFile(file, 1400, 0.85);
    const fd = new FormData();
    fd.append('files', compressed);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: authHeaders,
      body: fd,
    });
    const data = await res.json();
    if (!res.ok || !data.files?.[0]?.url) {
      throw new Error(data.error || 'Upload failed');
    }
    return data.files[0].url;
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim()) return;
    const res = await fetch('/api/admin/services', {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category_id: categoryId,
        title_en: titleEn,
        title_ur: titleUr,
        title_hi: titleHi,
        description_en: descEn,
        description_ur: descUr,
        description_hi: descHi,
        price_label: priceLabel || 'Contact for Price',
        image_url: imageUrl,
        featured,
      }),
    });

    if (res.ok) {
      setTitleEn('');
      setTitleUr('');
      setTitleHi('');
      setDescEn('');
      setDescUr('');
      setDescHi('');
      setPriceLabel('Contact for Price');
      setImageUrl('');
      setFeatured(false);
      await refreshBootstrap();
      onStatus('New service added.');
    } else {
      onStatus('Failed to add service.');
    }
  };

  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const res = await fetch(`/api/admin/services/${editingService.id}`, {
      method: 'PUT',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify(editingService),
    });
    if (res.ok) {
      setEditingService(null);
      await refreshBootstrap();
      onStatus('Service updated.');
    }
  };

  const handleDeleteService = async (id: number) => {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      await refreshBootstrap();
      onStatus('Service deleted.');
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    const res = await fetch(`/api/admin/categories/${editingCategory.id}`, {
      method: 'PUT',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify(editingCategory),
    });
    if (res.ok) {
      setEditingCategory(null);
      await refreshBootstrap();
      onStatus('Category updated.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Manager */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4">
        <h2 className="font-semibold text-base text-[#064E3B]">
          Service Categories ({categories.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-3.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#064E3B] truncate">{cat.title_en}</p>
                <p className="text-xs text-[#6B7280] truncate">{cat.title_ur}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingCategory({ ...cat })}
                className="px-2.5 py-1 rounded border border-[#E5DFD3] bg-white text-xs font-medium shrink-0"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Service */}
      <form
        onSubmit={handleAddService}
        className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4"
      >
        <h2 className="font-semibold text-base text-[#064E3B] flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>Add New Product / Service</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title_en}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Price Label (or &ldquo;Contact for Price&rdquo;)
            </label>
            <input
              type="text"
              value={priceLabel}
              onChange={(e) => setPriceLabel(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
            />
          </div>
          <div className="flex items-end gap-4 pb-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              <span>Feature on Homepage</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder="Title (English) *"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            dir="rtl"
            value={titleUr}
            onChange={(e) => setTitleUr(e.target.value)}
            placeholder="عنوان (اردو)"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm font-urdu"
          />
          <input
            type="text"
            value={titleHi}
            onChange={(e) => setTitleHi(e.target.value)}
            placeholder="शीर्षक (हिन्दी)"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
          />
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
            placeholder="تفصیل (اردو)"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs font-urdu"
          />
          <textarea
            rows={2}
            value={descHi}
            onChange={(e) => setDescHi(e.target.value)}
            placeholder="विवरण (हिन्दी)"
            className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-[#047857] text-xs font-medium text-[#064E3B] cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{imageUrl ? 'Product Image Attached' : 'Upload Optional Product Image'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  const url = await uploadSingleImage(file);
                  setImageUrl(url);
                  onStatus('Product image uploaded.');
                } catch {
                  onStatus('Image upload failed.');
                }
              }}
              className="sr-only"
            />
          </label>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold"
          >
            Add Service
          </button>
        </div>
      </form>

      {/* Existing Services List */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold text-sm text-[#064E3B]">
            Services &amp; Products ({visibleServices.length})
          </h3>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-[#E5DFD3] text-xs"
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title_en}
              </option>
            ))}
          </select>
        </div>

        <div className="divide-y divide-[#F1EDE4] max-h-[540px] overflow-y-auto">
          {visibleServices.map((svc) => (
            <div key={svc.id} className="px-6 py-3.5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#6B7280]">
                  {svc.category_id} · <span className="text-[#047857]">{svc.price_label}</span>
                </p>
                <p className="text-sm font-semibold text-[#17201C] truncate">{svc.title_en}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/services/${svc.id}`, {
                      method: 'PUT',
                      headers: { ...authHeaders, 'Content-Type': 'application/json' },
                      body: JSON.stringify({ ...svc, featured: svc.featured ? 0 : 1 }),
                    });
                    await refreshBootstrap();
                  }}
                  className={`p-1.5 rounded border ${
                    svc.featured
                      ? 'border-[#C99A3E] text-[#B4832E] bg-[#C99A3E]/10'
                      : 'border-[#E5DFD3] text-[#6B7280]'
                  }`}
                  title="Feature on Homepage"
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditingService({ ...svc })}
                  className="px-2.5 py-1 rounded border border-[#E5DFD3] text-xs font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteService(svc.id)}
                  className="p-1.5 rounded border border-red-200 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleUpdateService}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <h3 className="font-semibold text-base text-[#064E3B]">Edit Service</h3>
              <button type="button" onClick={() => setEditingService(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={editingService.category_id}
                onChange={(e) =>
                  setEditingService({ ...editingService, category_id: e.target.value })
                }
                className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title_en}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={editingService.price_label}
                onChange={(e) =>
                  setEditingService({ ...editingService, price_label: e.target.value })
                }
                placeholder="Price or Contact for Price"
                className="px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
              />
            </div>
            <input
              type="text"
              value={editingService.title_en}
              onChange={(e) => setEditingService({ ...editingService, title_en: e.target.value })}
              placeholder="Title (EN)"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <input
              type="text"
              dir="rtl"
              value={editingService.title_ur}
              onChange={(e) => setEditingService({ ...editingService, title_ur: e.target.value })}
              placeholder="Title (UR)"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm font-urdu"
            />
            <input
              type="text"
              value={editingService.title_hi}
              onChange={(e) => setEditingService({ ...editingService, title_hi: e.target.value })}
              placeholder="Title (HI)"
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <textarea
              rows={2}
              value={editingService.description_en}
              onChange={(e) =>
                setEditingService({ ...editingService, description_en: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <textarea
              rows={2}
              dir="rtl"
              value={editingService.description_ur}
              onChange={(e) =>
                setEditingService({ ...editingService, description_ur: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
            />
            <textarea
              rows={2}
              value={editingService.description_hi}
              onChange={(e) =>
                setEditingService({ ...editingService, description_hi: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={Boolean(editingService.featured)}
                  onChange={(e) =>
                    setEditingService({ ...editingService, featured: e.target.checked ? 1 : 0 })
                  }
                />
                <span>Featured on Homepage</span>
              </label>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Category Modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCategory}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <h3 className="font-semibold text-base text-[#064E3B]">
                Edit Category: {editingCategory.id}
              </h3>
              <button type="button" onClick={() => setEditingCategory(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              value={editingCategory.title_en}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, title_en: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <input
              type="text"
              dir="rtl"
              value={editingCategory.title_ur}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, title_ur: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm font-urdu"
            />
            <input
              type="text"
              value={editingCategory.title_hi}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, title_hi: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
            />
            <textarea
              rows={2}
              value={editingCategory.description_en}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, description_en: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <textarea
              rows={2}
              dir="rtl"
              value={editingCategory.description_ur}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, description_ur: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs font-urdu"
            />
            <textarea
              rows={2}
              value={editingCategory.description_hi}
              onChange={(e) =>
                setEditingCategory({ ...editingCategory, description_hi: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#064E3B] text-white text-xs font-semibold"
              >
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
