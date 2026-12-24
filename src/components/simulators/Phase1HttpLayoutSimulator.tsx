import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
  layoutOnly?: boolean;
}

interface HttpPreset {
  id: string;
  label: string;
  method: 'GET' | 'POST' | 'PATCH';
  path: string;
  headers: Record<string, string>;
  body?: string;
  status: number;
  statusText: string;
  latencyMs: number;
  responseHeaders: Record<string, string>;
  responseBody: string;
  insight: string;
}

const HTTP_PRESETS: HttpPreset[] = [
  {
    id: 'get-products',
    label: 'GET Katalog Produk',
    method: 'GET',
    path: '/api/products?q=kopi',
    headers: { Host: 'pos.tokokarsa.id', Accept: 'application/json' },
    status: 200,
    statusText: 'OK',
    latencyMs: 38,
    responseHeaders: { 'Content-Type': 'application/json', 'Cache-Control': 'private, max-age=30' },
    responseBody: JSON.stringify(
      { data: [{ id: 101, sku: 'KP-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 }] },
      null,
      2
    ),
    insight: 'GET bersifat aman dan idempoten: hanya membaca data tanpa mengubah stok atau saldo di server.',
  },
  {
    id: 'post-order',
    label: 'POST Checkout Valid',
    method: 'POST',
    path: '/api/orders',
    headers: {
      Host: 'pos.tokokarsa.id',
      'Content-Type': 'application/json',
      Authorization: 'Bearer eyJhbGciOi...kasir01',
    },
    body: JSON.stringify({ items: [{ productId: 101, qty: 2 }], paymentMethod: 'QRIS' }, null, 2),
    status: 201,
    statusText: 'Created',
    latencyMs: 92,
    responseHeaders: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    responseBody: JSON.stringify(
      { orderId: 'INV-2026-00419', totalAmount: 90000, status: 'PAID' },
      null,
      2
    ),
    insight: '201 Created dipakai khusus saat resource baru (nota penjualan) berhasil dibuat. Cache-Control: no-store mencegah nota tersimpan di cache proxy.',
  },
  {
    id: 'bad-qty',
    label: 'POST Qty Negatif (400)',
    method: 'POST',
    path: '/api/orders',
    headers: {
      Host: 'pos.tokokarsa.id',
      'Content-Type': 'application/json',
      Authorization: 'Bearer eyJhbGciOi...kasir01',
    },
    body: JSON.stringify({ items: [{ productId: 101, qty: -3 }], paymentMethod: 'CASH' }, null, 2),
    status: 400,
    statusText: 'Bad Request',
    latencyMs: 14,
    responseHeaders: { 'Content-Type': 'application/json' },
    responseBody: JSON.stringify({ error: 'Quantity harus bilangan bulat positif (>= 1)' }, null, 2),
    insight: '400 Bad Request menandakan kesalahan di payload pengirim. Server menolak sebelum menyentuh PostgreSQL.',
  },
  {
    id: 'no-auth',
    label: 'GET Tanpa Login (401)',
    method: 'GET',
    path: '/api/reports/daily',
    headers: { Host: 'pos.tokokarsa.id', Accept: 'application/json' },
    status: 401,
    statusText: 'Unauthorized',
    latencyMs: 9,
    responseHeaders: { 'Content-Type': 'application/json', 'WWW-Authenticate': 'Bearer' },
    responseBody: JSON.stringify({ error: 'Token sesi tidak ditemukan. Silakan login.' }, null, 2),
    insight: '401 berarti identitas belum diketahui. Berbeda dengan 403 Forbidden (sudah login, tetapi perannya tidak diizinkan).',
  },
  {
    id: 'not-found',
    label: 'PATCH Produk Tidak Ada (404)',
    method: 'PATCH',
    path: '/api/products/9999/stock',
    headers: {
      Host: 'pos.tokokarsa.id',
      'Content-Type': 'application/json',
      Authorization: 'Bearer eyJhbGciOi...gudang02',
    },
    body: JSON.stringify({ delta: 10 }, null, 2),
    status: 404,
    statusText: 'Not Found',
    latencyMs: 22,
    responseHeaders: { 'Content-Type': 'application/json' },
    responseBody: JSON.stringify({ error: 'Produk dengan ID 9999 tidak ditemukan' }, null, 2),
    insight: '404 Not Found menginformasikan secara jujur bahwa resource pada path tersebut tidak ada di database.',
  },
];

export function Phase1HttpLayoutSimulator({ onInteract, layoutOnly = false }: SimulatorProps) {
  const [mode, setMode] = useState<'http' | 'layout'>('layout');
  const [selectedId, setSelectedId] = useState<string>(HTTP_PRESETS[1].id);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [borderBox, setBorderBox] = useState<boolean>(true);

  const activePreset = HTTP_PRESETS.find((p) => p.id === selectedId) ?? HTTP_PRESETS[0];
  const effectiveMode: 'http' | 'layout' = layoutOnly ? 'layout' : mode;

  const handleSelectPreset = (id: string) => {
    setSelectedId(id);
    onInteract();
  };

  const handleMode = (next: 'http' | 'layout') => {
    if (layoutOnly) return;
    setMode(next);
    onInteract();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-app-border pb-3">
        {layoutOnly ? (
          <span className="rounded-md bg-app-primary px-3 py-1.5 text-xs font-medium text-white">
            1. Uji CSS Grid &amp; Box Model Kasir
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleMode('layout')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                effectiveMode === 'layout'
                  ? 'bg-app-primary text-white'
                  : 'border border-app-border bg-app-surface text-app-muted hover:text-app-ink'
              }`}
            >
              1. Uji CSS Grid & Box Model Kasir
            </button>
            <button
              type="button"
              onClick={() => handleMode('http')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                effectiveMode === 'http'
                  ? 'bg-app-primary text-white'
                  : 'border border-app-border bg-app-surface text-app-muted hover:text-app-ink'
              }`}
            >
              2. Inspektor HTTP (Cuplikan F01/F13)
            </button>
          </div>
        )}
        <span className="font-mono text-xs text-app-muted">
          {effectiveMode === 'http'
            ? 'Protokol: HTTPS/1.1 · TLS 1.3'
            : 'Simulasi Viewport & border-box'}
        </span>
      </div>

      {effectiveMode === 'http' ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
              Pilih Skenario Request
            </p>
            <div className="divide-y divide-app-border rounded-md border border-app-border bg-app-surface">
              {HTTP_PRESETS.map((preset) => {
                const active = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-xs transition-colors ${
                      active ? 'bg-app-elevated font-semibold text-app-brand' : 'text-app-body hover:bg-app-hover'
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span className="font-mono text-[11px] text-app-accent">{preset.status}</span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-md border border-app-border bg-app-surface p-3 text-xs leading-relaxed text-app-body">
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                Catatan Protokol
              </p>
              <p className="mt-1">{activePreset.insight}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:col-span-8">
            <div className="rounded-md border border-app-border bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
              <div className="mb-2 flex items-center justify-between border-b border-[#374151] pb-2 text-[11px] text-[#9CA3AF]">
                <span>HTTP REQUEST (CLIENT → SERVER)</span>
                <span className="text-[#F59E0B]">{activePreset.method}</span>
              </div>
              <p className="text-white">
                {activePreset.method} {activePreset.path} HTTP/1.1
              </p>
              <div className="mt-2 space-y-0.5 text-[11px] text-[#9CA3AF]">
                {Object.entries(activePreset.headers).map(([k, v]) => (
                  <p key={k}>
                    <span className="text-[#D1D5DB]">{k}:</span> {v}
                  </p>
                ))}
              </div>
              {activePreset.body && (
                <pre className="mt-3 overflow-x-auto border-t border-[#374151] pt-2 text-[11px] text-[#A7F3D0]">
                  {activePreset.body}
                </pre>
              )}
            </div>

            <div className="rounded-md border border-app-border bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
              <div className="mb-2 flex items-center justify-between border-b border-[#374151] pb-2 text-[11px] text-[#9CA3AF]">
                <span>HTTP RESPONSE (SERVER → CLIENT)</span>
                <span className={activePreset.status < 300 ? 'text-[#34D399]' : 'text-[#F87171]'}>
                  {activePreset.status} {activePreset.statusText} · {activePreset.latencyMs}ms
                </span>
              </div>
              <p className="text-white">
                HTTP/1.1 {activePreset.status} {activePreset.statusText}
              </p>
              <div className="mt-2 space-y-0.5 text-[11px] text-[#9CA3AF]">
                {Object.entries(activePreset.responseHeaders).map(([k, v]) => (
                  <p key={k}>
                    <span className="text-[#D1D5DB]">{k}:</span> {v}
                  </p>
                ))}
              </div>
              <pre className="mt-3 overflow-x-auto border-t border-[#374151] pt-2 text-[11px] text-[#FDE68A]">
                {activePreset.responseBody}
              </pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-app-border bg-app-surface p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
                Lebar Layar:
              </span>
              {(['desktop', 'tablet', 'mobile'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setViewport(v);
                    onInteract();
                  }}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                    viewport === v
                      ? 'bg-app-primary text-white'
                      : 'border border-app-border bg-app-surface text-app-muted'
                  }`}
                >
                  {v === 'desktop' ? 'Desktop (1200px)' : v === 'tablet' ? 'Tablet (768px)' : 'Mobile (390px)'}
                </button>
              ))}
            </div>
            <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-app-ink">
              <input
                type="checkbox"
                checked={borderBox}
                onChange={(e) => {
                  setBorderBox(e.target.checked);
                  onInteract();
                }}
              />
              box-sizing: {borderBox ? 'border-box (Aman)' : 'content-box (Bocor Padding!)'}
            </label>
          </div>

          <div className="overflow-x-auto rounded-md border border-app-border bg-app-surface p-4">
            <div
              className="mx-auto border border-app-rule bg-app-elevated p-3 transition-all"
              style={{
                maxWidth: viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '560px' : '320px',
              }}
            >
              <div className="mb-2 flex items-center justify-between border-b border-app-border pb-2 font-mono text-[11px] text-app-body">
                <span>&lt;header&gt; TokoKarsa POS</span>
                <span>
                  {viewport === 'desktop' ? 'grid-template-columns: minmax(0,1fr) 220px' : 'grid-template-columns: 1fr'}
                </span>
              </div>
              <div
                className="grid gap-3"
                style={{
                  gridTemplateColumns: viewport === 'desktop' ? 'minmax(0, 1fr) 220px' : '1fr',
                }}
              >
                <div className="rounded border border-app-border bg-app-surface p-3">
                  <p className="font-mono text-[11px] text-app-accent">&lt;section&gt; Katalog Produk</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    <div className="border border-app-border p-2">Kopi Arabika · Rp 45.000</div>
                    <div className="border border-app-border p-2">Susu Oat · Rp 32.000</div>
                  </div>
                </div>
                <div
                  className="rounded border border-app-brand bg-app-surface text-xs"
                  style={{
                    boxSizing: borderBox ? 'border-box' : 'content-box',
                    width: '100%',
                    padding: '13px',
                  }}
                >
                  <p className="font-mono text-[11px] text-app-brand">&lt;aside&gt; Struk Kasir</p>
                  <div className="mt-2 flex items-center justify-between border-b border-app-border pb-1">
                    <span>Kopi x1</span>
                    <span className="font-mono">Rp 45.000</span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-app-muted">
                    Status Box: {borderBox ? 'Pas dalam kolom (border-box)' : 'Melebar keluar +28px (overflow!)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
