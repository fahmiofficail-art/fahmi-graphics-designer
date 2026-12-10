import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, MessageCircle, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import type { InquiryItem } from '../../types.ts';

interface AdminInquiriesTabProps {
  onStatus: (msg: string) => void;
  onUpdated: () => void;
}

const STATUSES: Array<InquiryItem['status']> = ['New', 'Quoted', 'In Progress', 'Completed', 'Cancelled'];

export function AdminInquiriesTab({ onStatus, onUpdated }: AdminInquiriesTabProps) {
  const { adminToken } = useApp();
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selected, setSelected] = useState<InquiryItem | null>(null);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries || []);
      }
    } finally {
      setLoading(false);
    }
  }, [adminToken]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (statusFilter !== 'ALL' && inq.status !== statusFilter) return false;
      if (!q) return true;
      return (
        inq.customer_name.toLowerCase().includes(q) ||
        inq.mobile.toLowerCase().includes(q) ||
        inq.inquiry_number.toLowerCase().includes(q) ||
        inq.required_product.toLowerCase().includes(q)
      );
    });
  }, [inquiries, search, statusFilter]);

  const handleSaveSelected = async () => {
    if (!selected) return;
    const res = await fetch(`/api/admin/inquiries/${selected.id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: selected.status,
        quoted_amount: selected.quoted_amount,
        admin_notes: selected.admin_notes,
      }),
    });
    if (res.ok) {
      await loadInquiries();
      onUpdated();
      onStatus(`Updated inquiry ${selected.inquiry_number}.`);
    } else {
      onStatus('Failed to update inquiry.');
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      if (selected?.id === id) setSelected(null);
      await loadInquiries();
      onUpdated();
      onStatus('Inquiry removed.');
    }
  };

  const buildCustomerWhatsApp = (inq: InquiryItem) => {
    const digits = (inq.whatsapp || inq.mobile).replace(/\D/g, '');
    const phone = digits.length === 10 ? `91${digits}` : digits;
    const msg = `Assalamu Alaikum ${inq.customer_name}! Regarding your inquiry ${inq.inquiry_number} at FAHMI GRAPHICS & DESIGNER for "${inq.required_product}"${
      inq.quoted_amount ? ` — Quoted Estimate: ${inq.quoted_amount}` : ''
    }.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="rounded-xl bg-white border border-[#E5DFD3] p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, mobile, or inquiry number (FG-...)"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['ALL', ...STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                statusFilter === st
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#FAF8F4] border border-[#E5DFD3] text-[#374151]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Split List & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-white border border-[#E5DFD3] overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#6B7280]">Loading inquiries...</div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#6B7280]">
              No inquiries found matching your criteria.
            </div>
          ) : (
            <div className="divide-y divide-[#F1EDE4] max-h-[600px] overflow-y-auto">
              {filtered.map((inq) => (
                <div
                  key={inq.id}
                  onClick={() => setSelected({ ...inq })}
                  className={`p-4 cursor-pointer transition-colors ${
                    selected?.id === inq.id ? 'bg-[#064E3B]/5' : 'hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#064E3B]">
                      {inq.inquiry_number}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        inq.status === 'New'
                          ? 'text-amber-700'
                          : inq.status === 'Completed'
                          ? 'text-emerald-700'
                          : 'text-[#4B5563]'
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#17201C] mt-1">{inq.customer_name}</p>
                  <p className="text-xs text-[#4B5563]">
                    {inq.required_product} · <span className="font-mono-tabular">{inq.mobile}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Inquiry Details */}
        <div className="lg:col-span-5">
          {selected ? (
            <div className="rounded-xl bg-white border border-[#E5DFD3] p-6 space-y-4">
              <div className="flex items-start justify-between border-b border-[#E5DFD3] pb-3">
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#B4832E]">
                    {selected.inquiry_number}
                  </span>
                  <h3 className="font-semibold text-base text-[#064E3B]">{selected.customer_name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="p-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50"
                  title="Delete Inquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs space-y-1.5 text-[#374151]">
                <p>
                  <strong>Mobile:</strong> <span className="font-mono-tabular">{selected.mobile}</span>{' '}
                  · <strong>WhatsApp:</strong>{' '}
                  <span className="font-mono-tabular">{selected.whatsapp}</span>
                </p>
                <p>
                  <strong>Location:</strong> {selected.city}, {selected.state}
                </p>
                <p>
                  <strong>Category:</strong> {selected.service_category}
                </p>
                <p>
                  <strong>Product:</strong> {selected.required_product}
                </p>
                <p>
                  <strong>Scope:</strong> {selected.order_type} · <strong>Language:</strong>{' '}
                  {selected.required_language}
                </p>
                <p>
                  <strong>Quantity:</strong> {selected.quantity} · <strong>Size:</strong>{' '}
                  {selected.dimensions}
                </p>
                {selected.instructions && (
                  <p className="pt-1 text-[#17201C] bg-[#FAF8F4] p-2.5 rounded border border-[#E5DFD3]">
                    <strong>Notes:</strong> {selected.instructions}
                  </p>
                )}
              </div>

              {selected.reference_file_url && (
                <div className="p-3 rounded-lg bg-[#FAF8F4] border border-[#E5DFD3] flex items-center justify-between gap-2">
                  <span className="text-xs truncate text-[#374151]">
                    File: {selected.reference_file_name || 'Customer Reference'}
                  </span>
                  <a
                    href={selected.reference_file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] shrink-0"
                  >
                    <span>Open File</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-[#E5DFD3]">
                <div>
                  <label className="block text-xs font-semibold mb-1">Inquiry Status</label>
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        status: e.target.value as InquiryItem['status'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Quoted Amount / Estimate</label>
                  <input
                    type="text"
                    value={selected.quoted_amount}
                    onChange={(e) => setSelected({ ...selected, quoted_amount: e.target.value })}
                    placeholder="e.g., Rs. 4,500 for 500 copies"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Internal Admin Notes</label>
                  <textarea
                    rows={3}
                    value={selected.admin_notes}
                    onChange={(e) => setSelected({ ...selected, admin_notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#E5DFD3] text-xs"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleSaveSelected}
                    className="px-4 py-2 rounded-lg bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold"
                  >
                    Save Status &amp; Notes
                  </button>
                  <a
                    href={buildCustomerWhatsApp(selected)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#059669] text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Customer</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-[#E5DFD3] p-8 text-center text-sm text-[#6B7280]">
              Select an inquiry on the left to inspect uploaded files, update status, or message the customer on WhatsApp.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
