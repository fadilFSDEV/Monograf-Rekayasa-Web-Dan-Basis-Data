import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
  basicStateOnly?: boolean;
}

const DEMO_PRODUCTS = [
  { id: 101, name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { id: 102, name: 'Susu Oat Barista 1L', price: 32000, stock: 5 },
  { id: 103, name: 'Roti Sourdough', price: 28000, stock: 4 },
];

const BASIC_DEMO_PRODUCTS = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { sku: 'TEH-01', name: 'Teh Melati 100g', price: 22000, stock: 6 },
  { sku: 'ROT-01', name: 'Roti Sourdough', price: 28000, stock: 4 },
];

type UiStateMode = 'success' | 'loading' | 'empty' | 'error';

export function Phase3ReactStateSimulator({
  onInteract,
  basicStateOnly = false,
}: SimulatorProps) {
  const [uiMode, setUiMode] = useState<UiStateMode>('success');
  const [cart, setCart] = useState<Array<{ productId: number; name: string; price: number; qty: number }>>([
    { productId: 101, name: 'Kopi Arabika 250g', price: 45000, qty: 1 },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [basicCart, setBasicCart] = useState<Array<{ sku: string; name: string; price: number; qty: number }>>([
    { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, qty: 1 },
  ]);
  const [renderCount, setRenderCount] = useState(1);

  if (basicStateOnly) {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredProducts = normalizedQuery
      ? BASIC_DEMO_PRODUCTS.filter(
          (product) =>
            product.name.toLowerCase().includes(normalizedQuery) ||
            product.sku.toLowerCase().includes(normalizedQuery)
        )
      : BASIC_DEMO_PRODUCTS;

    // Derived state — dihitung langsung saat render dari state searchQuery & basicCart
    const totalItems = basicCart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = basicCart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const taxAmount = Math.round(subtotal * 0.11);
    const grandTotal = subtotal + taxAmount;

    const addBasicProduct = (product: (typeof BASIC_DEMO_PRODUCTS)[number]) => {
      const existingItem = basicCart.find((i) => i.sku === product.sku);
      if (existingItem && existingItem.qty >= product.stock) return;
      setBasicCart((prev) => {
        const existing = prev.find((i) => i.sku === product.sku);
        if (existing) {
          if (existing.qty >= product.stock) return prev;
          return prev.map((i) =>
            i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [
          ...prev,
          { sku: product.sku, name: product.name, price: product.price, qty: 1 },
        ];
      });
      setRenderCount((c) => c + 1);
      onInteract();
    };

    const changeBasicQty = (sku: string, delta: number) => {
      const product = BASIC_DEMO_PRODUCTS.find((p) => p.sku === sku);
      const maxStock = product?.stock ?? 0;
      const current = basicCart.find((item) => item.sku === sku);
      if (!current || (delta > 0 && current.qty >= maxStock)) return;
      setBasicCart((prev) => {
        const existing = prev.find((item) => item.sku === sku);
        if (!existing) return prev;
        if (delta > 0 && existing.qty >= maxStock) return prev;
        const nextQty = Math.min(existing.qty + delta, maxStock);
        if (nextQty === existing.qty) return prev;
        if (nextQty <= 0) return prev.filter((item) => item.sku !== sku);
        return prev.map((item) =>
          item.sku === sku ? { ...item, qty: nextQty } : item
        );
      });
      setRenderCount((c) => c + 1);
      onInteract();
    };

    const removeBasicProduct = (sku: string) => {
      setBasicCart((prev) => prev.filter((item) => item.sku !== sku));
      setRenderCount((c) => c + 1);
      onInteract();
    };

    const clearBasicCart = () => {
      setBasicCart([]);
      setRenderCount((c) => c + 1);
      onInteract();
    };

    const updateSearchQuery = (nextQuery: string) => {
      setSearchQuery(nextQuery);
      setRenderCount((c) => c + 1);
      onInteract();
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
              Simulasi React Dasar · Controlled Search &amp; Keranjang Immutabel
            </span>
          </div>
          <span className="font-mono text-xs text-app-accent">Siklus Render: #{renderCount}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-md border border-app-border bg-app-surface p-4 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
              Pratinjau Layar React — UI = f(state)
            </p>

            <div className="mt-3 flex gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateSearchQuery(e.target.value)}
                placeholder="Cari nama produk atau SKU (mis. KPI-01)..."
                aria-label="Cari produk demo"
                className="w-full rounded-md border border-app-border bg-app-elevated px-3 py-1.5 text-xs text-app-ink focus:border-app-brand focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateSearchQuery('')}
                  className="rounded-md border border-app-border bg-app-surface px-2.5 py-1 text-xs text-app-muted hover:text-app-ink"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-3 space-y-3">
              {filteredProducts.length === 0 ? (
                <p className="border-y border-app-border py-4 text-center text-xs text-app-muted">
                  Tidak ada produk yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                <div className="divide-y divide-app-border border-y border-app-border">
                  {filteredProducts.map((product) => {
                    const inCartQty =
                      basicCart.find((item) => item.sku === product.sku)?.qty ?? 0;
                    const remainingStock = product.stock - inCartQty;
                    const isOut = remainingStock <= 0;

                    return (
                      <div key={product.sku} className="flex items-center justify-between py-2 text-xs">
                        <div>
                          <p className="font-medium text-app-ink">{product.name}</p>
                          <p className="font-mono text-[11px] tabular-nums text-app-muted">
                            {product.sku} · Rp {product.price.toLocaleString('id-ID')} · Sisa Stok{' '}
                            {remainingStock}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={isOut}
                          onClick={() => addBasicProduct(product)}
                          className="rounded-md border border-app-brand px-2.5 py-1 font-medium text-app-brand hover:bg-app-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          {isOut ? 'Habis' : '+ Tambah'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="rounded-md bg-app-elevated p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-app-ink">
                  <span>Keranjang ({totalItems} item)</span>
                  {basicCart.length > 0 && (
                    <button
                      type="button"
                      onClick={clearBasicCart}
                      className="font-mono text-[11px] text-app-danger hover:underline"
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
                {basicCart.length === 0 ? (
                  <p className="mt-2 text-xs text-app-muted">Keranjang masih kosong.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {basicCart.map((item) => {
                      const maxStock =
                        BASIC_DEMO_PRODUCTS.find((p) => p.sku === item.sku)?.stock ?? 0;
                      return (
                        <li key={item.sku} className="flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate">
                            {item.name} ({item.sku})
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => changeBasicQty(item.sku, -1)}
                              aria-label={`Kurangi ${item.name}`}
                              className="h-5 w-5 rounded border border-app-border bg-app-surface font-mono text-[11px]"
                            >
                              -
                            </button>
                            <span className="w-5 text-center font-mono tabular-nums">{item.qty}</span>
                            <button
                              type="button"
                              disabled={item.qty >= maxStock}
                              onClick={() => changeBasicQty(item.sku, 1)}
                              aria-label={`Tambah ${item.name}`}
                              className="h-5 w-5 rounded border border-app-border bg-app-surface font-mono text-[11px] disabled:cursor-not-allowed disabled:opacity-45"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => removeBasicProduct(item.sku)}
                              className="ml-1 font-mono text-[11px] text-app-danger hover:underline"
                            >
                              Hapus
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-3 space-y-1 border-t border-app-border pt-2 font-mono text-[11px] tabular-nums">
                  <div className="flex justify-between text-app-muted">
                    <span>Subtotal</span>
                    <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-app-muted">
                    <span>PPN (11%)</span>
                    <span>Rp {taxAmount.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-app-ink">
                    <span>Total Akhir</span>
                    <span>Rp {grandTotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-app-border bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB] lg:col-span-5">
            <p className="border-b border-[#374151] pb-2 text-[11px] uppercase text-[#9CA3AF]">
              Inspektor React State &amp; Derived Values
            </p>
            <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-[#A7F3D0]">
              {JSON.stringify(
                {
                  state: { searchQuery, cart: basicCart },
                  derivedOnRender: {
                    filteredCount: filteredProducts.length,
                    totalItems,
                    subtotal,
                    taxAmount,
                    grandTotal,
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
