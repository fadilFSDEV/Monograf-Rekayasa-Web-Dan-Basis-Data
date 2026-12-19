import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

interface SqlPreset {
  id: string;
  label: string;
  sql: string;
  columns: string[];
  rows: string[][];
  planWithoutIndex: string;
  planWithIndex: string;
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'join-report',
    label: 'Laporan Omzet (INNER JOIN + GROUP BY)',
    sql: `SELECT p.sku, p.name, SUM(si.qty) AS terjual, SUM(si.qty * si.unit_price_at_sale) AS omzet
FROM sale_items si
INNER JOIN products p ON p.id = si.product_id
GROUP BY p.id, p.sku, p.name
ORDER BY omzet DESC;`,
    columns: ['sku', 'name', 'terjual', 'omzet'],
    rows: [
      ['KP-01', 'Kopi Arabika 250g', '14', 'Rp 630.000'],
      ['SO-02', 'Susu Oat Barista 1L', '9', 'Rp 288.000'],
      ['RS-03', 'Roti Sourdough', '6', 'Rp 168.000'],
    ],
    planWithoutIndex: 'Seq Scan on sale_items (cost=0.00..4210.00, 100.000 baris dibaca, 48.2 ms)',
    planWithIndex: 'Index Scan using idx_sale_items_product_id (cost=0.42..18.50, 29 baris dibaca, 0.9 ms)',
  },
  {
    id: 'low-stock',
    label: 'Filter Stok Menipis (WHERE stock <= 5)',
    sql: `SELECT id, sku, name, stock
FROM products
WHERE stock <= 5
ORDER BY stock ASC;`,
    columns: ['id', 'sku', 'name', 'stock'],
    rows: [
      ['103', 'RS-03', 'Roti Sourdough', '1'],
      ['102', 'SO-02', 'Susu Oat Barista 1L', '4'],
    ],
    planWithoutIndex: 'Seq Scan on products (cost=0.00..812.00, 15.000 baris dibaca, 12.4 ms)',
    planWithIndex: 'Index Scan using idx_products_stock (cost=0.29..8.31, 2 baris dibaca, 0.3 ms)',
  },
];

