import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

const DEMO_PRODUCTS = [
  { id: 101, name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { id: 102, name: 'Susu Oat Barista 1L', price: 32000, stock: 5 },
  { id: 103, name: 'Roti Sourdough', price: 28000, stock: 4 },
];

type UiStateMode = 'success' | 'loading' | 'empty' | 'error';

export function Phase3ReactStateSimulator({ onInteract }: SimulatorProps) {
  const [uiMode, setUiMode] = useState<UiStateMode>('success');
  const [cart, setCart] = useState<Array<{ productId: number; name: string; price: number; qty: number }>>([
    { productId: 101, name: 'Kopi Arabika 250g', price: 45000, qty: 1 },
  ]);
  const [renderCount, setRenderCount] = useState(1);

  // Derived state — dihitung langsung saat render tanpa useEffect
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const grandTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const addProduct = (product: (typeof DEMO_PRODUCTS)[number]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: Math.min(i.qty + 1, product.stock) } : i
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, qty: 1 }];
    });
    setRenderCount((c) => c + 1);
    onInteract();
  };

  const removeProduct = (productId: number) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    setRenderCount((c) => c + 1);
    onInteract();
  };

  const switchMode = (next: UiStateMode) => {
    setUiMode(next);
    setRenderCount((c) => c + 1);
    onInteract();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            4 Kondisi UI Wajib:
          </span>
          {(
            [
              ['success', 'Success (Normal)'],
              ['loading', 'Loading'],
              ['empty', 'Empty'],
              ['error', 'Error'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => switchMode(mode)}
              className={`rounded-md px-2.5 py-1 text-xs ${
                uiMode === mode
                  ? 'bg-app-primary text-white'
                  : 'border border-app-border bg-app-surface text-app-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-app-accent">Siklus Render: #{renderCount}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-md border border-app-border bg-app-surface p-4 lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            Pratinjau Layar React — UI = f(state)
          </p>

          {uiMode === 'loading' && (
            <div className="mt-4 space-y-2 border border-dashed border-app-border-strong p-4 text-xs text-app-muted">
              <p className="font-semibold text-app-brand">Status: LOADING</p>
              <p>Memuat katalog produk dari GET /api/products...</p>
            </div>
          )}

          {uiMode === 'error' && (
            <div className="mt-4 border border-app-danger-border bg-app-danger-soft p-4 text-xs text-app-danger">
              <p className="font-semibold">Status: ERROR (HTTP 503)</p>
              <p className="mt-1">Server database tidak dapat dijangkau. Data lama tetap aman.</p>
              <button
                type="button"
                onClick={() => switchMode('success')}
                className="mt-3 rounded-md bg-app-primary px-3 py-1 text-white"
              >
                Coba Muat Ulang
              </button>
            </div>
          )}

          {uiMode === 'empty' && (
            <div className="mt-4 border border-app-border bg-app-elevated p-4 text-xs text-app-muted">
              <p className="font-semibold text-app-ink">Status: EMPTY</p>
              <p className="mt-1">Tidak ada produk yang cocok dengan kata kunci pencarian Anda.</p>
            </div>
          )}

          {uiMode === 'success' && (
            <div className="mt-3 space-y-3">
              <div className="divide-y divide-app-border border-y border-app-border">
                {DEMO_PRODUCTS.map((product) => (
                  <div key={product.id} className="flex items-center justify-between py-2 text-xs">
                    <div>
                      <p className="font-medium text-app-ink">{product.name}</p>
                      <p className="font-mono text-[11px] text-app-muted">
                        Rp {product.price.toLocaleString('id-ID')} · Stok {product.stock}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addProduct(product)}
                      className="rounded-md border border-app-brand px-2.5 py-1 font-medium text-app-brand hover:bg-app-primary hover:text-white"
                    >
                      + Tambah
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-md bg-app-elevated p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-app-ink">
                  <span>Keranjang ({totalItems} item)</span>
                  <span className="font-mono">Rp {grandTotal.toLocaleString('id-ID')}</span>
                </div>
                {cart.length === 0 ? (
                  <p className="mt-2 text-xs text-app-muted">Keranjang kosong.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-xs">
                    {cart.map((item) => (
                      <li key={item.productId} className="flex items-center justify-between">
                        <span>
                          {item.name} × {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeProduct(item.productId)}
                          className="font-mono text-[11px] text-app-danger hover:underline"
                        >
                          Hapus
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-md border border-app-border bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB] lg:col-span-5">
          <p className="border-b border-[#374151] pb-2 text-[11px] uppercase text-[#9CA3AF]">
            Inspektor React State & Derived Values
          </p>
          <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-[#A7F3D0]">
            {JSON.stringify(
              {
                state: { uiMode, cart },
                derivedOnRender: {
                  totalItems,
                  grandTotal,
                  usesExtraUseEffect: false,
                },
              },
              null,
              2
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
