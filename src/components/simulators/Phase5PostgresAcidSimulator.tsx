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
    label: 'Laporan Omzet Harian & Ranking (CTE + WHERE Rentang Tanggal)',
    sql: `WITH product_sales AS (
  SELECT ti.product_id,
         SUM(ti.qty) AS total_qty,
         SUM(ti.qty * ti.unit_price) AS total_revenue
  FROM transactions t
  INNER JOIN transaction_items ti ON ti.transaction_id = t.id
  WHERE t.created_at >= '2026-12-23 00:00:00+07'
    AND t.created_at < '2026-12-24 00:00:00+07'
  GROUP BY ti.product_id
)
SELECT p.sku,
       p.name,
       ps.total_qty,
       ps.total_revenue,
       ROW_NUMBER() OVER (ORDER BY ps.total_revenue DESC, p.sku ASC) AS sales_rank
FROM product_sales ps
INNER JOIN products p ON p.id = ps.product_id
ORDER BY sales_rank ASC;`,
    columns: ['sku', 'name', 'total_qty', 'total_revenue', 'sales_rank'],
    rows: [
      ['KPI-01', 'Kopi Arabika 250g', '3', 'Rp 138.000', '1'],
      ['TEH-01', 'Teh Hijau 100g', '5', 'Rp 110.000', '2'],
      ['SUS-01', 'Susu Oat 1L', '3', 'Rp 105.000', '3'],
      ['ROT-01', 'Roti Gandum', '3', 'Rp 54.000', '4'],
    ],
    planWithoutIndex: 'Seq Scan on transactions (cost=0.00..4210.00, 100.000 baris dibaca, 48.2 ms)',
    planWithIndex: 'Index Scan using idx_transactions_created_at (cost=0.42..18.50, 29 baris dibaca, 0.9 ms)',
  },
  {
    id: 'low-stock',
    label: 'Filter Stok Menipis Aktif (Partial B-Tree Index)',
    sql: `SELECT sku, name, stock
FROM products
WHERE deleted_at IS NULL
  AND stock <= 10
ORDER BY stock ASC;`,
    columns: ['sku', 'name', 'stock'],
    rows: [
      ['SUS-01', 'Susu Oat 1L', '8'],
      ['GUL-01', 'Gula Aren 500g', '10'],
    ],
    planWithoutIndex: 'Seq Scan on products (cost=0.00..812.00, 15.000 baris dibaca, 12.4 ms)',
    planWithIndex: 'Index Scan using idx_products_active_stock (cost=0.29..8.31, 2 baris dibaca, 0.3 ms)',
  },
];

export function Phase5PostgresAcidSimulator({ onInteract }: SimulatorProps) {
  const [tab, setTab] = useState<'sql' | 'acid'>('acid');
  const [presetId, setPresetId] = useState(SQL_PRESETS[0].id);
  const [useIndex, setUseIndex] = useState(true);

  // ACID Race Condition & Crash State
  const [acidEnabled, setAcidEnabled] = useState(true);
  const [stock, setStock] = useState(1);
  const [txCount, setTxCount] = useState(0);
  const [timeline, setTimeline] = useState<string[]>([
    `Kondisi awal DB: products(sku='ROT-01' "Roti Gandum", stock=1) | tabel transactions = 0 baris.`,
  ]);

  const activeSql = SQL_PRESETS.find((p) => p.id === presetId) ?? SQL_PRESETS[0];

  const resetAcid = () => {
    setStock(1);
    setTxCount(0);
    setTimeline([
      `Reset DB: products(sku='ROT-01' "Roti Gandum", stock=1) | tabel transactions = 0 baris.`,
    ]);
    onInteract();
  };

  const simulateConcurrentCashiers = () => {
    onInteract();
    if (acidEnabled) {
      setStock(0);
      setTxCount(1);
      setTimeline([
        `[T1 - Kasir A] BEGIN; SELECT id, sku, stock FROM products WHERE sku = 'ROT-01' FOR UPDATE -> LOCK diperoleh (stock=1).`,
        `[T2 - Kasir B] BEGIN; SELECT id, sku, stock FROM products WHERE sku = 'ROT-01' FOR UPDATE -> MENUNGGU lock T1 dilepas...`,
        `[T1 - Kasir A] UPDATE products SET stock = stock - 1 WHERE sku = 'ROT-01' AND stock >= 1; INSERT INTO transactions & transaction_items (unit_price=18000); COMMIT; -> Lock dilepas.`,
        `[T2 - Kasir B] Lock diterima! Membaca stock terbaru = 0 (< 1) -> ROLLBACK dijalankan (dibatalkan bersih).`,
        `[HASIL AMAN] Stok ROT-01 = 0 (tidak minus), baris transactions = 1 (tidak terjadi penjualan ganda).`,
      ]);
    } else {
      setStock(-1);
      setTxCount(2);
      setTimeline([
        `[Kasir A] SELECT stock FROM products WHERE sku = 'ROT-01' -> melihat stock = 1 (tanpa lock).`,
        `[Kasir B] SELECT stock FROM products WHERE sku = 'ROT-01' -> di milidetik sama juga melihat stock = 1!`,
        `[Kasir A] UPDATE products SET stock = stock - 1 (jadi 0); INSERT INTO transactions & transaction_items.`,
        `[Kasir B] UPDATE products SET stock = stock - 1 (jadi -1!); INSERT INTO transactions & transaction_items.`,
        `[KERUSAKAN DATA] Stok ROT-01 terjun ke -1 dan 2 struk terbit untuk 1 roti fisik!`,
      ]);
    }
  };

  const simulateServerCrash = () => {
    onInteract();
    if (acidEnabled) {
      setStock(1);
      setTxCount(0);
      setTimeline([
        `[TX] BEGIN; UPDATE products SET stock = stock - 1 WHERE sku = 'ROT-01' AND stock >= 1 (sementara: 0).`,
        `[CRASH] Koneksi database terputus tepat sebelum INSERT INTO transactions & transaction_items!`,
        `[PG-ACID] PostgreSQL otomatis menjalankan ROLLBACK saat sesi putus sebelum COMMIT.`,
        `[HASIL AMAN] Stok ROT-01 kembali utuh = 1, transactions = 0. Database 100% konsisten.`,
      ]);
    } else {
      setStock(0);
      setTxCount(0);
      setTimeline([
        `[NO-TX] UPDATE products SET stock = stock - 1 WHERE sku = 'ROT-01' -> langsung permanen (stock = 0).`,
        `[CRASH] Sesi terputus sebelum menjalankan INSERT INTO transactions & transaction_items!`,
        `[KERUSAKAN DATA] Stok ROT-01 hilang 1 selamanya, tetapi tidak ada catatan transaksi di tabel transactions!`,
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
                <p className="font-mono text-[11px] text-app-muted">STOK ROT-01</p>
                <p className={`mt-1 font-mono text-2xl font-semibold ${stock < 0 ? 'text-app-danger' : 'text-app-brand'}`}>
                  {stock}
                </p>
              </div>
              <div className="border-l border-app-border">
                <p className="font-mono text-[11px] text-app-muted">TRANSAKSI SAH</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-app-ink">{txCount}</p>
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
                Uji 2: Koneksi Putus Tepat Setelah Potong Stok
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