export function Phase5PostgresAcidSimulator({ onInteract }: SimulatorProps) {
  const [tab, setTab] = useState<'sql' | 'acid'>('acid');
  const [presetId, setPresetId] = useState(SQL_PRESETS[0].id);
  const [useIndex, setUseIndex] = useState(true);

  // ACID Race Condition & Crash State
  const [acidEnabled, setAcidEnabled] = useState(true);
  const [stock, setStock] = useState(1);
  const [salesCount, setSalesCount] = useState(0);
  const [timeline, setTimeline] = useState<string[]>([
    'Kondisi awal DB: products(id=103 "Roti Sourdough", stock=1) | tabel sales = 0 baris.',
  ]);

  const activeSql = SQL_PRESETS.find((p) => p.id === presetId) ?? SQL_PRESETS[0];

  const resetAcid = () => {
    setStock(1);
    setSalesCount(0);
    setTimeline(['Reset DB: products(id=103 "Roti Sourdough", stock=1) | tabel sales = 0 baris.']);
    onInteract();
  };

  const simulateConcurrentCashiers = () => {
    onInteract();
    if (acidEnabled) {
      setStock(0);
      setSalesCount(1);
      setTimeline([
        '[T1 - Kasir A] BEGIN; SELECT stock FROM products WHERE id=103 FOR UPDATE -> LOCK diperoleh (stock=1).',
        '[T2 - Kasir B] BEGIN; SELECT stock ... FOR UPDATE -> MENUNGGU lock T1 dilepas...',
        '[T1 - Kasir A] UPDATE stock = 0; INSERT INTO sales; COMMIT; -> 201 Created (Lock dilepas).',
        '[T2 - Kasir B] Lock diterima! Membaca stock terbaru = 0 (< 1) -> ROLLBACK -> 409 Conflict.',
        '[HASIL AMAN] Stok = 0 (tidak minus), Nota = 1 (tidak overselling).',
      ]);
    } else {
      setStock(-1);
      setSalesCount(2);
      setTimeline([
        '[Kasir A] SELECT stock -> melihat stock = 1 (tanpa lock).',
        '[Kasir B] SELECT stock -> di milidetik sama juga melihat stock = 1!',
        '[Kasir A] UPDATE stock = stock - 1 (jadi 0) & INSERT INTO sales -> 201 Created.',
        '[Kasir B] UPDATE stock = stock - 1 (jadi -1!) & INSERT INTO sales -> 201 Created.',
        '[KERUSAKAN DATA] Stok terjun ke -1 dan 2 nota terbit untuk 1 roti fisik!',
      ]);
    }
  };

  const simulateServerCrash = () => {
    onInteract();
    if (acidEnabled) {
      setStock(1);
      setSalesCount(0);
      setTimeline([
        '[TX] BEGIN; UPDATE products SET stock = stock - 1 (sementara: 0).',
        '[CRASH] Koneksi server terputus tepat sebelum INSERT INTO sales!',
        '[PG-ACID] PostgreSQL otomatis menjalankan ROLLBACK.',
        '[HASIL AMAN] Stok kembali utuh = 1, Nota = 0. Database 100% konsisten.',
      ]);
    } else {
      setStock(0);
      setSalesCount(0);
      setTimeline([
        '[NO-TX] UPDATE products SET stock = stock - 1 -> langsung permanen (stock = 0).',
        '[CRASH] Server crash sebelum menjalankan query INSERT INTO sales!',
        '[KERUSAKAN DATA] Stok hilang 1 selamanya, tetapi tidak ada nota penjualan di tabel sales!',
      ]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab('acid');
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              tab === 'acid'
                ? 'bg-app-primary text-white'
                : 'border border-app-border bg-app-surface text-app-muted'
            }`}
          >
            1. Simulator Transaksi ACID & Row Locking
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('sql');
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              tab === 'sql'
                ? 'bg-app-primary text-white'
                : 'border border-app-border bg-app-surface text-app-muted'
            }`}
          >
            2. Sandbox Query SQL & B-Tree Index (EXPLAIN)
          </button>
        </div>
        <span className="font-mono text-xs text-app-muted">Engine: PostgreSQL 16 (Simulasi)</span>
      </div>

      {tab === 'acid' ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="rounded-md border border-app-border bg-app-surface p-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
                Mode Proteksi Database
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAcidEnabled(true);
                    resetAcid();
                  }}
                  className={`rounded-md px-2.5 py-2 text-xs font-medium ${
                    acidEnabled
                      ? 'bg-app-primary text-white'
                      : 'border border-app-border bg-app-surface text-app-muted'
                  }`}
                >
                  ACID + FOR UPDATE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAcidEnabled(false);
                    resetAcid();
                  }}
                  className={`rounded-md px-2.5 py-2 text-xs font-medium ${
                    !acidEnabled
                      ? 'bg-[#991B1B] text-white'
                      : 'border border-app-border bg-app-surface text-app-muted'
                  }`}
                >
                  Tanpa Transaksi (Rentan)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-md border border-app-border bg-app-surface p-3 text-center">
              <div>
                <p className="font-mono text-[11px] text-app-muted">STOK ROTI</p>
                <p className={`mt-1 font-mono text-2xl font-semibold ${stock < 0 ? 'text-app-danger' : 'text-app-brand'}`}>
                  {stock}
                </p>
              </div>
              <div className="border-l border-app-border">
                <p className="font-mono text-[11px] text-app-muted">NOTA TERBIT</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-app-ink">{salesCount}</p>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={simulateConcurrentCashiers}
                className="w-full rounded-md bg-app-primary px-3 py-2 text-left text-xs font-medium text-white hover:bg-app-primary-hover"
              >
                Uji 1: 2 Kasir Checkout Roti Terakhir Bersamaan
              </button>
              <button
                type="button"
                onClick={simulateServerCrash}
                className="w-full rounded-md border border-app-brand bg-app-surface px-3 py-2 text-left text-xs font-medium text-app-brand hover:bg-app-hover"
              >
                Uji 2: Server Crash Tepat Setelah Potong Stok
              </button>
              <button
                type="button"
                onClick={resetAcid}
                className="w-full rounded-md border border-app-border bg-app-surface px-3 py-1.5 text-xs text-app-muted"
              >
                Reset Kondisi Awal (Stok = 1)
              </button>
            </div>
          </div>

          <div className="rounded-md border border-app-border bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB] lg:col-span-7">
            <p className="border-b border-[#374151] pb-2 text-[11px] uppercase text-[#9CA3AF]">
              Log Eksekusi Mesin PostgreSQL
            </p>
            <div className="mt-3 space-y-2 leading-relaxed">
              {timeline.map((line, i) => (
                <p
                  key={`${i}-${line.slice(0, 12)}`}
                  className={
                    line.includes('[KERUSAKAN')
                      ? 'text-[#FCA5A5]'
                      : line.includes('[HASIL AMAN]')
                        ? 'text-[#6EE7B7]'
                        : 'text-[#E5E7EB]'
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {SQL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPresetId(p.id);
                    onInteract();
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    presetId === p.id
                      ? 'bg-app-primary text-white'
                      : 'border border-app-border bg-app-surface text-app-muted'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-app-ink">
              <input
                type="checkbox"
                checked={useIndex}
                onChange={(e) => {
                  setUseIndex(e.target.checked);
                  onInteract();
                }}
              />
              Aktifkan B-Tree INDEX
            </label>
          </div>

          <pre className="overflow-x-auto rounded-md bg-[#070B14] p-4 font-mono text-xs text-[#A7F3D0]">
            {activeSql.sql}
          </pre>

          <div className="rounded-md border border-app-border bg-app-surface p-3 font-mono text-xs">
            <span className="text-app-accent">EXPLAIN ANALYZE → </span>
            <span className={useIndex ? 'text-app-success' : 'text-app-danger'}>
              {useIndex ? activeSql.planWithIndex : activeSql.planWithoutIndex}
            </span>
          </div>

          <div className="overflow-x-auto rounded-md border border-app-border bg-app-surface">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b-2 border-app-rule bg-app-elevated text-app-ink">
                <tr>
                  {activeSql.columns.map((col) => (
                    <th key={col} className="px-3 py-2 font-semibold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {activeSql.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-2 text-app-body">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
