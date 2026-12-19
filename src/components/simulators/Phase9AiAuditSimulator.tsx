import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

interface AuditFlaw {
  id: string;
  lineLabel: string;
  buggyCode: string;
  fixedCode: string;
  category: string;
  diagnosis: string;
}

const AUDIT_FLAWS: AuditFlaw[] = [
  {
    id: 'secret',
    lineLabel: 'Baris 01 · Rahasia Hardcoded',
    buggyCode: `const JWT_SECRET = "tokokarsa-super-rahasia-123";`,
    fixedCode: `const JWT_SECRET = process.env.JWT_SECRET; if (!JWT_SECRET) throw new Error("JWT_SECRET wajib diset");`,
    category: 'Secret Management',
    diagnosis: 'Kunci rahasia tertulis langsung di kode sumber dan akan bocor ke repositori Git.',
  },
  {
    id: 'rbac',
    lineLabel: 'Baris 04 · Tanpa Otorisasi Peran',
    buggyCode: `app.post("/api/orders", async (req, res) => {`,
    fixedCode: `app.post("/api/orders", requireAuth, requireRole("KASIR", "OWNER"), async (req, res, next) => {`,
    category: 'AuthN & RBAC',
    diagnosis: 'Siapa pun di internet tanpa login (atau peran GUDANG) bisa memanggil endpoint checkout.',
  },
  {
    id: 'price',
    lineLabel: 'Baris 06 · Percaya Harga dari Client',
    buggyCode: `const total = req.body.totalPrice;`,
    fixedCode: `const total = lockedItems.reduce((sum, line) => sum + line.dbPrice * line.qty, 0);`,
    category: 'Trust Boundary',
    diagnosis: 'Pembeli bisa mengubah totalPrice menjadi Rp 1 lewat DevTools karena server tidak mengambil harga resmi dari DB.',
  },
  {
    id: 'sqli',
    lineLabel: 'Baris 09 · String Interpolation SQL',
    buggyCode: 'await db.query(`UPDATE products SET stock = stock - ${qty} WHERE id = ${id}`);',
    fixedCode: 'await client.query("UPDATE products SET stock = stock - $1 WHERE id = $2", [qty, id]);',
    category: 'SQL Injection',
    diagnosis: 'Menyambung variabel langsung ke string SQL membuka celah SQL Injection kritis.',
  },
  {
    id: 'acid',
    lineLabel: 'Baris 11 · Tanpa Transaksi ACID & FOR UPDATE',
    buggyCode: `await db.query("INSERT INTO sales ..."); // Terpisah tanpa BEGIN/ROLLBACK`,
    fixedCode: `// BEGIN -> SELECT ... FOR UPDATE (urut productId ASC) -> UPDATE & INSERT -> COMMIT / ROLLBACK + finally release()`,
    category: 'ACID & Concurrency',
    diagnosis: 'Tanpa BEGIN/COMMIT/FOR UPDATE, dua kasir bersamaan dapat membuat stok minus dan crash server memicu data korup.',
  },
];

export function Phase9AiAuditSimulator({ onInteract }: SimulatorProps) {
  const [fixedIds, setFixedIds] = useState<string[]>([]);
  const [selectedFlawId, setSelectedFlawId] = useState<string>(AUDIT_FLAWS[0].id);

  const toggleFix = (id: string) => {
    setSelectedFlawId(id);
    setFixedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onInteract();
  };

  const resetAll = () => {
    setFixedIds([]);
    onInteract();
  };

  const activeFlaw = AUDIT_FLAWS.find((f) => f.id === selectedFlawId) ?? AUDIT_FLAWS[0];
  const allFixed = fixedIds.length === AUDIT_FLAWS.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
            Skor Audit Kode AI: {fixedIds.length} / {AUDIT_FLAWS.length} Cacat Ditambal
          </p>
          <p className="text-xs text-app-muted">
            Klik setiap baris mencurigakan pada kode buatan AI di bawah ini untuk membedah risiko dan menerapkan patch produksi.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-md border border-app-border bg-app-surface px-3 py-1 text-xs text-app-muted"
        >
          Reset Audit
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-2 rounded-md bg-[#070B14] p-4 font-mono text-xs lg:col-span-7">
          <p className="border-b border-[#374151] pb-2 text-[11px] uppercase text-[#9CA3AF]">
            checkout-generated-by-ai.ts (Klik Baris untuk Audit & Patch)
          </p>
          <div className="space-y-2 pt-1">
            {AUDIT_FLAWS.map((flaw) => {
              const isFixed = fixedIds.includes(flaw.id);
              const isSelected = selectedFlawId === flaw.id;
              return (
                <button
                  key={flaw.id}
                  type="button"
                  onClick={() => toggleFix(flaw.id)}
                  className={`block w-full rounded border px-3 py-2 text-left transition-colors ${
                    isFixed
                      ? 'border-app-success-border bg-[#064E3B]/40 text-[#A7F3D0]'
                      : isSelected
                        ? 'border-[#F59E0B] bg-[#78350F]/40 text-[#FDE68A]'
                        : 'border-[#374151] bg-[#0F172A] text-[#FCA5A5] hover:border-[#F59E0B]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider">
                    <span>{flaw.lineLabel}</span>
                    <span>{isFixed ? '[PATCHED]' : '[KLIK UNTUK AUDIT]'}</span>
                  </div>
                  <code className="mt-1 block break-all text-[11px]">
                    {isFixed ? flaw.fixedCode : flaw.buggyCode}
                  </code>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-md border border-app-border bg-app-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
              Laporan Audit · {activeFlaw.category}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-app-body">{activeFlaw.diagnosis}</p>
            <div className="mt-3 border-t border-app-border pt-3">
              <p className="font-mono text-[11px] text-app-success">STANDAR PRODUKSI:</p>
              <code className="mt-1 block rounded bg-app-elevated p-2 font-mono text-[11px] text-app-ink">
                {activeFlaw.fixedCode}
              </code>
            </div>
          </div>

          {allFixed && (
            <div className="rounded-md border border-app-success-border bg-app-success-soft p-3 text-xs text-app-success">
              <strong>[SIAP PRODUKSI · 5/5 LULUS AUDIT]</strong> Seluruh cacat tersembunyi pada kode AI telah terdeteksi dan ditambal sesuai 7-Point Production Checklist.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
