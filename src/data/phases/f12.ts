import type { RawPhaseModule } from '../../types';

export const PHASE_F12: RawPhaseModule = {
  id: 12,
  blockId: 'C',
  status: 'ready',
  layer: 'Blok C · Frontend Modern',
  title: 'React Lanjutan',
  shortTitle: 'React Lanjutan',
  subtitle:
    'Menguasai pola React tingkat lanjut untuk aplikasi kasir multi-halaman: useEffect & cleanup, Custom Hooks, useReducer keranjang, Context & pengenalan Zustand, React Router + halaman 404, 4 kondisi UI & anti double-submit, form react-hook-form, Error Boundary/lazy/Suspense/performa dasar, serta perbandingan jujur React SPA vs Next.js.',
  estimatedMinutes: 1320,
  posMilestone: 'Aplikasi kasir multi-halaman TokoKarsa dengan API tiruan (json-server)',
  objectives: [
    'Menyinkronkan komponen React dengan sistem luar secara aman memakai useEffect, Dependency Array yang tepat, dan Cleanup Function (termasuk AbortController).',
    'Mengekstrak logika state/efek yang berulang ke Custom Hooks yang mematuhi Rules of Hooks.',
    'Mengelola transisi state keranjang kompleks secara terprediksi memakai fungsi murni useReducer.',
    'Menghindari Prop Drilling dengan Context API serta memahami kapan memilih store ringan Zustand.',
    'Merakit navigasi multi-halaman, rute detail dinamis (/produk/:id), dan halaman 404 memakai React Router.',
    'Menangani 4 kondisi UI produksi, mencegah double-submit, memvalidasi form serius dengan react-hook-form, menjaga ketahanan dengan Error Boundary/Suspense, serta memilih React SPA vs Next.js secara objektif.',
  ],
  submodules: [
    // =========================================================================
    // 12.1 — useEffect & Cleanup
    // =========================================================================
    {
      id: 'f12-m1',
      code: '12.1',
      title: 'useEffect & Cleanup (Sinkronisasi Dunia Luar & AbortController)',
      summary:
        'Setelah ini kamu bisa membedakan kapan useEffect benar-benar diperlukan, mengatur Dependency Array dengan benar, serta menulis Cleanup Function dan AbortController untuk mencegah Race Condition dan kebocoran listener.',
      estimatedMinutes: 145,
      paragraphs: [
        'Di F11 kamu sudah membangun layar kasir React dengan data dummy lokal memakai useState, Props, dan Derived State. Sekarang kita mulai menghubungkan komponen React dengan sistem di luar React: mengambil daftar produk dari API tiruan (fetch), memasang pendengar tombol keyboard global (misalnya F2 untuk fokus kotak pencarian barcode), atau menjalankan timer jeda ketikan.',
        'Pintu khusus React untuk sinkronisasi dengan dunia luar setelah layar selesai digambar disebut useEffect. Penting diingat: useEffect BUKAN untuk menghitung subtotal (cukup Derived State seperti di F11) dan BUKAN untuk merespons klik tombol Bayar (cukup Event Handler onClick/onSubmit). Argumen kedua useEffect adalah Dependency Array ([dep1, dep2]) yang menentukan kapan efek dijalankan ulang: [] berarti hanya saat komponen pertama kali muncul (mount), [query] berarti saat mount dan setiap kali query berubah, sedangkan menghilangkan array sama sekali membuat efek berjalan di SETIAP render dan rawan memicu panggilan API tanpa henti.',
        'Aturan wajib kedua adalah Cleanup Function: return () => { ... }. Setiap kali query berubah sebelum efek sebelumnya selesai atau saat komponen ditutup (unmount), React menjalankan cleanup terlebih dahulu. Pada event listener window kita memanggil removeEventListener; pada timer kita memanggil clearTimeout; dan pada fetch pencarian produk kita memanggil controller.abort() agar respons lambat untuk ketikan lama ("ko") tidak datang belakangan dan menimpa hasil ketikan baru ("kopi"). Bug respons lama menimpa yang baru inilah yang disebut Race Condition.',
        'Di proyek kasir juga sering muncul kebutuhan menyentuh elemen HTML asli satu kali, misalnya memindahkan kursor langsung ke input pencarian saat kasir menekan F2. Untuk itu kita memakai useRef<HTMLInputElement>(null) lalu memanggil inputRef.current?.focus(). Berbeda dari useState, mengubah nilai ref tidak memicu render ulang layar.',
      ],
      analogy:
        'Bayangkan kasir memesan pengecekan harga ke gudang lewat walkie-talkie. Saat pelanggan ganti bertanya barang lain sebelum jawaban pertama datang, kasir bilang "batalkan cek yang tadi!" (cleanup + AbortController) agar jawaban barang lama tidak tertukar dengan barang baru.',
      bullets: [
        'Derived State untuk perhitungan murni; Event Handler untuk aksi klik; useEffect khusus sinkronisasi sistem luar.',
        'Isi Dependency Array secara jujur agar terhindar dari Stale Closure (membaca nilai lama) maupun infinite loop.',
        'Selalu kembalikan Cleanup Function untuk mencabut listener, menghentikan timer, dan membatalkan fetch lama.',
        'Abaikan error bernama AbortError karena pembatalan request lama adalah perilaku normal, bukan kegagalan server.',
      ],
      table: {
        caption: 'Kapan Memakai useEffect vs Alternatif yang Lebih Tepat',
        headers: ['Skenario di TokoKarsa POS', 'Pilihan Tepat', 'Alasan'],
        rows: [
          ['Menghitung subtotal & PPN dari keranjang', 'Derived State (const biasa)', 'Hanya komputasi memori, tidak menyentuh sistem luar'],
          ['Mengirim pesanan saat kasir klik Bayar', 'Event Handler (onSubmit/onClick)', 'Dipicu aksi eksplisit pengguna, bukan sinkronisasi'],
          ['Memuat produk dari API tiruan saat query berubah', 'useEffect + AbortController', 'Sinkronisasi state React dengan jaringan'],
          ['Shortcut keyboard F2 fokus input barcode', 'useEffect + useRef + cleanup', 'Menempel dan mencabut listener pada window global'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Pencarian Produk dengan useEffect, Debounce & AbortController',
        language: 'tsx',
        caption: 'Callback utama useEffect tidak boleh async; letakkan fungsi async di dalamnya dan kembalikan cleanup.',
        lines: [
          {
            code: "import { useEffect, useRef, useState } from 'react';",
            syntaxFocus: 'Impor hook sinkronisasi & ref',
            explanation: 'Mengambil useEffect untuk efek samping, useRef untuk fokus input barcode, dan useState untuk menyimpan hasil.',
            whyUsed: 'Semua alat sinkronisasi dasar sudah tersedia langsung dari React.',
          },
          {
            code: 'interface Product { readonly id: number; readonly sku: string; readonly name: string; readonly price: number; }',
            syntaxFocus: 'Kontrak tipe produk ketat',
            explanation: 'Mendefinisikan bentuk data produk dari API tiruan tanpa tipe any.',
            whyUsed: 'Memastikan seluruh akses properti seperti p.sku dan p.name terjamin aman.',
          },
          {
            code: 'export function ProductQuickFinder() {',
            syntaxFocus: 'Komponen fungsional pencarian',
            explanation: 'Komponen yang menyinkronkan kata kunci dengan API tiruan serta shortcut keyboard F2.',
            whyUsed: 'Menjadi contoh lengkap dua pola useEffect paling umum di aplikasi kasir.',
          },
          {
            code: "  const [query, setQuery] = useState('');",
            syntaxFocus: 'State kata kunci pencarian',
            explanation: 'Nilai ini menjadi pemicu (dependency) bagi efek pemanggilan API.',
            whyUsed: 'Setiap perubahan teks langsung terjadwal untuk disinkronkan.',
          },
          {
            code: '  const [items, setItems] = useState<Product[]>([]);',
            syntaxFocus: 'State daftar produk hasil fetch',
            explanation: 'Menampung array produk yang dikembalikan oleh API tiruan json-server.',
            whyUsed: 'Menjadi sumber tampilan daftar hasil pencarian.',
          },
          {
            code: '  const inputRef = useRef<HTMLInputElement | null>(null);',
            syntaxFocus: 'useRef elemen input',
            explanation: 'Menyimpan rujukan langsung ke elemen HTML <input> tanpa memicu render ulang.',
            whyUsed: 'Memungkinkan shortcut F2 langsung memindahkan kursor ke kotak cari.',
          },
          {
            code: '  useEffect(() => {',
            syntaxFocus: 'Efek listener keyboard global',
            explanation: 'Mendaftarkan pendengar keydown ke objek window saat komponen muncul.',
            whyUsed: 'Menyinkronkan komponen dengan event keyboard di luar pohon JSX.',
          },
          {
            code: "    const handleKey = (e: KeyboardEvent) => { if (e.key === 'F2') { e.preventDefault(); inputRef.current?.focus(); } };",
            syntaxFocus: 'Handler shortcut F2',
            explanation: 'Saat kasir menekan F2, kursor otomatis masuk ke kotak pencarian produk.',
            whyUsed: 'Mempercepat pekerjaan kasir tanpa harus sering memegang mouse.',
          },
          {
            code: "    window.addEventListener('keydown', handleKey);",
            syntaxFocus: 'Pemasangan listener',
            explanation: 'Mulai mendengarkan tombol keyboard di seluruh tab browser.',
            whyUsed: 'Shortcut tetap aktif walaupun fokus tidak sedang di dalam input.',
          },
          {
            code: "    return () => window.removeEventListener('keydown', handleKey);",
            syntaxFocus: 'Cleanup listener (wajib)',
            explanation: 'Mencabut pendengar yang sama saat komponen ditutup.',
            whyUsed: 'Mencegah kebocoran memori dan eksekusi ganda.',
          },
          {
            code: '  }, []);',
            syntaxFocus: 'Dependency array kosong []',
            explanation: 'Efek shortcut hanya dipasang sekali saat komponen mount.',
            whyUsed: 'Tidak perlu mencabut-pasang listener setiap kali query berubah.',
          },
          {
            code: '  useEffect(() => {',
            syntaxFocus: 'Efek sinkronisasi API pencarian',
            explanation: 'Berjalan setiap kali nilai query berubah.',
            whyUsed: 'Menjaga hasil di layar selalu cocok dengan kata kunci terbaru.',
          },
          {
            code: '    const controller = new AbortController();',
            syntaxFocus: 'Pengendali pembatalan request',
            explanation: 'Membuat sinyal pembatalan khusus untuk siklus efek ini.',
            whyUsed: 'Request lama bisa dibatalkan seketika saat kasir mengetik huruf baru.',
          },
          {
            code: '    const timerId = window.setTimeout(async () => {',
            syntaxFocus: 'Debounce 250ms & fungsi async di dalam',
            explanation: 'Menunda fetch 250ms agar ketikan cepat tidak membanjiri API dengan banyak request.',
            whyUsed: 'Callback utama useEffect tetap sinkron sehingga cleanup bisa dikembalikan.',
          },
          {
            code: '      try {',
            syntaxFocus: 'Blok try/catch request',
            explanation: 'Menangani error jaringan maupun pembatalan AbortError dengan aman.',
            whyUsed: 'Mencegah Unhandled Promise Rejection.',
          },
          {
            code: '        const res = await fetch(`http://localhost:4000/products?q=${encodeURIComponent(query)}`, { signal: controller.signal });',
            syntaxFocus: 'fetch dengan signal pembatalan',
            explanation: 'Mengirim query aman ke API tiruan json-server sekaligus memasang controller.signal.',
            whyUsed: 'Saat controller.abort() dipanggil, request ini langsung dihentikan browser.',
          },
          {
            code: '        if (!res.ok) throw new Error(`HTTP ${res.status}`);',
            syntaxFocus: 'Guard status HTTP',
            explanation: 'Melempar error manual bila server membalas status 404/500.',
            whyUsed: 'fetch tidak otomatis menolak Promise pada respons gagal HTTP.',
          },
          {
            code: '        const data = (await res.json()) as Product[];',
            syntaxFocus: 'Parsing JSON bertipe',
            explanation: 'Mengubah isi respons JSON menjadi array Product.',
            whyUsed: 'Tetap aman dan konsisten dengan kontrak TypeScript.',
          },
          {
            code: '        setItems(data);',
            syntaxFocus: 'Simpan hasil pencarian',
            explanation: 'Memperbarui tampilan katalog sesuai respons terbaru.',
            whyUsed: 'Request lama yang dibatalkan tidak pernah sampai ke baris ini.',
          },
          {
            code: '      } catch (err: unknown) {',
            syntaxFocus: 'Catch bertipe unknown',
            explanation: 'Menangkap error secara ketat tanpa memakai tipe any.',
            whyUsed: 'Sesuai kebiasaan TypeScript modern dari F10.',
          },
          {
            code: "        if (err instanceof Error && err.name === 'AbortError') return;",
            syntaxFocus: 'Abaikan AbortError',
            explanation: 'Menghentikan handler error bila penyebabnya hanyalah pembatalan request lama.',
            whyUsed: 'Agar layar tidak berkedip merah saat kasir mengetik cepat.',
          },
          {
            code: '      }',
            syntaxFocus: 'Penutup catch',
            explanation: 'Mengakhiri blok penanganan error pencarian.',
            whyUsed: 'Menjaga alur tetap terkendali.',
          },
          {
            code: '    }, 250);',
            syntaxFocus: 'Akhir setTimeout',
            explanation: 'Jeda tunggu 250 milidetik sebelum request benar-benar dilepas.',
            whyUsed: 'Cukup cepat untuk manusia namun jauh lebih hemat request.',
          },
          {
            code: '    return () => { window.clearTimeout(timerId); controller.abort(); };',
            syntaxFocus: 'Cleanup timer & fetch',
            explanation: 'Membatalkan timer yang belum berjalan dan fetch yang sudah telanjur berangkat.',
            whyUsed: 'Menutup tuntas risiko Race Condition dan memory leak.',
          },
          {
            code: '  }, [query]);',
            syntaxFocus: 'Dependency array [query]',
            explanation: 'Menjalankan ulang efek hanya saat query berubah.',
            whyUsed: 'Mencegah infinite loop dan stale closure.',
          },
          {
            code: '  return (<section><input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} /><span>{items.length}</span></section>);',
            syntaxFocus: 'JSX terhubung ref & state',
            explanation: 'Menautkan inputRef ke kotak cari dan menampilkan jumlah hasil.',
            whyUsed: 'Komponen siap dipakai langsung di layar kasir.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup komponen',
            explanation: 'Mengakhiri definisi ProductQuickFinder.',
            whyUsed: 'Struktur rapi dan bebas kebocoran efek.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m1-ex1',
          title: 'Penentu Dependency Array (shouldRunEffect)',
          instruction:
            'Lengkapi fungsi shouldRunEffect(prevDeps, nextDeps) agar mengembalikan true jika prevDeps bernilai null (render pertama), panjang array berbeda, atau ada minimal satu elemen yang tidak sama menurut Object.is().',
          difficulty: 1,
          language: 'typescript',
          starterCode: `function shouldRunEffect(
  prevDeps: readonly (string | number | boolean)[] | null,
  nextDeps: readonly (string | number | boolean)[]
): boolean {
  // Perbaiki logika perbandingan dependency array di bawah ini
  return false;
}

console.log(shouldRunEffect(null, ['kopi']));
console.log(shouldRunEffect(['kopi'], ['kopi']));
console.log(shouldRunEffect(['kopi'], ['teh']));
console.log(shouldRunEffect(['kopi', 1], ['kopi', 2]));
`,
          expectedOutput: ['true', 'false', 'true', 'true'],
          hints: [
            'Jika prevDeps === null atau prevDeps.length !== nextDeps.length, langsung kembalikan true.',
            'Gunakan perulangan for atau method .some() untuk mengecek !Object.is(item, nextDeps[index]).',
          ],
          solution: `function shouldRunEffect(
  prevDeps: readonly (string | number | boolean)[] | null,
  nextDeps: readonly (string | number | boolean)[]
): boolean {
  if (prevDeps === null || prevDeps.length !== nextDeps.length) {
    return true;
  }
  return prevDeps.some((item, index) => !Object.is(item, nextDeps[index]));
}

console.log(shouldRunEffect(null, ['kopi']));
console.log(shouldRunEffect(['kopi'], ['kopi']));
console.log(shouldRunEffect(['kopi'], ['teh']));
console.log(shouldRunEffect(['kopi', 1], ['kopi', 2]));
`,
        },
        {
          id: 'f12-m1-ex2',
          title: 'Simulasi Urutan Effect & Cleanup Function',
          instruction:
            'Lengkapi createEffectRunner() agar ketika run(dep) menerima dependency baru, fungsi cleanup lama dijalankan terlebih dahulu sebelum efek baru dipasang. Saat unmount() dipanggil, cleanup aktif juga harus dijalankan.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `function createEffectRunner() {
  let prevDep: string | null = null;
  let activeCleanup: (() => void) | null = null;

  function run(dep: string): void {
    if (prevDep === dep) return;
    // TODO: jalankan activeCleanup jika ada sebelum efek baru dipasang
    console.log('PASANG:' + dep);
    prevDep = dep;
    activeCleanup = () => {
      console.log('CLEANUP:' + dep);
    };
  }

  function unmount(): void {
    // TODO: jalankan activeCleanup jika ada lalu kosongkan
  }

  return { run, unmount };
}

const runner = createEffectRunner();
runner.run('KPI-01');
runner.run('KPI-01');
runner.run('TEH-01');
runner.unmount();
`,
          expectedOutput: ['PASANG:KPI-01', 'CLEANUP:KPI-01', 'PASANG:TEH-01', 'CLEANUP:TEH-01'],
          hints: [
            'Di dalam run(), panggil if (activeCleanup) activeCleanup(); tepat sebelum console.log("PASANG:" + dep).',
            'Di dalam unmount(), jalankan activeCleanup bila ada lalu reset activeCleanup = null dan prevDep = null.',
          ],
          solution: `function createEffectRunner() {
  let prevDep: string | null = null;
  let activeCleanup: (() => void) | null = null;

  function run(dep: string): void {
    if (prevDep === dep) return;
    if (activeCleanup) {
      activeCleanup();
    }
    console.log('PASANG:' + dep);
    prevDep = dep;
    activeCleanup = () => {
      console.log('CLEANUP:' + dep);
    };
  }

  function unmount(): void {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
      prevDep = null;
    }
  }

  return { run, unmount };
}

const runner = createEffectRunner();
runner.run('KPI-01');
runner.run('KPI-01');
runner.run('TEH-01');
runner.unmount();
`,
        },
        {
          id: 'f12-m1-ex3',
          title: 'Anti Race Condition dengan AbortController Asli',
          instruction:
            'Dua pencarian dijalankan beruntun: "ko" (lambat 40ms) lalu "kopi" (cepat 10ms). Lengkapi logika agar request sebelumnya dibatalkan memakai controller.abort() sehingga hasil akhir tetap "Hasil:kopi" dan tidak tertimpa "ko".',
          difficulty: 3,
          language: 'typescript',
          starterCode: `function fakeSearch(keyword: string, delayMs: number, signal: AbortSignal): Promise<string> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => {
      resolve('Hasil:' + keyword);
    }, delayMs);
    signal.addEventListener('abort', () => {
      clearTimeout(id);
      reject(new Error('AbortError'));
    });
  });
}

let activeController: AbortController | null = null;
let latestResult = 'BELUM';

async function search(keyword: string, delayMs: number): Promise<void> {
  // TODO: batalkan activeController lama jika ada
  const controller = new AbortController();
  activeController = controller;
  try {
    const text = await fakeSearch(keyword, delayMs, controller.signal);
    latestResult = text;
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'AbortError') {
      console.log('BATAL:' + keyword);
      return;
    }
    throw err;
  }
}

const p1 = search('ko', 40);
const p2 = search('kopi', 10);
await Promise.all([p1, p2]);
console.log(latestResult);
`,
          expectedOutput: ['BATAL:ko', 'Hasil:kopi'],
          hints: [
            'Di baris pertama search(), tambahkan: if (activeController) { activeController.abort(); }.',
            'Perhatikan bahwa cleanup memicu event abort yang membatalkan setTimeout request lama "ko".',
          ],
          solution: `function fakeSearch(keyword: string, delayMs: number, signal: AbortSignal): Promise<string> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => {
      resolve('Hasil:' + keyword);
    }, delayMs);
    signal.addEventListener('abort', () => {
      clearTimeout(id);
      reject(new Error('AbortError'));
    });
  });
}

let activeController: AbortController | null = null;
let latestResult = 'BELUM';

async function search(keyword: string, delayMs: number): Promise<void> {
  if (activeController) {
    activeController.abort();
  }
  const controller = new AbortController();
  activeController = controller;
  try {
    const text = await fakeSearch(keyword, delayMs, controller.signal);
    latestResult = text;
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'AbortError') {
      console.log('BATAL:' + keyword);
      return;
    }
    throw err;
  }
}

const p1 = search('ko', 40);
const p2 = search('kopi', 10);
await Promise.all([p1, p2]);
console.log(latestResult);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis useEffect(async () => { ... }, []) secara langsung',
          mistake: 'Fungsi async mengembalikan Promise, padahal React mengharapkan undefined atau Cleanup Function.',
          industryFix: 'Buat fungsi async di dalam badan useEffect (atau di dalam callback debounce) lalu panggil di sana.',
        },
        {
          title: 'Lupa mencantumkan dependency array pada efek fetch',
          mistake: 'Efek berjalan setiap render selesai, lalu setState memicu render baru sehingga terjadi panggilan API berulang tanpa henti.',
          industryFix: 'Selalu tulis Dependency Array secara eksplisit ([] untuk mount sekali, atau [query] untuk mengikuti perubahan query).',
        },
      ],
    },

    // =========================================================================
    // 12.2 — Custom Hooks
    // =========================================================================
    {
      id: 'f12-m2',
      code: '12.2',
      title: 'Custom Hooks & Rules of Hooks',
      summary:
        'Setelah ini kamu bisa mengekstrak logika useState + useEffect yang berulang menjadi Custom Hook rapi berawalan "use", memahami Rules of Hooks, dan memastikan tiap pemanggil mendapat salinan state yang terpisah.',
      estimatedMinutes: 130,
      paragraphs: [
        'Ketika halaman Kasir, halaman Gudang, dan halaman Riwayat sama-sama membutuhkan pencarian produk dengan debounce dan AbortController, menyalin 40 baris useEffect ke tiga file berbeda akan membuat bug cepat menyebar. Di sinilah kita membuat Custom Hook: fungsi JavaScript/TypeScript biasa yang namanya wajib diawali kata "use" (misalnya useProductSearch atau useDebounce) dan di dalamnya memanggil hook React lain.',
        'Custom Hook memiliki dua aturan wajib (Rules of Hooks) agar urutan memori internal React tidak rusak: (1) panggil hook HANYA di tingkat paling atas (top-level) komponen React atau Custom Hook lain — dilarang di dalam blok if, perulangan for, atau callback klik tombol; (2) beri awalan huruf "use" diikuti huruf kapital agar ESLint dan React dapat mendeteksi pelanggaran secara otomatis.',
        'Hal yang paling sering disalahpahami pemula: Custom Hook berbagi LOGIKA, bukan berbagi STATE. Jika layar Kasir memanggil useProductSearch(queryKasir) dan panel Gudang memanggil useProductSearch(queryGudang), keduanya masing-masing memiliki kotak memori items dan status sendiri yang tidak saling menimpa. Jika suatu hari kamu benar-benar butuh data dibagikan bersama lintas halaman, barulah kamu memakai Context atau Zustand di sub-modul 12.4.',
      ],
      analogy:
        'Custom Hook mirip resep mesin blender yang dibagikan ke dua meja bar. Meja A dan Meja B memakai resep cara kerja yang sama, tetapi isi gelas blender Meja A tidak akan tumpah masuk ke gelas Meja B.',
      bullets: [
        'Awali nama Custom Hook dengan "use" + huruf besar (contoh: useProductSearch, useDebounce).',
        'Selalu panggil hook di top-level komponen/hook — jangan di dalam if, loop, atau event handler.',
        'Setiap pemanggilan Custom Hook menghasilkan salinan state independen untuk komponen tersebut.',
        'Kembalikan objek { items, status, retry } agar mudah dibaca di komponen pemanggil.',
      ],
      dissectedCode: {
        title: 'Bedah Custom Hook useProductSearch(query)',
        language: 'ts',
        caption: 'Mengekstrak state status jaringan, debounce, dan AbortController ke satu file src/hooks/useProductSearch.ts.',
        lines: [
          {
            code: "import { useEffect, useState } from 'react';",
            syntaxFocus: 'Impor hook dasar React',
            explanation: 'Custom Hook menyusun hook bawaan React menjadi satu unit logika siap pakai.',
            whyUsed: 'Tidak perlu menulis ulang state dan efek di setiap halaman.',
          },
          {
            code: "export type FetchStatus = 'loading' | 'error' | 'success';",
            syntaxFocus: 'Union status tunggal',
            explanation: 'Menggantikan 3 boolean terpisah agar tidak ada kondisi mustahil.',
            whyUsed: 'UI selalu tahu pasti berada di fase loading, error, atau success.',
          },
          {
            code: 'export interface SearchProduct { readonly id: number; readonly sku: string; readonly name: string; readonly price: number; }',
            syntaxFocus: 'Kontrak produk',
            explanation: 'Tipe hasil yang dikembalikan hook pencarian.',
            whyUsed: 'Komponen UI otomatis mendapat bantuan autocomplete penuh.',
          },
          {
            code: 'export function useProductSearch(query: string) {',
            syntaxFocus: 'Konvensi nama use...',
            explanation: 'Awalan "use" memberi tahu React dan linter bahwa fungsi ini mematuhi Rules of Hooks.',
            whyUsed: 'Dapat dipanggil di halaman Kasir, Detail, maupun Stok.',
          },
          {
            code: '  const [items, setItems] = useState<SearchProduct[]>([]);',
            syntaxFocus: 'State terisolasi per pemanggil',
            explanation: 'Setiap komponen yang memanggil hook ini mendapat array items sendiri.',
            whyUsed: 'Mencegah pencarian di satu tab mengubah daftar di tab lain.',
          },
          {
            code: "  const [status, setStatus] = useState<FetchStatus>('loading');",
            syntaxFocus: 'State status jaringan',
            explanation: 'Melacak progres request saat ini.',
            whyUsed: 'Memudahkan halaman menampilkan spinner atau tombol Coba Lagi.',
          },
          {
            code: '  const [reloadTick, setReloadTick] = useState(0);',
            syntaxFocus: 'Pemicu retry eksplisit',
            explanation: 'Angka kecil yang dinaikkan saat pengguna menekan tombol Coba Lagi.',
            whyUsed: 'Memaksa useEffect berjalan ulang walau query masih sama.',
          },
          {
            code: '  useEffect(() => {',
            syntaxFocus: 'Efek sinkronisasi API',
            explanation: 'Mengambil ulang produk tiap kali query atau reloadTick berubah.',
            whyUsed: 'Logika jaringan tetap rapi di satu lokasi.',
          },
          {
            code: '    const controller = new AbortController();',
            syntaxFocus: 'Pembatalan request lama',
            explanation: 'Setiap siklus pencarian memiliki sinyal pembatalan unik.',
            whyUsed: 'Menghindari Race Condition saat mengetik cepat.',
          },
          {
            code: '    const timer = window.setTimeout(async () => {',
            syntaxFocus: 'Debounce 200ms',
            explanation: 'Menunda panggilan API sebentar sampai pengguna selesai mengetik.',
            whyUsed: 'Mengurangi beban API tiruan dan membuat UI terasa halus.',
          },
          {
            code: "      setStatus('loading');",
            syntaxFocus: 'Set fase memuat',
            explanation: 'Menginformasikan komponen bahwa request baru sedang berangkat.',
            whyUsed: 'Tampilan jujur selama menunggu respons jaringan.',
          },
          {
            code: '      try {',
            syntaxFocus: 'Blok aman async',
            explanation: 'Membungkus fetch dan parsing JSON.',
            whyUsed: 'Error jaringan tidak menjatuhkan seluruh aplikasi.',
          },
          {
            code: '        const res = await fetch(`http://localhost:4000/products?q=${encodeURIComponent(query)}`, { signal: controller.signal });',
            syntaxFocus: 'Fetch API tiruan',
            explanation: 'Meminta data produk tersaring ke json-server.',
            whyUsed: 'Mendukung pencarian nama maupun SKU.',
          },
          {
            code: '        if (!res.ok) throw new Error(`HTTP ${res.status}`);',
            syntaxFocus: 'Validasi res.ok',
            explanation: 'Mengubah status gagal HTTP menjadi error yang masuk ke blok catch.',
            whyUsed: 'Mencegah JSON error diproses sebagai daftar produk.',
          },
          {
            code: '        const data = (await res.json()) as SearchProduct[];',
            syntaxFocus: 'Konversi JSON bertipe',
            explanation: 'Mengambil array produk dari respons server.',
            whyUsed: 'Siap disimpan ke state items.',
          },
          {
            code: "        setItems(data); setStatus('success');",
            syntaxFocus: 'Commit sukses',
            explanation: 'Memperbarui data dan menandai pemuatan selesai.',
            whyUsed: 'React menggabungkan keduanya menjadi satu render ulang.',
          },
          {
            code: '      } catch (err: unknown) {',
            syntaxFocus: 'Tangkap kegagalan',
            explanation: 'Menangani error jaringan maupun pembatalan sengaja.',
            whyUsed: 'Mencegah aplikasi gagal diam-diam.',
          },
          {
            code: "        if (err instanceof Error && err.name !== 'AbortError') setStatus('error');",
            syntaxFocus: 'Filter AbortError',
            explanation: 'Hanya menampilkan kondisi error jika benar-benar gagal, bukan dibatalkan.',
            whyUsed: 'UX bersih tanpa kedipan error palsu.',
          },
          {
            code: '      }',
            syntaxFocus: 'Penutup try/catch',
            explanation: 'Menutup jalur eksekusi request.',
            whyUsed: 'Semua kondisi hasil tertangani.',
          },
          {
            code: '    }, 200);',
            syntaxFocus: 'Akhir timer debounce',
            explanation: 'Durasi jeda 200 milidetik.',
            whyUsed: 'Keseimbangan nyaman antara responsivitas dan efisiensi.',
          },
          {
            code: '    return () => { window.clearTimeout(timer); controller.abort(); };',
            syntaxFocus: 'Cleanup wajib',
            explanation: 'Membersihkan timer dan membatalkan fetch sebelumnya.',
            whyUsed: 'Aman dari kebocoran dan data tertukar.',
          },
          {
            code: '  }, [query, reloadTick]);',
            syntaxFocus: 'Dependency array lengkap',
            explanation: 'Memicu ulang saat kata kunci berubah atau retry() dipanggil.',
            whyUsed: 'Tidak ada Stale Closure.',
          },
          {
            code: '  const retry = () => setReloadTick((prev) => prev + 1);',
            syntaxFocus: 'Fungsi Coba Lagi',
            explanation: 'Menaikkan reloadTick memakai functional updater dari F11.',
            whyUsed: 'UI cukup memasang <button onClick={retry}>Coba Lagi</button>.',
          },
          {
            code: '  return { items, status, retry };',
            syntaxFocus: 'Kontrak keluaran hook',
            explanation: 'Mengembalikan data dan aksi yang relevan saja ke komponen.',
            whyUsed: 'Komponen UI tetap pendek dan fokus pada tampilan.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Custom Hook',
            explanation: 'Mengakhiri definisi useProductSearch.',
            whyUsed: 'Siap diimpor di banyak halaman TokoKarsa.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m2-ex1',
          title: 'Pemeriksa Rules of Hooks',
          instruction:
            'Lengkapi validateHookCall(hookName, context) agar mengembalikan "VALID" hanya jika nama dimulai dengan "use" diikuti huruf kapital dan context adalah "top-level". Jika nama salah kembalikan "BAD_NAME", jika context salah kembalikan "BAD_LOCATION".',
          difficulty: 1,
          language: 'typescript',
          starterCode: `type HookContext = 'top-level' | 'if-block' | 'loop' | 'event-handler';

function validateHookCall(hookName: string, context: HookContext): string {
  // TODO: cek format nama hook dan lokasi pemanggilannya
  return 'INVALID';
}

console.log(validateHookCall('useProductSearch', 'top-level'));
console.log(validateHookCall('productSearch', 'top-level'));
console.log(validateHookCall('useCart', 'if-block'));
console.log(validateHookCall('useDebounce', 'loop'));
`,
          expectedOutput: ['VALID', 'BAD_NAME', 'BAD_LOCATION', 'BAD_LOCATION'],
          hints: [
            'Gunakan pola /^use[A-Z]/ untuk memeriksa awalan "use" diikuti huruf kapital.',
            'Periksa validitas nama dulu; bila lolos, periksa context === "top-level".',
          ],
          solution: `type HookContext = 'top-level' | 'if-block' | 'loop' | 'event-handler';

function validateHookCall(hookName: string, context: HookContext): string {
  if (!/^use[A-Z]/.test(hookName)) {
    return 'BAD_NAME';
  }
  if (context !== 'top-level') {
    return 'BAD_LOCATION';
  }
  return 'VALID';
}

console.log(validateHookCall('useProductSearch', 'top-level'));
console.log(validateHookCall('productSearch', 'top-level'));
console.log(validateHookCall('useCart', 'if-block'));
console.log(validateHookCall('useDebounce', 'loop'));
`,
        },
        {
          id: 'f12-m2-ex2',
          title: 'Logika Debounce Ketikan Pencarian',
          instruction:
            'Lengkapi fungsi schedule() pada createDebouncedTask() agar membatalkan timer sebelumnya memakai clearTimeout sebelum membuat timer baru. Hasil akhirnya hanya "kopi" yang tereksekusi sekali.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `function createDebouncedTask(delayMs: number, onRun: (value: string) => void) {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  function schedule(value: string): void {
    // TODO: batalkan timerId lama jika masih aktif
    timerId = setTimeout(() => {
      onRun(value);
    }, delayMs);
  }

  return { schedule };
}

const called: string[] = [];
const debounced = createDebouncedTask(15, (val) => {
  called.push(val);
});

debounced.schedule('k');
debounced.schedule('ko');
debounced.schedule('kopi');

await new Promise<void>((resolve) => {
  setTimeout(resolve, 45);
});
console.log(called.join(','));
`,
          expectedOutput: ['kopi'],
          hints: [
            'Jika timerId !== null, panggil clearTimeout(timerId) sebelum memanggil setTimeout baru.',
          ],
          solution: `function createDebouncedTask(delayMs: number, onRun: (value: string) => void) {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  function schedule(value: string): void {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      onRun(value);
    }, delayMs);
  }

  return { schedule };
}

const called: string[] = [];
const debounced = createDebouncedTask(15, (val) => {
  called.push(val);
});

debounced.schedule('k');
debounced.schedule('ko');
debounced.schedule('kopi');

await new Promise<void>((resolve) => {
  setTimeout(resolve, 45);
});
console.log(called.join(','));
`,
        },
        {
          id: 'f12-m2-ex3',
          title: 'Isolasi State Dua Pemanggil Custom Hook',
          instruction:
            'Dua instansi hook (kasirHook dan gudangHook) dibuat dari fungsi createSearchHookInstance() yang sama. Lengkapi setQuery() agar masing-masing instansi menyimpan query dan hasil filternya sendiri tanpa saling menimpa.',
          difficulty: 3,
          language: 'typescript',
          starterCode: `interface Item {
  readonly sku: string;
  readonly name: string;
}

const catalog: readonly Item[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika' },
  { sku: 'TEH-01', name: 'Teh Melati' },
  { sku: 'ROT-01', name: 'Roti Sourdough' },
];

function createSearchHookInstance(source: readonly Item[]) {
  let query = '';
  let results: readonly Item[] = source;

  function setQuery(next: string): void {
    // TODO: perbarui query lokal lalu saring source berdasarkan nama atau sku
  }

  function getSummary(): string {
    return query + '=>' + results.map((i) => i.sku).join('|');
  }

  return { setQuery, getSummary };
}

const kasirHook = createSearchHookInstance(catalog);
const gudangHook = createSearchHookInstance(catalog);
kasirHook.setQuery('kopi');
gudangHook.setQuery('teh');

console.log(kasirHook.getSummary());
console.log(gudangHook.getSummary());
`,
          expectedOutput: ['kopi=>KPI-01', 'teh=>TEH-01'],
          hints: [
            'Simpan query = next.trim().toLowerCase().',
            'Filter source dengan item.name.toLowerCase().includes(query) || item.sku.toLowerCase().includes(query).',
          ],
          solution: `interface Item {
  readonly sku: string;
  readonly name: string;
}

const catalog: readonly Item[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika' },
  { sku: 'TEH-01', name: 'Teh Melati' },
  { sku: 'ROT-01', name: 'Roti Sourdough' },
];

function createSearchHookInstance(source: readonly Item[]) {
  let query = '';
  let results: readonly Item[] = source;

  function setQuery(next: string): void {
    query = next.trim().toLowerCase();
    results = source.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query)
    );
  }

  function getSummary(): string {
    return query + '=>' + results.map((i) => i.sku).join('|');
  }

  return { setQuery, getSummary };
}

const kasirHook = createSearchHookInstance(catalog);
const gudangHook = createSearchHookInstance(catalog);
kasirHook.setQuery('kopi');
gudangHook.setQuery('teh');

console.log(kasirHook.getSummary());
console.log(gudangHook.getSummary());
`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira Custom Hook otomatis menjadi state global',
          mistake: 'Memanggil useCart() berbasis useState di dua halaman lalu bingung kenapa isi keranjang halaman kedua selalu kosong.',
          industryFix: 'Gunakan Context API atau Zustand (sub-modul 12.4) bila beberapa halaman wajib membaca satu state yang sama.',
        },
        {
          title: 'Memanggil hook di dalam blok if atau setelah return awal',
          mistake: 'Urutan pemanggilan hook berubah antar render sehingga React melempar error runtime "Rendered more hooks than during the previous render".',
          industryFix: 'Selalu tempatkan semua pemanggilan hook di bagian paling atas komponen, sebelum kondisi if atau return.',
        },
      ],
    },

    // =========================================================================
    // 12.3 — useReducer untuk State Kompleks
    // =========================================================================
    {
      id: 'f12-m3',
      code: '12.3',
      title: 'useReducer untuk State Kompleks (Reducer Keranjang)',
      summary:
        'Setelah ini kamu bisa memindahkan logika perubahan keranjang yang banyak aksinya ke fungsi murni cartReducer(state, action) yang aman diuji dan rapi dipakai bersama useReducer.',
      estimatedMinutes: 145,
      paragraphs: [
        'Di F11 keranjang masih cukup dikelola dengan satu useState<CartItem[]>([]). Namun di kasir sesungguhnya, satu keranjang perlu menangani banyak aturan saling terkait: tambah barang sambil menjaga batas stok, ubah jumlah (bila <= 0 otomatis hapus), hapus item, terapkan voucher diskon persen, dan kosongkan keranjang setelah bayar. Bila semua logika ini tersebar di 5 handler terpisah, sulit memastikan aturan bisnis selalu konsisten.',
        'useReducer menyatukan seluruh perubahan state ke satu fungsi murni bernama reducer dengan rumus (state, action) => nextState. Komponen cukup memanggil dispatch({ type: "ADD_ITEM", product }) — mirip mengirim formulir perintah ke bagian kasir. Karena tidak bergantung pada React sama sekali, fungsi cartReducer sangat mudah diuji sebagai TypeScript murni (persis seperti latihan di sub-modul ini!).',
        'Kombinasi useReducer dengan Discriminated Union di TypeScript (yang sudah dipelajari di F10) sangat ampuh: saat kita menulis switch (action.type), TypeScript otomatis mengetahui properti apa saja yang tersedia di tiap case sehingga salah eja nama aksi langsung terdeteksi sebelum aplikasi dijalankan.',
      ],
      analogy:
        'Bayangkan buku kas toko yang hanya boleh diubah oleh petugas arsip lewat slip permintaan resmi (action): slip "TAMBAH", slip "UBAH JUMLAH", atau slip "DISKON". Semua aturan validasi terpusat di satu meja, sehingga catatan tidak pernah berubah sembarangan.',
      bullets: [
        'Reducer wajib murni dan immutabel: kembalikan objek/array baru, jangan pernah mutasi state lama.',
        'Modelkan aksi dengan Discriminated Union (type literal + payload yang relevan).',
        'dispatch memiliki referensi stabil sehingga aman dioper ke komponen anak maupun efek.',
        'Untuk 1–2 nilai sederhana (seperti teks pencarian), tetap cukup pakai useState.',
      ],
      dissectedCode: {
        title: 'Bedah Fungsi Murni cartReducer & Pemakaian useReducer',
        language: 'ts',
        caption: 'Seluruh aturan keranjang TokoKarsa terkumpul rapi di satu fungsi yang mudah dites tanpa render React.',
        lines: [
          {
            code: 'export interface CartItem { readonly sku: string; readonly name: string; readonly price: number; readonly qty: number; readonly maxStock: number; }',
            syntaxFocus: 'Tipe item keranjang',
            explanation: 'Menyimpan maxStock agar reducer dapat menjaga kuantitas tidak melebihi stok.',
            whyUsed: 'Aturan stok berlaku seragam baik dari tombol + maupun klik katalog.',
          },
          {
            code: 'export interface CartState { readonly items: readonly CartItem[]; readonly discountPercent: number; }',
            syntaxFocus: 'Tipe state gabungan',
            explanation: 'Daftar item dan diskon voucher berada dalam satu sumber kebenaran.',
            whyUsed: 'Menghindari dua useState terpisah yang berisiko tidak sinkron.',
          },
          {
            code: 'export type CartAction =',
            syntaxFocus: 'Discriminated Union action',
            explanation: 'Mendefinisikan seluruh perintah resmi yang boleh diterima reducer.',
            whyUsed: 'TypeScript akan menolak aksi dengan nama type yang salah eja.',
          },
          {
            code: "  | { type: 'ADD_ITEM'; sku: string; name: string; price: number; maxStock: number }",
            syntaxFocus: 'Aksi tambah item',
            explanation: 'Membawa data produk yang akan dimasukkan ke keranjang.',
            whyUsed: 'Reducer tidak perlu mengakses variabel global dari luar.',
          },
          {
            code: "  | { type: 'UPDATE_QTY'; sku: string; qty: number }",
            syntaxFocus: 'Aksi ubah jumlah',
            explanation: 'Membawa target sku dan jumlah baru yang diinginkan kasir.',
            whyUsed: 'Jika qty <= 0, reducer otomatis menghapus item.',
          },
          {
            code: "  | { type: 'REMOVE_ITEM'; sku: string }",
            syntaxFocus: 'Aksi hapus baris',
            explanation: 'Menghapus satu baris produk berdasarkan sku.',
            whyUsed: 'Sederhana dan eksplisit.',
          },
          {
            code: "  | { type: 'APPLY_DISCOUNT'; percent: number }",
            syntaxFocus: 'Aksi diskon persen',
            explanation: 'Membatasi diskon aman di rentang 0 sampai 50 persen.',
            whyUsed: 'Mencegah salah ketik diskon negatif atau 500%.',
          },
          {
            code: "  | { type: 'CLEAR_CART' };",
            syntaxFocus: 'Aksi kosongkan keranjang',
            explanation: 'Mereset keranjang ke kondisi awal setelah pembayaran berhasil.',
            whyUsed: 'Tidak perlu membawa payload tambahan.',
          },
          {
            code: 'export const initialCartState: CartState = { items: [], discountPercent: 0 };',
            syntaxFocus: 'State awal standar',
            explanation: 'Titik mula saat layar kasir dibuka atau setelah checkout selesai.',
            whyUsed: 'Dapat dipakai ulang oleh case CLEAR_CART.',
          },
          {
            code: 'export function cartReducer(state: CartState, action: CartAction): CartState {',
            syntaxFocus: 'Signature fungsi murni reducer',
            explanation: 'Menerima state sekarang dan action, selalu mengembalikan state baru.',
            whyUsed: 'Bisa dijalankan langsung di Node/sandbox tanpa DOM.',
          },
          {
            code: '  switch (action.type) {',
            syntaxFocus: 'Narrowing berdasarkan action.type',
            explanation: 'TypeScript mempersempit tipe action secara otomatis di tiap cabang case.',
            whyUsed: 'Bebas type assertion dan bebas any.',
          },
          {
            code: "    case 'ADD_ITEM': {",
            syntaxFocus: 'Cabang tambah barang',
            explanation: 'Mengecek stok produk lalu apakah produk dengan sku tersebut sudah ada di keranjang.',
            whyUsed: 'Barang yang sama digabung qty-nya, bukan diduplikasi jadi dua baris.',
          },
          {
            code: '      if (action.maxStock <= 0) return state;',
            syntaxFocus: 'Guard produk stok habis',
            explanation: 'Menolak penambahan barang bila stok maksimalnya 0 atau kurang.',
            whyUsed: 'Mencegah barang stok habis masuk ke keranjang belanja.',
          },
          {
            code: '      const existing = state.items.find((i) => i.sku === action.sku);',
            syntaxFocus: 'Pencarian item eksisting',
            explanation: 'Memeriksa keberadaan item di state.items saat ini.',
            whyUsed: 'Menentukan jalur tambah baru atau tambah qty.',
          },
          {
            code: '      if (existing) {',
            syntaxFocus: 'Guard batas stok',
            explanation: 'Bila sudah mencapai maxStock, kembalikan state apa adanya.',
            whyUsed: 'Mencegah kuantitas keranjang melampaui stok.',
          },
          {
            code: '        if (existing.qty >= existing.maxStock) return state;',
            syntaxFocus: 'Early return tanpa mutasi',
            explanation: 'Mengembalikan referensi state lama memberi tahu React tidak ada perubahan.',
            whyUsed: 'Hemat render ulang.',
          },
          {
            code: '        return { ...state, items: state.items.map((i) => (i.sku === action.sku ? { ...i, qty: i.qty + 1 } : i)) };',
            syntaxFocus: 'Update immutabel via spread & map',
            explanation: 'Membentuk objek state dan item baru dengan qty bertambah 1.',
            whyUsed: 'Referensi berubah sehingga UI langsung diperbarui.',
          },
          {
            code: '      }',
            syntaxFocus: 'Akhir cabang barang sudah ada',
            explanation: 'Lanjut menambah baris baru jika belum ada.',
            whyUsed: 'Alur mudah diikuti.',
          },
          {
            code: '      return { ...state, items: [...state.items, { sku: action.sku, name: action.name, price: action.price, qty: 1, maxStock: action.maxStock }] };',
            syntaxFocus: 'Tambah baris baru immutabel',
            explanation: 'Menyalin array lama dan menambahkan item baru di akhir.',
            whyUsed: 'Tidak memakai .push().',
          },
          {
            code: '    }',
            syntaxFocus: 'Penutup blok ADD_ITEM',
            explanation: 'Menjaga scope variabel existing tetap lokal.',
            whyUsed: 'Aman untuk linter switch-case.',
          },
          {
            code: "    case 'UPDATE_QTY': {",
            syntaxFocus: 'Cabang ubah kuantitas',
            explanation: 'Menangani tombol - dan + atau input jumlah langsung.',
            whyUsed: 'Satu jalur aturan untuk semua perubahan qty.',
          },
          {
            code: '      const target = state.items.find((i) => i.sku === action.sku);',
            syntaxFocus: 'Cari item sasaran',
            explanation: 'Mengambil item agar batas maxStock-nya diketahui sebelum melakukan clamp.',
            whyUsed: 'Menghindari pembaruan untuk sku yang tidak ada di keranjang.',
          },
          {
            code: '      if (!target) return state;',
            syntaxFocus: 'Early return jika tidak ditemukan',
            explanation: 'Mengembalikan referensi state lama tanpa membuat array baru.',
            whyUsed: 'Hemat render ulang dan aman dari null.',
          },
          {
            code: '      const nextQty = Math.min(action.qty, target.maxStock);',
            syntaxFocus: 'Hitung nilai clamped terlebih dahulu',
            explanation: 'Membatasi jumlah baru agar tidak pernah melewati stok tersedia.',
            whyUsed: 'Jika maxStock tiba-tiba 0, nextQty ikut menjadi 0 sehingga bisa langsung dihapus.',
          },
          {
            code: '      if (nextQty <= 0) return { ...state, items: state.items.filter((i) => i.sku !== action.sku) };',
            syntaxFocus: 'Auto-hapus saat hasil clamped <= 0',
            explanation: 'Menghilangkan baris produk bila jumlah hasil clamp bernilai 0 atau kurang.',
            whyUsed: 'Mencegah item hantu berjumlah 0 di struk.',
          },
          {
            code: '      return { ...state, items: state.items.map((i) => (i.sku === action.sku ? { ...i, qty: nextQty } : i)) };',
            syntaxFocus: 'Simpan hasil clamped secara immutabel',
            explanation: 'Membuat array dan item baru dengan qty yang sudah dijamin aman.',
            whyUsed: 'Menjaga data tetap valid tanpa mutasi.',
          },
          {
            code: '    }',
            syntaxFocus: 'Penutup blok UPDATE_QTY',
            explanation: 'Mengakhiri logika perubahan jumlah.',
            whyUsed: 'Rapi dan terisolasi.',
          },
          {
            code: "    case 'REMOVE_ITEM':",
            syntaxFocus: 'Cabang hapus item',
            explanation: 'Menyaring keluar item dengan sku yang diminta.',
            whyUsed: 'Pola immutabel standar.',
          },
          {
            code: '      return { ...state, items: state.items.filter((i) => i.sku !== action.sku) };',
            syntaxFocus: 'Filter immutabel',
            explanation: 'Membuat array baru tanpa item terhapus.',
            whyUsed: 'Diskon aktif tetap terjaga.',
          },
          {
            code: "    case 'APPLY_DISCOUNT':",
            syntaxFocus: 'Cabang diskon persen',
            explanation: 'Membatasi nilai diskon antara 0% sampai 50%.',
            whyUsed: 'Aturan bisnis terpusat di reducer.',
          },
          {
            code: '      return { ...state, discountPercent: Math.max(0, Math.min(50, action.percent)) };',
            syntaxFocus: 'Clamp diskon 0..50',
            explanation: 'Nilai di bawah 0 menjadi 0, di atas 50 menjadi 50.',
            whyUsed: 'Menjaga total tagihan tidak pernah minus.',
          },
          {
            code: "    case 'CLEAR_CART':",
            syntaxFocus: 'Cabang reset',
            explanation: 'Mengembalikan state ke initialCartState.',
            whyUsed: 'Bersih dan ringkas.',
          },
          {
            code: '      return initialCartState;',
            syntaxFocus: 'Return state awal',
            explanation: 'Mengosongkan items sekaligus mereset diskon.',
            whyUsed: 'Siap untuk pelanggan berikutnya.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup switch',
            explanation: 'Seluruh cabang union sudah tertangani tuntas.',
            whyUsed: 'Exhaustive check TypeScript.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup cartReducer',
            explanation: 'Di komponen cukup panggil const [state, dispatch] = useReducer(cartReducer, initialCartState).',
            whyUsed: 'Siap dipakai langsung oleh Context atau halaman kasir.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m3-ex1',
          title: 'Pure cartReducer: ADD_ITEM & CLEAR_CART',
          instruction:
            'Lengkapi case ADD_ITEM (tambah baru jika belum ada, atau naikkan qty tanpa melewati maxStock) dan CLEAR_CART pada fungsi murni cartReducer tanpa mutasi array.',
          difficulty: 1,
          language: 'typescript',
          starterCode: `interface CartItem {
  readonly sku: string;
  readonly price: number;
  readonly qty: number;
  readonly maxStock: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; sku: string; price: number; maxStock: number }
  | { type: 'CLEAR_CART' };

function cartReducer(state: readonly CartItem[], action: CartAction): readonly CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM':
      // TODO: tambah baru atau naikkan qty sampai maxStock
      return state;
    case 'CLEAR_CART':
      // TODO: kembalikan array kosong
      return state;
  }
}

const s0: readonly CartItem[] = [];
const s1 = cartReducer(s0, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s2 = cartReducer(s1, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s3 = cartReducer(s2, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s4 = cartReducer(s3, { type: 'CLEAR_CART' });
console.log(s3.length, s3[0]?.qty);
console.log(s4.length);
console.log(
  'immutable:' +
    (s0.length === 0 &&
      s1 !== s0 &&
      s2 !== s1 &&
      s1[0]?.qty === 1 &&
      s2[0] !== s1[0] &&
      s4 !== s3)
);
`,
          expectedOutput: ['1 2', '0', 'immutable:true'],
          hints: [
            'Gunakan state.find((i) => i.sku === action.sku) untuk mengecek item lama.',
            'Jika sudah ada dan qty < maxStock, gunakan state.map() untuk mengembalikan item baru dengan qty + 1.',
          ],
          solution: `interface CartItem {
  readonly sku: string;
  readonly price: number;
  readonly qty: number;
  readonly maxStock: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; sku: string; price: number; maxStock: number }
  | { type: 'CLEAR_CART' };

function cartReducer(state: readonly CartItem[], action: CartAction): readonly CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      if (action.maxStock <= 0) return state;
      const existing = state.find((i) => i.sku === action.sku);
      if (existing) {
        if (existing.qty >= existing.maxStock) return state;
        return state.map((i) => (i.sku === action.sku ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...state, { sku: action.sku, price: action.price, qty: 1, maxStock: action.maxStock }];
    }
    case 'CLEAR_CART':
      return [];
  }
}

const s0: readonly CartItem[] = [];
const s1 = cartReducer(s0, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s2 = cartReducer(s1, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s3 = cartReducer(s2, { type: 'ADD_ITEM', sku: 'KPI-01', price: 45000, maxStock: 2 });
const s4 = cartReducer(s3, { type: 'CLEAR_CART' });
console.log(s3.length, s3[0]?.qty);
console.log(s4.length);
console.log(
  'immutable:' +
    (s0.length === 0 &&
      s1 !== s0 &&
      s2 !== s1 &&
      s1[0]?.qty === 1 &&
      s2[0] !== s1[0] &&
      s4 !== s3)
);
`,
        },
        {
          id: 'f12-m3-ex2',
          title: 'Pure cartReducer: UPDATE_QTY & REMOVE_ITEM',
          instruction:
            'Lengkapi case UPDATE_QTY (jika qty <= 0 hapus item; jika melebihi maxStock batasi dengan Math.min) dan REMOVE_ITEM (hapus berdasarkan sku).',
          difficulty: 2,
          language: 'typescript',
          starterCode: `interface CartItem {
  readonly sku: string;
  readonly qty: number;
  readonly maxStock: number;
}

type CartAction =
  | { type: 'UPDATE_QTY'; sku: string; qty: number }
  | { type: 'REMOVE_ITEM'; sku: string };

function cartReducer(state: readonly CartItem[], action: CartAction): readonly CartItem[] {
  switch (action.type) {
    case 'UPDATE_QTY':
      // TODO: hapus jika qty <= 0, selain itu clamp ke maxStock
      return state;
    case 'REMOVE_ITEM':
      // TODO: saring keluar sku yang dihapus
      return state;
  }
}

const initialCart: readonly CartItem[] = [
  { sku: 'KPI-01', qty: 1, maxStock: 3 },
  { sku: 'TEH-01', qty: 2, maxStock: 5 },
  { sku: 'ROT-01', qty: 1, maxStock: 2 },
];
const c1 = cartReducer(initialCart, { type: 'UPDATE_QTY', sku: 'KPI-01', qty: 10 });
const c2 = cartReducer(c1, { type: 'UPDATE_QTY', sku: 'TEH-01', qty: 0 });
const c3 = cartReducer(c2, { type: 'REMOVE_ITEM', sku: 'ROT-01' });
console.log(c3.map((i) => i.sku + ':' + i.qty).join(','));
console.log(
  'immutable:' +
    (initialCart.length === 3 &&
      initialCart[0].qty === 1 &&
      c1 !== initialCart &&
      c1[0] !== initialCart[0] &&
      c2 !== c1 &&
      c3 !== c2)
);
`,
          expectedOutput: ['KPI-01:3', 'immutable:true'],
          hints: [
            'Pada UPDATE_QTY, cek if (action.qty <= 0) return state.filter((i) => i.sku !== action.sku); terlebih dahulu.',
            'Untuk qty positif, gunakan Math.min(action.qty, i.maxStock) di dalam state.map().',
          ],
          solution: `interface CartItem {
  readonly sku: string;
  readonly qty: number;
  readonly maxStock: number;
}

type CartAction =
  | { type: 'UPDATE_QTY'; sku: string; qty: number }
  | { type: 'REMOVE_ITEM'; sku: string };

function cartReducer(state: readonly CartItem[], action: CartAction): readonly CartItem[] {
  switch (action.type) {
    case 'UPDATE_QTY':
      if (action.qty <= 0) {
        return state.filter((i) => i.sku !== action.sku);
      }
      return state.map((i) =>
        i.sku === action.sku ? { ...i, qty: Math.min(action.qty, i.maxStock) } : i
      );
    case 'REMOVE_ITEM':
      return state.filter((i) => i.sku !== action.sku);
  }
}

const initialCart: readonly CartItem[] = [
  { sku: 'KPI-01', qty: 1, maxStock: 3 },
  { sku: 'TEH-01', qty: 2, maxStock: 5 },
  { sku: 'ROT-01', qty: 1, maxStock: 2 },
];
const c1 = cartReducer(initialCart, { type: 'UPDATE_QTY', sku: 'KPI-01', qty: 10 });
const c2 = cartReducer(c1, { type: 'UPDATE_QTY', sku: 'TEH-01', qty: 0 });
const c3 = cartReducer(c2, { type: 'REMOVE_ITEM', sku: 'ROT-01' });
console.log(c3.map((i) => i.sku + ':' + i.qty).join(','));
console.log(
  'immutable:' +
    (initialCart.length === 3 &&
      initialCart[0].qty === 1 &&
      c1 !== initialCart &&
      c1[0] !== initialCart[0] &&
      c2 !== c1 &&
      c3 !== c2)
);
`,
        },
        {
          id: 'f12-m3-ex3',
          title: 'Replay Rangkaian Aksi dengan Discount Clamping',
          instruction:
            'Lengkapi case APPLY_DISCOUNT (clamp persen di rentang 0..50) dan jalankan daftar aksi memakai actions.reduce(cartReducer, initialState), lalu cetak total bersih setelah diskon.',
          difficulty: 3,
          language: 'typescript',
          starterCode: `interface CartItem {
  readonly sku: string;
  readonly price: number;
  readonly qty: number;
}

interface CartState {
  readonly items: readonly CartItem[];
  readonly discountPercent: number;
}

type CartAction =
  | { type: 'ADD'; sku: string; price: number }
  | { type: 'APPLY_DISCOUNT'; percent: number };

const initialState: CartState = { items: [], discountPercent: 0 };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        items: [...state.items, { sku: action.sku, price: action.price, qty: 1 }],
      };
    case 'APPLY_DISCOUNT':
      // TODO: batasi diskon antara 0 dan 50
      return state;
  }
}

const actions: readonly CartAction[] = [
  { type: 'ADD', sku: 'KPI-01', price: 40000 },
  { type: 'ADD', sku: 'TEH-01', price: 20000 },
  { type: 'APPLY_DISCOUNT', percent: 80 },
];

const finalState = actions.reduce(cartReducer, initialState);
const subtotal = finalState.items.reduce((sum, item) => sum + item.price * item.qty, 0);
const netTotal = Math.round(subtotal * (1 - finalState.discountPercent / 100));
console.log(finalState.discountPercent, netTotal);
`,
          expectedOutput: ['50 30000'],
          hints: [
            'Gunakan Math.max(0, Math.min(50, action.percent)) untuk membatasi nilai diskon.',
          ],
          solution: `interface CartItem {
  readonly sku: string;
  readonly price: number;
  readonly qty: number;
}

interface CartState {
  readonly items: readonly CartItem[];
  readonly discountPercent: number;
}

type CartAction =
  | { type: 'ADD'; sku: string; price: number }
  | { type: 'APPLY_DISCOUNT'; percent: number };

const initialState: CartState = { items: [], discountPercent: 0 };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        items: [...state.items, { sku: action.sku, price: action.price, qty: 1 }],
      };
    case 'APPLY_DISCOUNT':
      return {
        ...state,
        discountPercent: Math.max(0, Math.min(50, action.percent)),
      };
  }
}

const actions: readonly CartAction[] = [
  { type: 'ADD', sku: 'KPI-01', price: 40000 },
  { type: 'ADD', sku: 'TEH-01', price: 20000 },
  { type: 'APPLY_DISCOUNT', percent: 80 },
];

const finalState = actions.reduce(cartReducer, initialState);
const subtotal = finalState.items.reduce((sum, item) => sum + item.price * item.qty, 0);
const netTotal = Math.round(subtotal * (1 - finalState.discountPercent / 100));
console.log(finalState.discountPercent, netTotal);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Memutasi state.items langsung di dalam reducer',
          mistake: 'Menulis state.items.push(...) lalu return state membuat React mengira tidak ada perubahan dan layar berhenti memperbarui diri.',
          industryFix: 'Selalu kembalikan objek dan array baru memakai spread (...), .map(), atau .filter().',
        },
        {
          title: 'Memasukkan fetch() atau console/side-effect ke dalam reducer',
          mistake: 'Reducer harus murni; saat React StrictMode memanggil reducer dua kali di dev, efek samping ikut berjalan ganda.',
          industryFix: 'Jalankan fetch di event handler atau useEffect, lalu kirim hasilnya ke reducer melalui dispatch().',
        },
      ],
    },

    // =========================================================================
    // 12.4 — Context & Pengenalan Zustand
    // =========================================================================
    {
      id: 'f12-m4',
      code: '12.4',
      title: 'Context API & Pengenalan Zustand (State Global Terkendali)',
      summary:
        'Setelah ini kamu bisa menghindari Prop Drilling memakai React Context + Provider, memisahkan 3 jenis state, serta mengenal store ringan Zustand dengan selector hemat re-render.',
      estimatedMinutes: 140,
      paragraphs: [
        'Saat aplikasi kasir bertambah menjadi banyak halaman (Kasir, Detail Produk, Riwayat), mengoper props cart dan dispatch menembus 4 lapis komponen disebut Prop Drilling. React Context (createContext + Provider + useContext) memungkinkan kita menyiarkan data langsung ke komponen dalam tanpa mengoper props di setiap perantara.',
        'Namun jangan menaruh SEMUA hal ke satu Context besar! Bedakan 3 jenis state: (1) Local UI State (ketikan input pencarian, modal buka/tutup — tetap di useState), (2) Global Client State (keranjang lintas halaman, tema, nama shift kasir — cocok di Context atau Zustand), dan (3) Server/API Data (daftar produk dari server — diambil lewat hook/efek terpisah). Kelemahan Context adalah ketika satu properti berubah, SELURUH komponen yang memanggil useContext tersebut ikut render ulang.',
        'Untuk mengatasi keterbatasan itu dengan kode lebih ringkas, industri banyak memakai store ringan seperti Zustand. Tanpa perlu membungkus <Provider> di root aplikasi, Zustand menyediakan selector seperti useCartStore((s) => s.items.length). Jika hanya shiftName yang berubah dan jumlah item tetap sama, komponen lencana keranjang di navbar TIDAK ikut render ulang.',
      ],
      analogy:
        'React Context seperti pengeras suara toko: satu pengumuman (misal shift berganti) terdengar oleh semua orang di toko, meski kasir hanya butuh info jumlah barang. Zustand seperti grup pesan per topik: tiap staf hanya berlangganan topik yang relevan baginya.',
      bullets: [
        'Bungkus useContext dengan Custom Hook (misal useCart()) yang melempar error jelas bila dipakai di luar Provider.',
        'Jangan menaruh ketikan input pencarian cepat ke Context global di root aplikasi.',
        'Zustand tidak wajib Provider dan memakai selector agar komponen hanya render ulang bila irisan datanya berubah.',
      ],
      table: {
        caption: 'Memilih Pengelola State di Aplikasi React',
        headers: ['Kebutuhan', 'Pilihan Tepat', 'Alasan'],
        rows: [
          ['Teks pencarian di satu komponen', 'useState lokal', 'Paling sederhana dan terisolasi'],
          ['Keranjang + shift lintas halaman (aplikasi kecil–menengah)', 'Context API + useReducer', 'Tanpa library tambahan, bawaan React'],
          ['State global yang sering berubah & dibaca selektif', 'Zustand + selector', 'Hemat re-render & tanpa boilerplate Provider'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Perbandingan Context Provider vs Store Zustand',
        language: 'tsx',
        caption: 'Contoh berdampingan agar kamu nyaman membaca kedua pola saat membangun proyek atau membaca kode tim.',
        lines: [
          {
            code: "import { createContext, useContext, useState, type ReactNode } from 'react';",
            syntaxFocus: 'Impor Context API',
            explanation: 'API bawaan React untuk berbagi state lintas lapisan komponen.',
            whyUsed: 'Tidak perlu memasang paket tambahan.',
          },
          {
            code: "import { create } from 'zustand';",
            syntaxFocus: 'Impor Zustand create',
            explanation: 'Membuat hook store global ringan tanpa perlu Provider di root.',
            whyUsed: 'Alternatif populer yang ringkas dan hemat re-render.',
          },
          {
            code: 'interface ShiftCtx { readonly shift: string; readonly setShift: (name: string) => void; }',
            syntaxFocus: 'Kontrak nilai Context',
            explanation: 'Mendefinisikan bentuk data yang disiarkan oleh Provider.',
            whyUsed: 'Menjamin konsumen mendapat tipe akurat.',
          },
          {
            code: 'const ShiftContext = createContext<ShiftCtx | null>(null);',
            syntaxFocus: 'createContext dengan nilai awal null',
            explanation: 'Nilai null memudahkan deteksi jika hook dipakai di luar Provider.',
            whyUsed: 'Lebih aman daripada menaruh fungsi kosong palsu.',
          },
          {
            code: 'export function ShiftProvider({ children }: { children: ReactNode }) {',
            syntaxFocus: 'Komponen Provider',
            explanation: 'Membungkus cabang komponen yang boleh membaca shift kasir.',
            whyUsed: 'State hidup terkurung rapi di dalam Provider.',
          },
          {
            code: "  const [shift, setShift] = useState('Pagi');",
            syntaxFocus: 'State di dalam Provider',
            explanation: 'Mengelola nilai shift aktif saat ini.',
            whyUsed: 'Perubahan shift memicu pembaruan ke seluruh konsumen.',
          },
          {
            code: '  return <ShiftContext.Provider value={{ shift, setShift }}>{children}</ShiftContext.Provider>;',
            syntaxFocus: 'Menyiarkan value ke children',
            explanation: 'Seluruh komponen di dalam children dapat membaca shift.',
            whyUsed: 'Menghilangkan Prop Drilling.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup ShiftProvider',
            explanation: 'Akhir komponen pembungkus Context.',
            whyUsed: 'Dipasang di App.tsx atau layout utama.',
          },
          {
            code: 'export function useShift(): ShiftCtx {',
            syntaxFocus: 'Custom hook pembungkus useContext',
            explanation: 'Pintu baca resmi agar komponen tidak perlu mengimpor ShiftContext langsung.',
            whyUsed: 'Memungkinkan validasi guard di satu tempat.',
          },
          {
            code: '  const ctx = useContext(ShiftContext);',
            syntaxFocus: 'Membaca Context terdekat',
            explanation: 'Mengambil objek ShiftCtx dari Provider di atasnya.',
            whyUsed: 'Standar pembacaan Context React.',
          },
          {
            code: "  if (!ctx) throw new Error('useShift wajib dipakai di dalam ShiftProvider');",
            syntaxFocus: 'Guard di luar Provider',
            explanation: 'Langsung memberi pesan jelas bila programmer lupa memasang Provider.',
            whyUsed: 'Menghemat waktu debugging dan mempersempit tipe dari null.',
          },
          {
            code: '  return ctx;',
            syntaxFocus: 'Mengembalikan ctx aman',
            explanation: 'Di titik ini TypeScript yakin ctx tidak lagi null.',
            whyUsed: 'Tanpa tanda seru (!) dan tanpa any.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup useShift',
            explanation: 'Siap dipakai di navbar maupun halaman kasir.',
            whyUsed: 'Ergonomis dan aman.',
          },
          {
            code: 'interface PosStore { readonly shift: string; readonly count: number; readonly addOne: () => void; readonly setShift: (s: string) => void; }',
            syntaxFocus: 'Kontrak Zustand store',
            explanation: 'Menggabungkan data dan aksi pembaru dalam satu store bertipe.',
            whyUsed: 'Tidak perlu membuat pasangan Provider terpisah.',
          },
          {
            code: 'export const usePosStore = create<PosStore>()((set) => ({',
            syntaxFocus: 'create<PosStore>()(...) (pola currying Zustand v5)',
            explanation: 'Tanda kurung ganda ()() adalah pola currying TypeScript resmi di Zustand v5 agar inferensi tipe store dan middleware tetap akurat.',
            whyUsed: 'Menghilangkan boilerplate Context + reducer untuk store sederhana dengan dukungan tipe Zustand v5.',
          },
          {
            code: "  shift: 'Pagi', count: 0,",
            syntaxFocus: 'Nilai awal store',
            explanation: 'Data awal tersedia langsung saat pertama diakses.',
            whyUsed: 'Sederhana dan terprediksi.',
          },
          {
            code: '  addOne: () => set((s) => ({ count: s.count + 1 })),',
            syntaxFocus: 'Aksi immutabel Zustand',
            explanation: 'Zustand otomatis menggabungkan (shallow merge) properti count ke state lama.',
            whyUsed: 'Ringkas dan tidak memutasi objek lama.',
          },
          {
            code: '  setShift: (shift) => set({ shift }),',
            syntaxFocus: 'Pembaruan properti langsung',
            explanation: 'Hanya komponen yang memilih s.shift yang akan ikut render ulang.',
            whyUsed: 'Menghindari render ulang yang tidak perlu pada badge count.',
          },
          {
            code: '}));',
            syntaxFocus: 'Penutup store',
            explanation: 'Komponen cukup memanggil const count = usePosStore((s) => s.count).',
            whyUsed: 'Selektif dan mudah dibaca.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m4-ex1',
          title: 'Guard useContext di Luar Provider',
          instruction:
            'Lengkapi readContext(value) agar mengembalikan value jika tidak null; jika null, lempar Error dengan pesan "Provider belum dipasang". Tangkap errornya di blok pemanggil agar output cocok.',
          difficulty: 1,
          language: 'typescript',
          starterCode: `function readContext<T>(value: T | null): T {
  // TODO: lempar Error jika value === null
  return value as T;
}

console.log(readContext('Shift Pagi'));
try {
  console.log(readContext<string>(null));
} catch (err: unknown) {
  console.log(err instanceof Error ? err.message : 'ERROR');
}
`,
          expectedOutput: ['Shift Pagi', 'Provider belum dipasang'],
          hints: [
            'Tambahkan: if (value === null) { throw new Error("Provider belum dipasang"); }.',
            'Setelah guard itu, cukup return value; tanpa as T.',
          ],
          solution: `function readContext<T>(value: T | null): T {
  if (value === null) {
    throw new Error('Provider belum dipasang');
  }
  return value;
}

console.log(readContext('Shift Pagi'));
try {
  console.log(readContext<string>(null));
} catch (err: unknown) {
  console.log(err instanceof Error ? err.message : 'ERROR');
}
`,
        },
        {
          id: 'f12-m4-ex2',
          title: 'Mini Store Ala Zustand (getState, setState, subscribe)',
          instruction:
            'Lengkapi setState(updater) pada createMiniStore() agar menggabungkan perubahan ke state secara immutabel (spread) lalu memanggil setiap listener di daftar subscribers.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `interface PosState {
  readonly shift: string;
  readonly cartCount: number;
}

type Listener = () => void;

function createMiniStore(initial: PosState) {
  let state: PosState = initial;
  const listeners: Listener[] = [];

  function getState(): PosState {
    return state;
  }

  function setState(updater: (prev: PosState) => Partial<PosState>): void {
    // TODO: perbarui state dengan spread lalu beri tahu seluruh listener
  }

  function subscribe(listener: Listener): () => void {
    listeners.push(listener);
    return () => {
      const idx = listeners.indexOf(listener);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  return { getState, setState, subscribe };
}

const initialState: PosState = { shift: 'Pagi', cartCount: 0 };
const store = createMiniStore(initialState);
const beforeFirst = store.getState();
store.subscribe(() => {
  const s = store.getState();
  console.log(s.shift + ':' + s.cartCount);
});
store.setState((prev) => ({ cartCount: prev.cartCount + 1 }));
const afterFirst = store.getState();
store.setState(() => ({ shift: 'Sore' }));
const afterSecond = store.getState();
console.log(
  'immutable:' +
    (beforeFirst.shift === 'Pagi' &&
      beforeFirst.cartCount === 0 &&
      afterFirst !== beforeFirst &&
      afterFirst.shift === 'Pagi' &&
      afterFirst.cartCount === 1 &&
      afterSecond !== afterFirst)
);
`,
          expectedOutput: ['Pagi:1', 'Sore:1', 'immutable:true'],
          hints: [
            'Gabungkan objek: state = { ...state, ...updater(state) };',
            'Beri tahu listener: for (const fn of listeners) fn();',
          ],
          solution: `interface PosState {
  readonly shift: string;
  readonly cartCount: number;
}

type Listener = () => void;

function createMiniStore(initial: PosState) {
  let state: PosState = initial;
  const listeners: Listener[] = [];

  function getState(): PosState {
    return state;
  }

  function setState(updater: (prev: PosState) => Partial<PosState>): void {
    state = { ...state, ...updater(state) };
    for (const fn of listeners) {
      fn();
    }
  }

  function subscribe(listener: Listener): () => void {
    listeners.push(listener);
    return () => {
      const idx = listeners.indexOf(listener);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  return { getState, setState, subscribe };
}

const initialState: PosState = { shift: 'Pagi', cartCount: 0 };
const store = createMiniStore(initialState);
const beforeFirst = store.getState();
store.subscribe(() => {
  const s = store.getState();
  console.log(s.shift + ':' + s.cartCount);
});
store.setState((prev) => ({ cartCount: prev.cartCount + 1 }));
const afterFirst = store.getState();
store.setState(() => ({ shift: 'Sore' }));
const afterSecond = store.getState();
console.log(
  'immutable:' +
    (beforeFirst.shift === 'Pagi' &&
      beforeFirst.cartCount === 0 &&
      afterFirst !== beforeFirst &&
      afterFirst.shift === 'Pagi' &&
      afterFirst.cartCount === 1 &&
      afterSecond !== afterFirst)
);
`,
        },
        {
          id: 'f12-m4-ex3',
          title: 'Efisiensi Selector Zustand dengan Object.is',
          instruction:
            'Lengkapi subscribeSlice() agar listener hanya dipanggil jika nilai hasil selector(nextState) BERBEDA dari nilai sebelumnya menurut Object.is(). Saat hanya shift berubah, penghitung badge cartCount tidak boleh ikut naik.',
          difficulty: 3,
          language: 'typescript',
          starterCode: `interface PosState {
  readonly shift: string;
  readonly cartCount: number;
}

function createSelectorStore(initial: PosState) {
  let state: PosState = initial;
  const checks: Array<(next: PosState) => void> = [];

  function setState(partial: Partial<PosState>): void {
    state = { ...state, ...partial };
    for (const check of checks) check(state);
  }

  function subscribeSlice<T>(selector: (s: PosState) => T, onChange: (val: T) => void): void {
    let prev = selector(state);
    checks.push((next) => {
      const current = selector(next);
      // TODO: panggil onChange hanya jika !Object.is(prev, current)
    });
  }

  return { setState, subscribeSlice };
}

let badgeRenders = 0;
const store = createSelectorStore({ shift: 'Pagi', cartCount: 0 });
store.subscribeSlice((s) => s.cartCount, () => {
  badgeRenders++;
});

store.setState({ shift: 'Sore' });
store.setState({ shift: 'Malam' });
store.setState({ cartCount: 2 });
console.log(badgeRenders);
`,
          expectedOutput: ['1'],
          hints: [
            'Periksa if (!Object.is(prev, current)) { prev = current; onChange(current); }.',
          ],
          solution: `interface PosState {
  readonly shift: string;
  readonly cartCount: number;
}

function createSelectorStore(initial: PosState) {
  let state: PosState = initial;
  const checks: Array<(next: PosState) => void> = [];

  function setState(partial: Partial<PosState>): void {
    state = { ...state, ...partial };
    for (const check of checks) check(state);
  }

  function subscribeSlice<T>(selector: (s: PosState) => T, onChange: (val: T) => void): void {
    let prev = selector(state);
    checks.push((next) => {
      const current = selector(next);
      if (!Object.is(prev, current)) {
        prev = current;
        onChange(current);
      }
    });
  }

  return { setState, subscribeSlice };
}

let badgeRenders = 0;
const store = createSelectorStore({ shift: 'Pagi', cartCount: 0 });
store.subscribeSlice((s) => s.cartCount, () => {
  badgeRenders++;
});

store.setState({ shift: 'Sore' });
store.setState({ shift: 'Malam' });
store.setState({ cartCount: 2 });
console.log(badgeRenders);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Menaruh ketikan search cepat ke Context global di root',
          mistake: 'Setiap huruf yang diketik mengubah nilai Context dan memaksa seluruh header, tabel, dan footer render ulang bersamaan.',
          industryFix: 'Simpan state lokal di komponen yang memakainya, atau gunakan Zustand dengan selector spesifik.',
        },
        {
          title: 'Memilih seluruh objek store di Zustand: usePosStore()',
          mistake: 'Tanpa selector (s) => s.count, komponen akan ikut render ulang setiap ada perubahan apa pun di store.',
          industryFix: 'Selalu ambil irisan terkecil yang benar-benar dibutuhkan lewat fungsi selector.',
        },
      ],
    },

    // =========================================================================
    // 12.5 — React Router, Halaman Detail & 404
    // =========================================================================
    {
      id: 'f12-m5',
      code: '12.5',
      title: 'Routing Multi-Halaman (React Router, Detail Dinamis & 404)',
      summary:
        'Setelah ini kamu bisa merakit aplikasi kasir multi-halaman (/, /produk/:id, /tambah-produk, /riwayat, dan 404) memakai React Router tanpa reload putih.',
      estimatedMinutes: 140,
      paragraphs: [
        'Pada aplikasi kasir nyata, kita tidak menumpuk semua layar di satu halaman panjang. Kita memisahkannya menjadi Kasir (/), Detail Produk (/produk/:id), Tambah Produk (/tambah-produk), dan Riwayat Transaksi (/riwayat). Dengan Client-Side Routing (react-router-dom), URL browser berubah mulus memakai History API tanpa memuat ulang HTML dari server sehingga isi keranjang di memori React tetap utuh saat kasir berpindah halaman.',
        'Komponen kunci React Router terdiri dari: BrowserRouter sebagai pembungkus utama, Routes dan Route untuk memetakan alamat ke komponen halaman, Outlet untuk menampilkan isi halaman di dalam kerangka navigasi bersama (Shared Layout), Link/NavLink sebagai pengganti tag <a href> agar tidak memicu reload penuh, useParams() untuk membaca parameter dinamis seperti :id, dan useNavigate() untuk pindah halaman lewat kode (misalnya kembali ke / setelah form disimpan).',
        'Jangan pernah lupa rute catch-all path="*" di paling bawah daftar Route untuk menampilkan halaman 404 Not Found yang ramah beserta tombol kembali ke Kasir. Khusus untuk NavLink menuju halaman utama "/", tambahkan prop end agar tautan Kasir tidak ikut menyala aktif ketika pengguna sedang membuka /riwayat.',
      ],
      analogy:
        'React Router seperti peta lorong di sebuah gedung. Saat pelanggan berjalan dari loket Kasir ke ruang Riwayat, atap dan lampu gedung (Navbar & keranjang di memori) tetap menyala; hanya isi ruangan di dalam bingkai <Outlet /> yang berganti.',
      bullets: [
        'Selalu gunakan <Link> atau <NavLink> untuk navigasi internal agar state keranjang tidak hilang akibat reload.',
        'Tambahkan prop end pada <NavLink to="/" end> agar tidak aktif di semua halaman turunan.',
        'Baca parameter dinamis (:id) memakai hook useParams() di komponen halaman detail.',
        'Selalu sediakan <Route path="*" element={<NotFoundPage />} /> untuk alamat salah ketik.',
      ],
      dissectedCode: {
        title: 'Bedah Rute Multi-Halaman React Router & useParams()',
        language: 'tsx',
        caption: 'Kerangka routing dengan Shared Layout, rute dinamis /produk/:id, serta fallback 404.',
        lines: [
          {
            code: "import { BrowserRouter, NavLink, Outlet, Route, Routes, useParams } from 'react-router-dom';",
            syntaxFocus: 'Impor inti React Router',
            explanation: 'Seluruh blok pembangun navigasi client-side berasal dari react-router-dom.',
            whyUsed: 'Tidak memicu full page reload saat berpindah halaman.',
          },
          {
            code: 'function MainLayout() {',
            syntaxFocus: 'Shared Layout dengan Outlet',
            explanation: 'Menaruh navbar di atas dan area ganti halaman di <Outlet />.',
            whyUsed: 'Menghindari duplikasi navbar di setiap halaman.',
          },
          {
            code: '  return (<div><nav><NavLink to="/" end>Kasir</NavLink><NavLink to="/riwayat">Riwayat</NavLink></nav><main><Outlet /></main></div>);',
            syntaxFocus: 'NavLink end & Outlet',
            explanation: 'end memastikan Kasir hanya aktif di "/"; Outlet adalah slot isi rute anak.',
            whyUsed: 'Tampilan aktif navigasi selalu akurat.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup MainLayout',
            explanation: 'Siap menjadi wrapper Route induk.',
            whyUsed: 'Semua halaman berbagi header konsisten.',
          },
          {
            code: 'function ProductDetailPage() {',
            syntaxFocus: 'Halaman detail dinamis',
            explanation: 'Menampilkan satu produk berdasarkan id dari URL.',
            whyUsed: 'URL /produk/1 bisa langsung dibagikan atau dibuka ulang.',
          },
          {
            code: '  const { id } = useParams();',
            syntaxFocus: 'useParams()',
            explanation: 'Membaca potongan :id dari URL aktif sebagai string | undefined.',
            whyUsed: 'Menjadi acuan untuk mengambil GET /products/{id}.',
          },
          {
            code: '  return <h1>Detail Produk #{id}</h1>;',
            syntaxFocus: 'Menampilkan parameter URL',
            explanation: 'Merender id yang terbaca dari alamat browser.',
            whyUsed: 'Pola sama dipakai di halaman edit maupun detail transaksi.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup ProductDetailPage',
            explanation: 'Akhir komponen halaman detail.',
            whyUsed: 'Modular dan fokus.',
          },
          {
            code: 'export function AppRouter() {',
            syntaxFocus: 'Konfigurasi pohon Route',
            explanation: 'Memetakan seluruh alamat URL TokoKarsa ke halaman masing-masing.',
            whyUsed: 'Satu peta rute terpusat mudah diaudit.',
          },
          {
            code: '  return (',
            syntaxFocus: 'Return JSX router',
            explanation: 'Membungkus Routes di dalam BrowserRouter.',
            whyUsed: 'BrowserRouter menyinkronkan URL dengan History API.',
          },
          {
            code: '    <BrowserRouter><Routes>',
            syntaxFocus: 'BrowserRouter & Routes',
            explanation: 'Routes memilih satu rute paling cocok dari URL sekarang.',
            whyUsed: 'Mencegah dua halaman tampil bertumpuk.',
          },
          {
            code: '      <Route element={<MainLayout />}>',
            syntaxFocus: 'Layout Route induk',
            explanation: 'Semua rute di dalamnya otomatis dibungkus MainLayout.',
            whyUsed: 'Rapi tanpa membungkus manual tiap halaman.',
          },
          {
            code: '        <Route path="/" element={<p>Layar Kasir</p>} />',
            syntaxFocus: 'Rute utama "/"',
            explanation: 'Halaman default saat aplikasi pertama dibuka.',
            whyUsed: 'Langsung siap melayani transaksi.',
          },
          {
            code: '        <Route path="/produk/:id" element={<ProductDetailPage />} />',
            syntaxFocus: 'Rute dinamis :id',
            explanation: 'Menangkap pola seperti /produk/1 atau /produk/KPI-01.',
            whyUsed: 'Satu komponen melayani seluruh produk.',
          },
          {
            code: '        <Route path="/riwayat" element={<p>Riwayat Order</p>} />',
            syntaxFocus: 'Rute statis sekunder',
            explanation: 'Menampilkan daftar pesanan yang telah tersimpan.',
            whyUsed: 'Memisahkan halaman transaksi dan arsip.',
          },
          {
            code: '        <Route path="*" element={<p>404 Halaman Tidak Ditemukan</p>} />',
            syntaxFocus: 'Rute catch-all 404',
            explanation: 'Menangkap semua URL yang tidak cocok dengan rute di atasnya.',
            whyUsed: 'Pengguna selalu mendapat jalan pulang, bukan layar putih kosong.',
          },
          {
            code: '      </Route>',
            syntaxFocus: 'Penutup Layout Route',
            explanation: 'Mengakhiri daftar rute ber-navbar.',
            whyUsed: 'Struktur pohon jelas.',
          },
          {
            code: '    </Routes></BrowserRouter>',
            syntaxFocus: 'Penutup router',
            explanation: 'Mengakhiri konfigurasi React Router.',
            whyUsed: 'Seluruh navigasi kini berjalan instan di browser.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return',
            explanation: 'Menutup ekspresi JSX.',
            whyUsed: 'Sintaks valid.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup AppRouter',
            explanation: 'Siap diekspor ke main.tsx atau App.tsx.',
            whyUsed: 'Bersih dan terorganisasi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m5-ex1',
          title: 'Pencocokan Rute Statis & Fallback 404',
          instruction:
            'Lengkapi matchStaticRoute(pathname) agar memetakan "/" → "CashierPage", "/tambah-produk" → "AddProductPage", "/riwayat" → "HistoryPage", dan semua path lain → "NotFoundPage".',
          difficulty: 1,
          language: 'typescript',
          starterCode: `function matchStaticRoute(pathname: string): string {
  // TODO: petakan rute statis dan fallback 404
  return 'CashierPage';
}

console.log(matchStaticRoute('/'));
console.log(matchStaticRoute('/tambah-produk'));
console.log(matchStaticRoute('/riwayat'));
console.log(matchStaticRoute('/tidak-ada'));
`,
          expectedOutput: ['CashierPage', 'AddProductPage', 'HistoryPage', 'NotFoundPage'],
          hints: [
            'Gunakan switch (pathname) atau objek Record<string, string> dengan fallback "NotFoundPage".',
          ],
          solution: `function matchStaticRoute(pathname: string): string {
  switch (pathname) {
    case '/':
      return 'CashierPage';
    case '/tambah-produk':
      return 'AddProductPage';
    case '/riwayat':
      return 'HistoryPage';
    default:
      return 'NotFoundPage';
  }
}

console.log(matchStaticRoute('/'));
console.log(matchStaticRoute('/tambah-produk'));
console.log(matchStaticRoute('/riwayat'));
console.log(matchStaticRoute('/tidak-ada'));
`,
        },
        {
          id: 'f12-m5-ex2',
          title: 'Ekstraktor Parameter Dinamis (/produk/:id)',
          instruction:
            'Lengkapi matchDynamicRoute(pattern, pathname) agar mencocokkan segmen URL dan mengambil nilai parameter berawalan ":" (seperti :id). Jika jumlah segmen atau teks statis tidak cocok, kembalikan matched: false.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `interface RouteMatch {
  readonly matched: boolean;
  readonly id: string | null;
}

function matchDynamicRoute(pattern: string, pathname: string): RouteMatch {
  const patParts = pattern.split('/');
  const pathParts = pathname.split('/');
  // TODO: bandingkan panjang segmen & ekstrak parameter ":id"
  return { matched: false, id: null };
}

console.log(matchDynamicRoute('/produk/:id', '/produk/KPI-01'));
console.log(matchDynamicRoute('/produk/:id', '/produk/42'));
console.log(matchDynamicRoute('/produk/:id', '/riwayat/42'));
console.log(matchDynamicRoute('/produk/:id', '/produk/1/ubah'));
`,
          expectedOutput: [
            '{"matched":true,"id":"KPI-01"}',
            '{"matched":true,"id":"42"}',
            '{"matched":false,"id":null}',
            '{"matched":false,"id":null}',
          ],
          hints: [
            'Jika patParts.length !== pathParts.length, langsung kembalikan { matched: false, id: null }.',
            'Lakukan loop setiap segmen: jika patParts[i].startsWith(":"), simpan extractedId = pathParts[i]; jika bukan, pastikan patParts[i] === pathParts[i].',
          ],
          solution: `interface RouteMatch {
  readonly matched: boolean;
  readonly id: string | null;
}

function matchDynamicRoute(pattern: string, pathname: string): RouteMatch {
  const patParts = pattern.split('/');
  const pathParts = pathname.split('/');
  if (patParts.length !== pathParts.length) {
    return { matched: false, id: null };
  }
  let id: string | null = null;
  for (let i = 0; i < patParts.length; i++) {
    if (patParts[i].startsWith(':')) {
      if (!pathParts[i]) return { matched: false, id: null };
      id = pathParts[i];
    } else if (patParts[i] !== pathParts[i]) {
      return { matched: false, id: null };
    }
  }
  return { matched: true, id };
}

console.log(matchDynamicRoute('/produk/:id', '/produk/KPI-01'));
console.log(matchDynamicRoute('/produk/:id', '/produk/42'));
console.log(matchDynamicRoute('/produk/:id', '/riwayat/42'));
console.log(matchDynamicRoute('/produk/:id', '/produk/1/ubah'));
`,
        },
        {
          id: 'f12-m5-ex3',
          title: 'Logika NavLink Aktif dengan Prop end',
          instruction:
            'Lengkapi isNavActive(targetPath, currentPath, end). Saat end bernilai true, path harus sama persis. Saat end bernilai false, currentPath yang diawali targetPath + "/" juga dianggap aktif.',
          difficulty: 3,
          language: 'typescript',
          starterCode: `function isNavActive(targetPath: string, currentPath: string, end: boolean): boolean {
  // TODO: implementasikan logika NavLink aktif dengan opsi end
  return false;
}

console.log(isNavActive('/', '/', true));
console.log(isNavActive('/', '/riwayat', true));
console.log(isNavActive('/produk', '/produk/1', false));
console.log(isNavActive('/produk', '/produk-lama', false));
`,
          expectedOutput: ['true', 'false', 'true', 'false'],
          hints: [
            'Jika end === true, cukup kembalikan currentPath === targetPath.',
            'Jika end === false, kembalikan currentPath === targetPath || currentPath.startsWith(targetPath + "/").',
          ],
          solution: `function isNavActive(targetPath: string, currentPath: string, end: boolean): boolean {
  if (end) {
    return currentPath === targetPath;
  }
  return currentPath === targetPath || currentPath.startsWith(targetPath + '/');
}

console.log(isNavActive('/', '/', true));
console.log(isNavActive('/', '/riwayat', true));
console.log(isNavActive('/produk', '/produk/1', false));
console.log(isNavActive('/produk', '/produk-lama', false));
`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai <a href="/riwayat"> biasa untuk link internal',
          mistake: 'Browser memuat ulang seluruh halaman sehingga state keranjang dan konteks React langsung hilang.',
          industryFix: 'Selalu pakai <Link to="/riwayat"> atau <NavLink to="/riwayat"> dari React Router.',
        },
        {
          title: 'Lupa menambahkan prop end pada <NavLink to="/">',
          mistake: 'Karena setiap URL diawali "/", menu Kasir akan selalu menyala aktif di semua halaman.',
          industryFix: 'Pasang prop end pada NavLink root agar hanya aktif ketika path tepat "/".',
        },
      ],
    },

    // =========================================================================
    // 12.6 — 4 Kondisi UI & Anti Double-Submit
    // =========================================================================
    {
      id: 'f12-m6',
      code: '12.6',
      title: '4 Kondisi UI Produksi & Penguncian Anti Double-Submit',
      summary:
        'Setelah ini kamu bisa merancang 4 wajah layar wajib saat terhubung ke API (loading, error + Retry, empty, success) dan mengunci tombol mutasi agar klik ganda tidak mengirim pesanan dua kali.',
      estimatedMinutes: 135,
      paragraphs: [
        'Salah satu ciri demo buatan pemula adalah "Happy Path Bias": layar hanya tampak bagus saat API super cepat dan data selalu ada. Di toko sungguhan dengan Wi-Fi melambat, setiap layar yang membaca API wajib merancang 4 kondisi UI secara eksplisit: (1) Loading State (indikator memuat), (2) Error State (pesan manusiawi + tombol Coba Lagi), (3) Empty State (penjelasan ramah saat hasil kosong), dan (4) Success State (data siap pakai).',
        'Masalah paling mahal pada tombol aksi seperti "Bayar Sekarang" adalah Double-Submit. Ketika jaringan tertunda 2 detik, kasir panik dan menekan tombol dua kali berturut-turut. Tanpa penguncian state isSubmitting, browser akan mengirim dua request POST /orders terpisah sehingga tercatat dua pesanan kembar.',
        'Pertahanan wajib di sisi frontend (sebelum nanti diperkuat lagi di backend pada Blok D): (1) pasang guard di baris pertama fungsi (if (isSubmitting || items.length === 0) return;), (2) langsung setIsSubmitting(true) dan bersihkan error lama, (3) nonaktifkan tombol dengan disabled={isSubmitting} dan ganti teks menjadi "Memproses...", serta (4) WAJIB kembalikan setIsSubmitting(false) di dalam blok finally agar tombol tidak membeku selamanya saat jaringan gagal.',
      ],
      analogy:
        'Tombol Bayar anti double-submit seperti kunci otomatis pintu ATM saat sedang menghitung uang: sebelum transaksi selesai atau gagal, slot tidak menerima kartu kedua agar uang tidak terpotong dua kali.',
      bullets: [
        'Selalu tangani 4 kondisi UI: loading, error (dengan tombol Coba Lagi), empty, dan success.',
        'Gunakan Discriminated Union status alih-alih 3 boolean terpisah yang bisa saling bertabrakan.',
        'Pasang guard if (isSubmitting) return; di awal handler sekaligus atribut disabled={isSubmitting} pada tombol.',
        'Selalu buka kunci setIsSubmitting(false) di blok finally, bukan hanya di akhir try.',
      ],
      dissectedCode: {
        title: 'Bedah Handler Checkout Anti Double-Submit (try / catch / finally)',
        language: 'tsx',
        caption: 'Hanya kosongkan keranjang setelah API benar-benar membalas sukses; selalu lepas kunci di finally.',
        lines: [
          {
            code: "import { useState } from 'react';",
            syntaxFocus: 'Impor useState',
            explanation: 'Dipakai untuk flag pengunci submit dan pesan error.',
            whyUsed: 'Mencegah klik ganda dan menampilkan error jujur ke kasir.',
          },
          {
            code: 'interface OrderItem { readonly sku: string; readonly qty: number; }',
            syntaxFocus: 'Tipe item pesanan',
            explanation: 'Data ringkas yang dikirim saat checkout.',
            whyUsed: 'Struktur kontrak rapi tanpa any.',
          },
          {
            code: 'export function CheckoutButton({ items, onDone }: { items: readonly OrderItem[]; onDone: () => void }) {',
            syntaxFocus: 'Komponen tombol mutasi',
            explanation: 'Memisahkan logika kunci tombol checkout agar mudah dipahami.',
            whyUsed: 'Pola yang sama dipakai untuk tombol Simpan maupun Hapus.',
          },
          {
            code: '  const [isSubmitting, setIsSubmitting] = useState(false);',
            syntaxFocus: 'State pengunci mutasi',
            explanation: 'Bernilai true selama request POST masih berlangsung.',
            whyUsed: 'Mengunci tombol dan menolak panggilan beruntun.',
          },
          {
            code: '  const [errorMsg, setErrorMsg] = useState<string | null>(null);',
            syntaxFocus: 'State error eksplisit',
            explanation: 'Menampilkan alasan gagal langsung di dekat tombol Bayar.',
            whyUsed: 'Kasir langsung tahu apakah harus mengulang atau cek koneksi.',
          },
          {
            code: '  async function handleCheckout(): Promise<void> {',
            syntaxFocus: 'Fungsi async checkout',
            explanation: 'Menangani seluruh siklus hidup request pembayaran.',
            whyUsed: 'Dihubungkan ke klik tombol.',
          },
          {
            code: '    if (isSubmitting || items.length === 0) return;',
            syntaxFocus: 'Guard ganda di awal fungsi',
            explanation: 'Mencegah request kedua walau terpanggil cepat sebelum DOM sempat re-render.',
            whyUsed: 'Lapisan pengaman pertama.',
          },
          {
            code: '    setIsSubmitting(true); setErrorMsg(null);',
            syntaxFocus: 'Kunci tombol & bersihkan error lama',
            explanation: 'Menonaktifkan tombol segera dan menghapus pesan kegagalan sebelumnya.',
            whyUsed: 'Umpan balik instan ke kasir.',
          },
          {
            code: '    try {',
            syntaxFocus: 'Blok try/catch/finally',
            explanation: 'Membungkus request jaringan yang dapat gagal kapan saja.',
            whyUsed: 'Menjamin UI bisa pulih mulus.',
          },
          {
            code: "      const res = await fetch('http://localhost:4000/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items }) });",
            syntaxFocus: 'POST JSON ke API tiruan',
            explanation: 'Mengirim daftar barang pesanan ke json-server.',
            whyUsed: 'Simulasi alur simpan transaksi nyata.',
          },
          {
            code: "      if (!res.ok) throw new Error('Pesanan ditolak server (' + res.status + ')');",
            syntaxFocus: 'Guard status HTTP',
            explanation: 'Melempar error jelas jika server mengembalikan kode gagal.',
            whyUsed: 'Agar keranjang tidak ikut terhapus saat request gagal.',
          },
          {
            code: '      onDone();',
            syntaxFocus: 'Reset hanya setelah sukses',
            explanation: 'Mengosongkan keranjang dan menampilkan notifikasi sukses.',
            whyUsed: 'Keranjang aman bila koneksi tiba-tiba terputus.',
          },
          {
            code: '    } catch (err: unknown) {',
            syntaxFocus: 'Tangkap error bertipe unknown',
            explanation: 'Menjaga penanganan error tetap type-safe.',
            whyUsed: 'Tanpa any dan tanpa menelan error diam-diam.',
          },
          {
            code: "      setErrorMsg(err instanceof Error ? err.message : 'Koneksi gagal.');",
            syntaxFocus: 'Narrowing instanceof Error',
            explanation: 'Menampilkan pesan error yang dapat dibaca manusia.',
            whyUsed: 'Membantu kasir mengambil tindakan berikutnya.',
          },
          {
            code: '    } finally {',
            syntaxFocus: 'Blok finally (WAJIB)',
            explanation: 'Selalu dijalankan baik sukses maupun error.',
            whyUsed: 'Mencegah tombol mati selamanya.',
          },
          {
            code: '      setIsSubmitting(false);',
            syntaxFocus: 'Buka kunci tombol',
            explanation: 'Mengembalikan tombol ke kondisi siap digunakan.',
            whyUsed: 'Kasir bisa langsung klik Coba Lagi bila gagal.',
          },
          {
            code: '    }',
            syntaxFocus: 'Penutup finally',
            explanation: 'Mengakhiri siklus mutasi aman.',
            whyUsed: 'Rapi dan bebas kebocoran state.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup handleCheckout',
            explanation: 'Akhir handler.',
            whyUsed: 'Siap dipasangkan ke JSX.',
          },
          {
            code: "  return (<div><button type=\"button\" disabled={isSubmitting} onClick={() => void handleCheckout()}>{isSubmitting ? 'Memproses...' : 'Bayar Sekarang'}</button>{errorMsg && <p role=\"alert\">{errorMsg}</p>}</div>);",
            syntaxFocus: 'Atribut disabled & role="alert"',
            explanation: 'Mengunci tombol secara visual dan memberi pengumuman aksesibel saat error.',
            whyUsed: 'Lapisan pengaman visual + ramah pembaca layar.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup komponen',
            explanation: 'Akhir CheckoutButton.',
            whyUsed: 'Dapat dipakai ulang di seluruh layar transaksi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m6-ex1',
          title: 'State Machine 4 Kondisi UI Katalog',
          instruction:
            'Lengkapi resolveCatalogView(status, itemsCount, errorMsg) agar mengembalikan tepat salah satu dari 4 kondisi: "loading", "error", "empty", atau "success".',
          difficulty: 1,
          language: 'typescript',
          starterCode: `type FetchStatus = 'loading' | 'error' | 'success';
type ViewState = 'loading' | 'error' | 'empty' | 'success';

function resolveCatalogView(
  status: FetchStatus,
  itemsCount: number,
  errorMsg: string | null
): ViewState {
  // TODO: petakan ke 4 kondisi UI secara berurutan
  return 'loading';
}

console.log(resolveCatalogView('loading', 0, null));
console.log(resolveCatalogView('error', 0, 'Timeout'));
console.log(resolveCatalogView('success', 0, null));
console.log(resolveCatalogView('success', 4, null));
`,
          expectedOutput: ['loading', 'error', 'empty', 'success'],
          hints: [
            'Periksa status === "loading", lalu status === "error" || errorMsg !== null.',
            'Jika status sukses tetapi itemsCount === 0, kembalikan "empty"; selain itu "success".',
          ],
          solution: `type FetchStatus = 'loading' | 'error' | 'success';
type ViewState = 'loading' | 'error' | 'empty' | 'success';

function resolveCatalogView(
  status: FetchStatus,
  itemsCount: number,
  errorMsg: string | null
): ViewState {
  if (status === 'loading') return 'loading';
  if (status === 'error' || errorMsg !== null) return 'error';
  if (itemsCount === 0) return 'empty';
  return 'success';
}

console.log(resolveCatalogView('loading', 0, null));
console.log(resolveCatalogView('error', 0, 'Timeout'));
console.log(resolveCatalogView('success', 0, null));
console.log(resolveCatalogView('success', 4, null));
`,
        },
        {
          id: 'f12-m6-ex2',
          title: 'Guard Anti Double-Submit Async',
          instruction:
            "Lengkapi submit() pada createCheckoutGuard() agar langsung mengembalikan 'BLOCKED' ketika isSubmitting masih true, mengunci isSubmitting = true sebelum await, dan membuka kembali isSubmitting = false di blok finally (termasuk saat sendOrder melempar error).",
          difficulty: 2,
          language: 'typescript',
          starterCode: `function createCheckoutGuard(sendOrder: () => Promise<void>) {
  let isSubmitting = false;
  let sentCount = 0;

  async function submit(): Promise<string> {
    // TODO: cegah double-submit dengan isSubmitting & try/finally
    sentCount++;
    await sendOrder();
    return 'OK';
  }

  return {
    getSentCount: () => sentCount,
    isBusy: () => isSubmitting,
    submit,
  };
}

const guard = createCheckoutGuard(
  () => new Promise<void>((resolve) => setTimeout(resolve, 25))
);
const [r1, r2] = await Promise.all([guard.submit(), guard.submit()]);
console.log(r1, r2, guard.getSentCount(), guard.isBusy());

const failGuard = createCheckoutGuard(async () => {
  throw new Error('Server sibuk');
});
try {
  await failGuard.submit();
} catch {
  // Error dari sendOrder memang diharapkan terjadi
}
console.log('afterErrorBusy:' + failGuard.isBusy());
`,
          expectedOutput: ['OK BLOCKED 1 false', 'afterErrorBusy:false'],
          hints: [
            'Di baris pertama submit(), tambahkan: if (isSubmitting) return "BLOCKED";',
            'Set isSubmitting = true sebelum try, dan set isSubmitting = false di blok finally.',
          ],
          solution: `function createCheckoutGuard(sendOrder: () => Promise<void>) {
  let isSubmitting = false;
  let sentCount = 0;

  async function submit(): Promise<string> {
    if (isSubmitting) return 'BLOCKED';
    isSubmitting = true;
    try {
      sentCount++;
      await sendOrder();
      return 'OK';
    } finally {
      isSubmitting = false;
    }
  }

  return {
    getSentCount: () => sentCount,
    isBusy: () => isSubmitting,
    submit,
  };
}

const guard = createCheckoutGuard(
  () => new Promise<void>((resolve) => setTimeout(resolve, 25))
);
const [r1, r2] = await Promise.all([guard.submit(), guard.submit()]);
console.log(r1, r2, guard.getSentCount(), guard.isBusy());

const failGuard = createCheckoutGuard(async () => {
  throw new Error('Server sibuk');
});
try {
  await failGuard.submit();
} catch {
  // Error dari sendOrder memang diharapkan terjadi
}
console.log('afterErrorBusy:' + failGuard.isBusy());
`,
        },
        {
          id: 'f12-m6-ex3',
          title: 'Pulih dari Error lewat Blok finally & Coba Lagi',
          instruction:
            "Percobaan pertama gagal karena jaringan terputus, percobaan kedua berhasil. Lengkapi submit() memakai try / catch / finally agar saat gagal mengembalikan 'ERROR:' + err.message (atau 'ERROR:UNKNOWN' bila bukan Error), membuka kembali isSubmitting = false di blok finally, sehingga percobaan kedua sukses mengembalikan 'LUNAS'.",
          difficulty: 3,
          language: 'typescript',
          starterCode: `let attempt = 0;
let isSubmitting = false;

async function fakeApi(): Promise<string> {
  attempt++;
  if (attempt === 1) throw new Error('Jaringan putus');
  return 'LUNAS';
}

async function submit(): Promise<string> {
  if (isSubmitting) return 'BLOCKED';
  isSubmitting = true;
  // TODO: bungkus pemanggilan fakeApi() dengan try/catch/finally
  // Untuk sementara return 'BELUM' agar starter tidak crash
  return 'BELUM';
}

console.log(await submit(), isSubmitting);
console.log(await submit(), isSubmitting);
`,
          expectedOutput: ['ERROR:Jaringan putus false', 'LUNAS false'],
          hints: [
            'Di catch (err: unknown), kembalikan "ERROR:" + (err instanceof Error ? err.message : "UNKNOWN").',
            'Pastikan isSubmitting = false ditaruh di dalam blok finally.',
          ],
          solution: `let attempt = 0;
let isSubmitting = false;

async function fakeApi(): Promise<string> {
  attempt++;
  if (attempt === 1) throw new Error('Jaringan putus');
  return 'LUNAS';
}

async function submit(): Promise<string> {
  if (isSubmitting) return 'BLOCKED';
  isSubmitting = true;
  try {
    return await fakeApi();
  } catch (err: unknown) {
    return 'ERROR:' + (err instanceof Error ? err.message : 'UNKNOWN');
  } finally {
    isSubmitting = false;
  }
}

console.log(await submit(), isSubmitting);
console.log(await submit(), isSubmitting);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Menaruh setIsSubmitting(false) hanya di dalam try',
          mistake: 'Saat request gagal dan melompat ke catch, tombol tetap mati selamanya sampai kasir me-refresh halaman dan kehilangan keranjang.',
          industryFix: 'Selalu lepaskan flag submitting di blok finally.',
        },
        {
          title: 'Menghapus keranjang sebelum menerima respons sukses dari server',
          mistake: 'Bila koneksi terputus, kasir terpaksa memindai ulang 15 barang belanjaan pelanggan dari nol.',
          industryFix: 'Kosongkan keranjang hanya setelah res.ok bernilai true.',
        },
      ],
    },

    // =========================================================================
    // 12.7 — Form Serius dengan react-hook-form & Validasi
    // =========================================================================
    {
      id: 'f12-m7',
      code: '12.7',
      title: 'Form Serius dengan react-hook-form & Validasi',
      summary:
        'Setelah ini kamu bisa membangun form tambah produk bertipe ketat memakai react-hook-form (useForm, register, handleSubmit, formState.errors, reset) yang rapi, minim re-render, dan mudah diakses.',
      estimatedMinutes: 140,
      paragraphs: [
        'Di F11 kita memakai Controlled Form dengan useState untuk satu kotak pencarian atau satu input uang tunai. Pola itu sangat nyaman untuk 1–2 kolom. Namun pada Form Tambah Produk dengan 6–8 kolom (SKU, nama, harga, stok, kategori, catatan), membuat 8 useState terpisah plus validasi manual di setiap ketikan menjadi bertele-tele dan memicu re-render satu formulir penuh di setiap tombol keyboard.',
        'Library react-hook-form menyelesaikan masalah tersebut dengan mendaftarkan input memakai ref secara ringan di balik layar. Kamu cukup memanggil useForm<ProductFormValues>({ defaultValues }), menempelkan {...register("sku", { required, pattern })} ke setiap input, lalu membungkus handler kirim dengan handleSubmit(onValid). Validasi berjalan otomatis dan pesan error rapi tersedia di formState.errors.',
        'Jangan lupa aspek pengalaman pengguna dan aksesibilitas: pakai valueAsNumber: true pada input angka, pasang aria-invalid={Boolean(errors.sku)} untuk pembaca layar, tampilkan pesan error spesifik tepat di bawah kolom yang salah, dan panggil reset() hanya setelah penyimpanan berhasil.',
      ],
      analogy:
        'Controlled Form dengan banyak useState seperti petugas yang memfoto ulang seluruh rak formulir setiap kali kamu menulis satu huruf. react-hook-form membiarkanmu menulis dengan bebas di kolomnya lalu memeriksa seluruh berkas sekaligus saat kamu menekan Simpan.',
      bullets: [
        'Gunakan useForm<T>({ defaultValues }) agar semua field bertipe ketat sejak awal.',
        'Pasang valueAsNumber: true untuk input angka supaya nilai yang diterima onValid bertipe number.',
        'handleSubmit(onValid) hanya memanggil onValid bila seluruh aturan validasi lolos.',
        'Panggil reset() sesudah submit sukses dan tampilkan formState.errors tepat di bawah tiap kolom.',
      ],
      dissectedCode: {
        title: 'Bedah Form Tambah Produk dengan react-hook-form',
        language: 'tsx',
        caption: 'Form siap pakai untuk mengirim produk baru ke API tiruan POST /products.',
        lines: [
          {
            code: "import { useState } from 'react';",
            syntaxFocus: 'Impor useState',
            explanation: 'Dipakai untuk menyimpan pesan kegagalan jaringan atau server.',
            whyUsed: 'Agar layar tetap informatif saat API tiruan mati.',
          },
          {
            code: "import { useForm } from 'react-hook-form';",
            syntaxFocus: 'Impor useForm',
            explanation: 'Hook utama react-hook-form untuk mengelola registrasi, validasi, dan status submit.',
            whyUsed: 'Mengurangi boilerplate 6–8 useState terpisah.',
          },
          {
            code: 'interface ProductFormValues { readonly sku: string; readonly name: string; readonly price: number; readonly stock: number; }',
            syntaxFocus: 'Kontrak nilai form',
            explanation: 'Menentukan nama field dan tipe data keluaran form.',
            whyUsed: 'Kesalahan nama field di register() langsung tertangkap TypeScript.',
          },
          {
            code: 'export function AddProductForm({ onSaved }: { onSaved: () => void }) {',
            syntaxFocus: 'Komponen form tambah produk',
            explanation: 'Menerima callback onSaved untuk navigasi atau notifikasi setelah tersimpan.',
            whyUsed: 'Komponen tetap modular.',
          },
          {
            code: '  const [serverError, setServerError] = useState<string | null>(null);',
            syntaxFocus: 'State error server/jaringan',
            explanation: 'Menampilkan pesan ramah bila API mati atau mengembalikan status gagal.',
            whyUsed: 'Mencegah kegagalan diam-diam maupun Unhandled Promise Rejection.',
          },
          {
            code: '  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProductFormValues>({',
            syntaxFocus: 'Destructuring hasil useForm',
            explanation: 'Mengambil register untuk input, handleSubmit untuk form, reset untuk mengosongkan, serta errors & isSubmitting.',
            whyUsed: 'Semua alat form tersedia rapi dalam satu panggilan hook.',
          },
          {
            code: "    defaultValues: { sku: '', name: '', price: 1000, stock: 0 },",
            syntaxFocus: 'defaultValues bertipe',
            explanation: 'Memberi nilai awal jelas untuk semua field.',
            whyUsed: 'Mencegah nilai undefined dan memudahkan fungsi reset().',
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup opsi useForm',
            explanation: 'Mengakhiri inisialisasi form.',
            whyUsed: 'Siap dihubungkan ke JSX.',
          },
          {
            code: '  async function onValid(values: ProductFormValues): Promise<void> {',
            syntaxFocus: 'Callback saat seluruh validasi lolos',
            explanation: 'Otomatis menerima data yang sudah lolos semua aturan register.',
            whyUsed: 'Tidak perlu menulis ulang if validasi panjang di awal submit.',
          },
          {
            code: '    setServerError(null);',
            syntaxFocus: 'Bersihkan error lama',
            explanation: 'Menghapus pesan kegagalan sebelumnya sebelum mengirim ulang.',
            whyUsed: 'Status layar selalu mencerminkan percobaan terbaru.',
          },
          {
            code: '    try {',
            syntaxFocus: 'Blok try/catch jaringan',
            explanation: 'Membungkus fetch agar saat json-server mati tidak terjadi Unhandled Promise Rejection.',
            whyUsed: 'Aplikasi tetap terkendali dan menampilkan pesan error ramah.',
          },
          {
            code: "      const res = await fetch('http://localhost:4000/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });",
            syntaxFocus: 'Kirim data produk baru',
            explanation: 'Menyimpan produk ke API tiruan json-server.',
            whyUsed: 'Data langsung tersedia di katalog kasir.',
          },
          {
            code: "      if (!res.ok) { setServerError('Gagal menyimpan produk (HTTP ' + res.status + ')'); return; }",
            syntaxFocus: 'Guard res.ok',
            explanation: 'Memastikan form tidak di-reset bila server gagal menyimpan.',
            whyUsed: 'Data ketikan admin tetap aman.',
          },
          {
            code: '      reset(); onSaved();',
            syntaxFocus: 'Reset & callback sukses',
            explanation: 'Mengembalikan form ke defaultValues setelah tersimpan.',
            whyUsed: 'Siap dipakai untuk input barang berikutnya.',
          },
          {
            code: '    } catch (err: unknown) {',
            syntaxFocus: 'Catch bertipe unknown',
            explanation: 'Menangkap putusnya koneksi jaringan dengan aman tanpa memakai any.',
            whyUsed: 'Sesuai standar TypeScript ketat.',
          },
          {
            code: "      setServerError(err instanceof Error ? err.message : 'Gagal terhubung ke API tiruan.');",
            syntaxFocus: 'Simpan pesan error jaringan',
            explanation: 'Menampilkan alasan gagal langsung di atas tombol Simpan.',
            whyUsed: 'Admin tahu harus menyalakan server API atau mencoba ulang.',
          },
          {
            code: '    }',
            syntaxFocus: 'Penutup try/catch',
            explanation: 'Mengakhiri blok pengaman request.',
            whyUsed: 'Tidak ada error async yang bocor tanpa tertangkap.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup onValid',
            explanation: 'Akhir handler simpan.',
            whyUsed: 'Terhubung aman ke handleSubmit.',
          },
          {
            code: '  return (',
            syntaxFocus: 'Return JSX formulir',
            explanation: 'Merender input dengan registrasi dan pesan error aksesibel.',
            whyUsed: 'Menggunakan handleSubmit pada event onSubmit.',
          },
          {
            code: '    <form onSubmit={handleSubmit(onValid)} noValidate>',
            syntaxFocus: 'handleSubmit & noValidate',
            explanation: 'noValidate menonaktifkan balon error bawaan browser agar pesan kustom konsisten.',
            whyUsed: 'Tampilan validasi seragam di semua browser.',
          },
          {
            code: "      <input aria-invalid={Boolean(errors.sku)} {...register('sku', { required: 'SKU wajib diisi', pattern: { value: /^[A-Z]{3}-\\d{2}$/, message: 'Format harus ABC-01' } })} />",
            syntaxFocus: 'register dengan required & pattern',
            explanation: 'Memvalidasi SKU wajib diisi dan berpola 3 huruf kapital + tanda hubung + 2 digit.',
            whyUsed: 'Mencegah kode barang sembarangan masuk ke katalog.',
          },
          {
            code: '      {errors.sku && <p role="alert">{errors.sku.message}</p>}',
            syntaxFocus: 'Pesan error spesifik',
            explanation: 'Menampilkan pesan error hanya saat kolom sku gagal validasi.',
            whyUsed: 'Membantu admin memperbaiki kesalahan seketika.',
          },
          {
            code: "      <input type=\"number\" aria-invalid={Boolean(errors.price)} {...register('price', { required: 'Harga wajib diisi', valueAsNumber: true, validate: (v) => !Number.isNaN(v) || 'Harga harus berupa angka valid', min: { value: 100, message: 'Harga minimal Rp 100' } })} />",
            syntaxFocus: 'valueAsNumber + required + validate anti-NaN',
            explanation: 'Saat kotak angka dikosongkan, valueAsNumber menghasilkan NaN yang bisa lolos min; guard !Number.isNaN(v) memblokirnya sebelum terkirim sebagai null.',
            whyUsed: 'Mencegah data harga null membuat halaman kasir crash.',
          },
          {
            code: "      <input type=\"number\" aria-invalid={Boolean(errors.stock)} {...register('stock', { required: 'Stok wajib diisi', valueAsNumber: true, validate: (v) => !Number.isNaN(v) || 'Stok harus berupa angka valid', min: { value: 0, message: 'Stok tidak boleh negatif' } })} />",
            syntaxFocus: 'Validasi stok anti-NaN',
            explanation: 'Memastikan stok wajib terisi angka valid dan tidak boleh negatif.',
            whyUsed: 'Menjaga konsistensi batas stok di keranjang kasir.',
          },
          {
            code: '      {serverError && <p role="alert">{serverError}</p>}',
            syntaxFocus: 'Tampilkan error jaringan/server',
            explanation: 'Muncul saat json-server mati atau menolak request POST.',
            whyUsed: 'Pengguna mendapat umpan balik jelas alih-alih form tampak diam.',
          },
          {
            code: "      <button type=\"submit\" disabled={isSubmitting}>{isSubmitting ? 'Menyimpan...' : 'Simpan Produk'}</button>",
            syntaxFocus: 'Tombol submit terkunci otomatis',
            explanation: 'Memanfaatkan isSubmitting bawaan react-hook-form untuk anti double-submit.',
            whyUsed: 'Integrasi langsung tanpa state boolean tambahan.',
          },
          {
            code: '    </form>',
            syntaxFocus: 'Penutup form',
            explanation: 'Akhir elemen formulir.',
            whyUsed: 'Aksesibel dan responsif.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return',
            explanation: 'Menutup JSX.',
            whyUsed: 'Sintaks valid.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup AddProductForm',
            explanation: 'Siap dipakai di halaman /tambah-produk.',
            whyUsed: 'Ringkas dan bebas re-render berlebih.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m7-ex1',
          title: 'Validator Satu Kolom (required & minLength)',
          instruction:
            'Lengkapi validateField(value, minLen) agar mengembalikan "Wajib diisi" bila string kosong setelah trim, "Minimal " + minLen + " karakter" bila terlalu pendek, dan null bila valid.',
          difficulty: 1,
          language: 'typescript',
          starterCode: `function validateField(value: string, minLen: number): string | null {
  // TODO: trim lalu cek wajib diisi dan panjang minimal
  return null;
}

console.log(validateField('   ', 3));
console.log(validateField('Ko', 3));
console.log(validateField('Kopi Arabika', 3));
`,
          expectedOutput: ['Wajib diisi', 'Minimal 3 karakter', 'null'],
          hints: [
            'Simpan const clean = value.trim(); lalu periksa clean.length === 0 dan clean.length < minLen.',
          ],
          solution: `function validateField(value: string, minLen: number): string | null {
  const clean = value.trim();
  if (clean.length === 0) return 'Wajib diisi';
  if (clean.length < minLen) return 'Minimal ' + minLen + ' karakter';
  return null;
}

console.log(validateField('   ', 3));
console.log(validateField('Ko', 3));
console.log(validateField('Kopi Arabika', 3));
`,
        },
        {
          id: 'f12-m7-ex2',
          title: 'Validator Form Produk Lengkap',
          instruction:
            'Lengkapi validateProductForm(values) agar memeriksa pola SKU /^[A-Z]{3}-\\d{2}$/ (pesan: "Format SKU harus ABC-01"), nama minimal 3 huruf setelah trim (pesan: "Nama minimal 3 huruf"), price > 0 (pesan: "Harga harus lebih dari 0"), dan stock >= 0 (pesan: "Stok tidak boleh negatif"). Kembalikan objek errors berisi kunci field yang gagal saja.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `interface ProductInput {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

function validateProductForm(values: ProductInput): Record<string, string> {
  const errors: Record<string, string> = {};
  // TODO: validasi sku, name, price, dan stock
  return errors;
}

console.log(validateProductForm({ sku: 'kopi1', name: 'ab', price: 0, stock: -1 }));
console.log(validateProductForm({ sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 }));
`,
          expectedOutput: [
            '{"sku":"Format SKU harus ABC-01","name":"Nama minimal 3 huruf","price":"Harga harus lebih dari 0","stock":"Stok tidak boleh negatif"}',
            '{}',
          ],
          hints: [
            'Uji pola SKU dengan !/^[A-Z]{3}-\\d{2}$/.test(values.sku.trim()).',
            'Pastikan cek values.price <= 0 dan values.stock < 0.',
          ],
          solution: `interface ProductInput {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

function validateProductForm(values: ProductInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!/^[A-Z]{3}-\\d{2}$/.test(values.sku.trim())) {
    errors.sku = 'Format SKU harus ABC-01';
  }
  if (values.name.trim().length < 3) {
    errors.name = 'Nama minimal 3 huruf';
  }
  if (values.price <= 0) {
    errors.price = 'Harga harus lebih dari 0';
  }
  if (values.stock < 0) {
    errors.stock = 'Stok tidak boleh negatif';
  }
  return errors;
}

console.log(validateProductForm({ sku: 'kopi1', name: 'ab', price: 0, stock: -1 }));
console.log(validateProductForm({ sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 }));
`,
        },
        {
          id: 'f12-m7-ex3',
          title: 'Simulasi handleSubmit & Normalisasi Data',
          instruction:
            'Lengkapi handleSubmit(raw, onValid) agar menormalisasi sku menjadi huruf besar tanpa spasi dan trim nama. Jika ada error, kembalikan "INVALID:" + daftar field; jika valid, panggil onValid dan kembalikan "SAVED".',
          difficulty: 3,
          language: 'typescript',
          starterCode: `interface RawProductForm {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
}

function handleSubmit(raw: RawProductForm, onValid: (clean: RawProductForm) => void): string {
  const clean: RawProductForm = {
    sku: raw.sku.trim().toUpperCase(),
    name: raw.name.trim(),
    price: raw.price,
  };
  const badFields: string[] = [];
  // TODO: cek sku (/^[A-Z]{3}-\\d{2}$/), name (>= 3), dan price (> 0)
  if (badFields.length > 0) return 'INVALID:' + badFields.join(',');
  onValid(clean);
  return 'SAVED';
}

console.log(handleSubmit({ sku: 'xx', name: 'Teh', price: 0 }, () => {}));
console.log(
  handleSubmit({ sku: ' sus-01 ', name: ' Susu Oat ', price: 32000 }, (p) => {
    console.log(p.sku + '|' + p.name + '|' + p.price);
  })
);
`,
          expectedOutput: ['INVALID:sku,price', 'SUS-01|Susu Oat|32000', 'SAVED'],
          hints: [
            'Dorong nama field ("sku", "name", "price") ke array badFields bila tidak memenuhi syarat.',
          ],
          solution: `interface RawProductForm {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
}

function handleSubmit(raw: RawProductForm, onValid: (clean: RawProductForm) => void): string {
  const clean: RawProductForm = {
    sku: raw.sku.trim().toUpperCase(),
    name: raw.name.trim(),
    price: raw.price,
  };
  const badFields: string[] = [];
  if (!/^[A-Z]{3}-\\d{2}$/.test(clean.sku)) badFields.push('sku');
  if (clean.name.length < 3) badFields.push('name');
  if (clean.price <= 0) badFields.push('price');
  if (badFields.length > 0) return 'INVALID:' + badFields.join(',');
  onValid(clean);
  return 'SAVED';
}

console.log(handleSubmit({ sku: 'xx', name: 'Teh', price: 0 }, () => {}));
console.log(
  handleSubmit({ sku: ' sus-01 ', name: ' Susu Oat ', price: 32000 }, (p) => {
    console.log(p.sku + '|' + p.name + '|' + p.price);
  })
);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memakai valueAsNumber: true pada input angka',
          mistake: 'Meski type="number", nilai DOM tetap dikirim sebagai string ("45000") sehingga penjumlahan menjadi penggabungan teks.',
          industryFix: 'Tambahkan valueAsNumber: true di opsi register() untuk semua kolom angka.',
        },
        {
          title: 'Mengandalkan required bawaan HTML tanpa pesan terpadu',
          mistake: 'Bentuk balon peringatan berbeda di tiap browser dan sulit dikontrol tata letaknya.',
          industryFix: 'Pasang noValidate di <form> lalu tampilkan formState.errors dengan role="alert".',
        },
      ],
    },

    // =========================================================================
    // 12.8 — Error Boundary, lazy/Suspense & Performa Dasar
    // =========================================================================
    {
      id: 'f12-m8',
      code: '12.8',
      title: 'Error Boundary, lazy/Suspense & Performa Dasar (memo, useMemo)',
      summary:
        'Setelah ini kamu bisa melindungi aplikasi dari layar putih akibat error render memakai Error Boundary, memecah bundle halaman dengan React.lazy & Suspense, serta tahu kapan memo/useMemo perlu dan kapan tidak.',
      estimatedMinutes: 135,
      paragraphs: [
        'Tanpa pengaman, satu error kecil saat merender satu baris riwayat (misalnya data rusak) akan membuat SELURUH halaman React berubah menjadi layar putih kosong. Error Boundary adalah komponen kelas (Class Component) khusus React yang menangkap error render di dalam pohon anaknya memakai getDerivedStateFromError, lalu menampilkan antarmuka cadangan ramah beserta tombol muat ulang.',
        'Saat aplikasi tumbuh makin banyak halaman, mengunduh seluruh kode Riwayat dan Laporan di halaman awal membuat waktu muat pertama lambat. Dengan React.lazy(() => import("./pages/HistoryPage")) yang dibungkus <Suspense fallback={...}>, kode halaman Riwayat baru diunduh saat kasir benar-benar mengklik menu Riwayat (Code Splitting).',
        'Terakhir soal performa dasar: React.memo membungkus komponen anak agar tidak render ulang bila props-nya tidak berubah, sedangkan useMemo menyimpan hasil perhitungan berat (seperti menyaring ribuan baris katalog) agar tidak dihitung ulang ketika state lain berubah. Aturan emasnya: JANGAN membungkus semua komponen dengan memo/useMemo secara asal! Pakai hanya bila ada daftar besar atau kalkulasi yang terbukti lambat di React DevTools Profiler, karena memoization sendiri juga memakan memori dan kerumitan.',
      ],
      analogy:
        'Error Boundary seperti sekring listrik per ruangan: jika lampu ruang Riwayat korslet, sekring memutus ruang itu saja sehingga meja Kasir tetap menyala terang. React.lazy seperti memesan meja tambahan hanya saat tamu datang, bukan menumpuk semuanya di depan pintu sejak pagi.',
      bullets: [
        'Error Boundary hanya bisa ditulis sebagai Class Component dengan getDerivedStateFromError & componentDidCatch.',
        'Catatan penting: Error Boundary tidak menangkap error di dalam event handler (onClick) atau Promise async — tangani itu dengan try/catch.',
        'Selalu bungkus komponen hasil React.lazy() dengan <Suspense fallback={...}>.',
        'Ukur dulu sebelum memakai React.memo atau useMemo; hindari optimasi prematur pada komponen kecil.',
      ],
      dissectedCode: {
        title: 'Bedah Error Boundary, React.lazy + Suspense & useMemo',
        language: 'tsx',
        caption: 'Kombinasi ketahanan error dan pemisahan bundle halaman pada layar kasir TokoKarsa.',
        lines: [
          {
            code: "import { Component, Suspense, lazy, useMemo, type ErrorInfo, type ReactNode } from 'react';",
            syntaxFocus: 'Impor utilitas ketahanan & performa',
            explanation: 'Mengambil Component untuk Error Boundary, lazy + Suspense untuk code splitting, serta useMemo untuk cache hitung.',
            whyUsed: 'Semuanya bawaan inti React tanpa library tambahan.',
          },
          {
            code: 'interface BoundaryState { readonly hasError: boolean; }',
            syntaxFocus: 'State Error Boundary',
            explanation: 'Menandai apakah ada komponen anak yang gagal dirender.',
            whyUsed: 'Menjadi penentu tampilan fallback vs children.',
          },
          {
            code: 'export class PosErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {',
            syntaxFocus: 'Class Component Error Boundary',
            explanation: 'Satu-satunya pola resmi React untuk menangkap error render pohon anak.',
            whyUsed: 'Mencegah satu komponen rusak mematikan seluruh layar kasir.',
          },
          {
            code: '  state: BoundaryState = { hasError: false };',
            syntaxFocus: 'State awal sehat',
            explanation: 'Mulanya tidak ada error sehingga children dirender normal.',
            whyUsed: 'Inisialisasi ringkas tanpa constructor.',
          },
          {
            code: '  static getDerivedStateFromError(): BoundaryState { return { hasError: true }; }',
            syntaxFocus: 'getDerivedStateFromError',
            explanation: 'Dipanggil React saat anak melempar error agar render berikutnya beralih ke UI cadangan.',
            whyUsed: 'Menggantikan layar putih dengan pesan pemulihan.',
          },
          {
            code: '  componentDidCatch(error: Error, info: ErrorInfo): void { console.error(error, info.componentStack); }',
            syntaxFocus: 'componentDidCatch',
            explanation: 'Mencatat detail teknis error beserta tumpukan komponen untuk debugging.',
            whyUsed: 'Pengguna melihat pesan ramah sementara developer tetap punya jejak log.',
          },
          {
            code: '  render(): ReactNode {',
            syntaxFocus: 'Method render()',
            explanation: 'Memutuskan apakah menampilkan fallback atau children.',
            whyUsed: 'Kontrak wajib Class Component.',
          },
          {
            code: '    if (this.state.hasError) return <p role="alert">Terjadi gangguan tampilan. Silakan muat ulang halaman.</p>;',
            syntaxFocus: 'UI fallback aman',
            explanation: 'Pesan manusiawi tanpa menampilkan stack trace membingungkan.',
            whyUsed: 'Menjaga ketenangan pengguna saat terjadi bug tak terduga.',
          },
          {
            code: '    return this.props.children;',
            syntaxFocus: 'Render anak normal',
            explanation: 'Jika sehat, tampilkan komponen di dalamnya tanpa tambahan pembungkus.',
            whyUsed: 'Transparan pada jalur normal.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup render()',
            explanation: 'Akhir method tampilan.',
            whyUsed: 'Sintaks valid.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup PosErrorBoundary',
            explanation: 'Dapat membungkus <Routes> atau halaman tertentu.',
            whyUsed: 'Mengurung dampak error.',
          },
          {
            code: "const LazyHistory = lazy(() => import('./HistoryPage'));",
            syntaxFocus: 'React.lazy dynamic import',
            explanation: 'Memisahkan HistoryPage ke chunk JavaScript terpisah.',
            whyUsed: 'Memperkecil ukuran muat awal halaman Kasir.',
          },
          {
            code: 'export function HistorySlot({ rows, query }: { rows: readonly string[]; query: string }) {',
            syntaxFocus: 'Slot halaman lazy + useMemo',
            explanation: 'Menggabungkan cache perhitungan filter besar dan Suspense fallback.',
            whyUsed: 'Menunjukkan kedua konsep secara ringkas.',
          },
          {
            code: '  const filtered = useMemo(() => rows.filter((r) => r.toLowerCase().includes(query.toLowerCase())), [rows, query]);',
            syntaxFocus: 'useMemo dengan dependency array',
            explanation: 'Menghitung ulang filter hanya ketika rows atau query benar-benar berubah.',
            whyUsed: 'Bermanfaat saat rows berisi ratusan–ribuan data.',
          },
          {
            code: '  return (<Suspense fallback={<p>Memuat halaman riwayat ({filtered.length})...</p>}><LazyHistory /></Suspense>);',
            syntaxFocus: 'Suspense fallback',
            explanation: 'Menampilkan teks sementara hingga chunk LazyHistory selesai diunduh.',
            whyUsed: 'Tanpa Suspense, komponen lazy akan melempar error render.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup HistorySlot',
            explanation: 'Akhir contoh ketahanan & performa dasar.',
            whyUsed: 'Rapi dan mudah diuji.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m8-ex1',
          title: 'Simulasi Error Boundary Fallback',
          instruction:
            'Lengkapi renderWithErrorBoundary(renderFn, fallbackFn) agar menangkap error yang dilempar renderFn() dan mengembalikan hasil fallbackFn(message) alih-alih membuat program crash.',
          difficulty: 1,
          language: 'typescript',
          starterCode: `function renderWithErrorBoundary(
  renderFn: () => string,
  fallbackFn: (message: string) => string
): string {
  // TODO: tangkap error dari renderFn() dan panggil fallbackFn
  return 'BELUM';
}

console.log(
  renderWithErrorBoundary(
    () => 'Halaman Kasir Siap',
    (msg) => 'FALLBACK:' + msg
  )
);
console.log(
  renderWithErrorBoundary(
    () => {
      throw new Error('Data korup');
    },
    (msg) => 'FALLBACK:' + msg
  )
);
`,
          expectedOutput: ['Halaman Kasir Siap', 'FALLBACK:Data korup'],
          hints: [
            'Bungkus return renderFn() di dalam try { ... } catch (err: unknown) { ... }.',
            'Di dalam catch, kirim err instanceof Error ? err.message : "UNKNOWN" ke fallbackFn.',
          ],
          solution: `function renderWithErrorBoundary(
  renderFn: () => string,
  fallbackFn: (message: string) => string
): string {
  try {
    return renderFn();
  } catch (err: unknown) {
    return fallbackFn(err instanceof Error ? err.message : 'UNKNOWN');
  }
}

console.log(
  renderWithErrorBoundary(
    () => 'Halaman Kasir Siap',
    (msg) => 'FALLBACK:' + msg
  )
);
console.log(
  renderWithErrorBoundary(
    () => {
      throw new Error('Data korup');
    },
    (msg) => 'FALLBACK:' + msg
  )
);
`,
        },
        {
          id: 'f12-m8-ex2',
          title: 'Simulasi React.lazy & Suspense Cache',
          instruction:
            'Lengkapi createLazyLoader(loadFn) agar saat pertama kali dipanggil mengembalikan "FALLBACK" sambil memuat modul async, dan pada pemanggilan berikutnya langsung mengembalikan nilai modul dari cache.',
          difficulty: 2,
          language: 'typescript',
          starterCode: `function createLazyLoader(loadFn: () => Promise<string>) {
  let cached: string | null = null;
  let pending: Promise<void> | null = null;

  function render(): string {
    // TODO: jika cached tersedia kembalikan cached; selain itu mulai loadFn sekali dan kembalikan "FALLBACK"
    return 'FALLBACK';
  }

  async function waitReady(): Promise<void> {
    if (pending) await pending;
  }

  return { render, waitReady };
}

const loader = createLazyLoader(async () => 'RiwayatPage');
console.log(loader.render());
await loader.waitReady();
console.log(loader.render());
`,
          expectedOutput: ['FALLBACK', 'RiwayatPage'],
          hints: [
            'Tambahkan: if (cached !== null) return cached;',
            'Jika pending === null, isi pending = loadFn().then((val) => { cached = val; }); lalu return "FALLBACK".',
          ],
          solution: `function createLazyLoader(loadFn: () => Promise<string>) {
  let cached: string | null = null;
  let pending: Promise<void> | null = null;

  function render(): string {
    if (cached !== null) return cached;
    if (pending === null) {
      pending = loadFn().then((val) => {
        cached = val;
      });
    }
    return 'FALLBACK';
  }

  async function waitReady(): Promise<void> {
    if (pending) await pending;
  }

  return { render, waitReady };
}

const loader = createLazyLoader(async () => 'RiwayatPage');
console.log(loader.render());
await loader.waitReady();
console.log(loader.render());
`,
        },
        {
          id: 'f12-m8-ex3',
          title: 'Simulasi Cache Perhitungan useMemo',
          instruction:
            'Lengkapi createMemoizedCalc(compute) agar hanya menjalankan ulang compute(dep) ketika dep berbeda dari panggilan sebelumnya menurut Object.is(). Jika dep sama, langsung kembalikan nilai cache tanpa menaikkan jumlah eksekusi.',
          difficulty: 3,
          language: 'typescript',
          starterCode: `function createMemoizedCalc<D, R>(compute: (dep: D) => R) {
  let hasCache = false;
  let lastDep: D | undefined = undefined;
  let lastResult: R | undefined = undefined;

  return (dep: D): R => {
    // TODO: kembalikan lastResult jika hasCache && Object.is(lastDep, dep)
    const result = compute(dep);
    hasCache = true;
    lastDep = dep;
    lastResult = result;
    return result;
  };
}

let runCount = 0;
const calcTotal = createMemoizedCalc((qty: number) => {
  runCount++;
  return qty * 45000;
});

console.log(calcTotal(2));
console.log(calcTotal(2));
console.log(calcTotal(3));
console.log(runCount);
`,
          expectedOutput: ['90000', '90000', '135000', '2'],
          hints: [
            'Di baris pertama arrow function, periksa: if (hasCache && Object.is(lastDep, dep)) { return lastResult as R; }.',
          ],
          solution: `function createMemoizedCalc<D, R>(compute: (dep: D) => R) {
  let hasCache = false;
  let lastDep: D | undefined = undefined;
  let lastResult: R | undefined = undefined;

  return (dep: D): R => {
    if (hasCache && Object.is(lastDep, dep)) {
      return lastResult as R;
    }
    const result = compute(dep);
    hasCache = true;
    lastDep = dep;
    lastResult = result;
    return result;
  };
}

let runCount = 0;
const calcTotal = createMemoizedCalc((qty: number) => {
  runCount++;
  return qty * 45000;
});

console.log(calcTotal(2));
console.log(calcTotal(2));
console.log(calcTotal(3));
console.log(runCount);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Membungkus semua variabel dan komponen dengan memo/useMemo',
          mistake: 'Pada komponen kecil yang cepat, biaya perbandingan dependensi justru menambah beban memori dan membingungkan pembaca kode.',
          industryFix: 'Terapkan memo/useMemo hanya ketika profil performa atau ukuran data memang membuktikan ada hambatan.',
        },
        {
          title: 'Mengira Error Boundary menangkap error di dalam handler onClick',
          mistake: 'Error async atau klik tombol tidak masuk ke getDerivedStateFromError sehingga kegagalan tetap tidak tertangani.',
          industryFix: 'Gunakan try/catch di dalam fungsi async dan event handler; Error Boundary khusus menangkap error saat render.',
        },
      ],
    },

    // =========================================================================
    // 12.9 — React SPA vs Next.js
    // =========================================================================
    {
      id: 'f12-m9',
      code: '12.9',
      title: 'React SPA vs Next.js (Panduan Arsitektur Jujur)',
      summary:
        'Setelah ini kamu bisa memilih secara objektif kapan cukup memakai React + Vite (SPA) dan kapan Next.js (SSR/RSC) benar-benar sepadan, plus memahami batas "use client" dan bug Hydration Mismatch.',
      estimatedMinutes: 120,
      paragraphs: [
        'Salah satu pertanyaan paling sering membingungkan pembelajar modern adalah: "Haruskah saya memakai React + Vite (SPA) atau langsung pindah ke Next.js?" Jawaban jujurnya: keduanya sama-sama memakai React, tetapi cara mengirim halaman awalnya berbeda. React + Vite menghasilkan Single-Page Application (Client-Side Rendering / CSR): browser menerima HTML kosong, mengunduh bundel JS, lalu menggambar UI sepenuhnya di browser.',
        'Sebaliknya, Next.js (App Router) menambahkan Server-Side Rendering (SSR) dan React Server Components (RSC). Komponen default-nya berjalan di server Node, menghasilkan HTML utuh siap baca untuk mesin pencari (SEO) dan tampilan awal cepat, lalu browser melakukan Hydration (menempelkan event klik ke HTML tersebut). Untuk fitur interaktif seperti useState, useEffect, atau onClick, file wajib ditandai direktif "use client" di baris paling atas.',
        'Untuk aplikasi operasional internal di balik login seperti Kasir POS TokoKarsa atau dashboard admin yang tidak perlu muncul di Google Search, React + Vite (SPA) justru jauh lebih sederhana, cepat didebug, dan tegas batas antara frontend dengan API server yang nanti dibangun di Blok D. Next.js baru sangat sepadan untuk e-commerce katalog publik, blog, landing page pemasaran, atau portal berita yang mengandalkan SEO.',
      ],
      analogy:
        'React SPA seperti paket furnitur siap rakit yang dikirim ke rumah (cepat dan praktis untuk ruang kerja pribadi). Next.js SSR seperti furnitur yang sudah dirakit di gudang agar saat pintu toko dibuka pengunjung langsung melihat etalase jadi (bagus untuk toko publik yang ingin dilirik orang lewat).',
      bullets: [
        'Gunakan React + Vite (SPA) untuk kasir POS, dashboard admin, dan alat internal di balik login.',
        'Gunakan Next.js (SSR/RSC) untuk toko online publik, blog, dan halaman yang membutuhkan SEO kuat.',
        'Dorong direktif "use client" sedalam mungkin hanya ke komponen yang memakai hook state/effect atau browser API.',
        'Waspadai Hydration Mismatch saat membaca window, localStorage, atau new Date() langsung pada render pertama.',
      ],
      table: {
        caption: 'Perbandingan Jujur: React + Vite (SPA) vs Next.js (SSR/RSC)',
        headers: ['Aspek Evaluasi', 'React + Vite (CSR / SPA)', 'Next.js (SSR / RSC)'],
        rows: [
          ['SEO Google & Social Preview', 'Lemah (HTML awal hampir kosong)', 'Sangat kuat (HTML utuh dari server)'],
          ['Kompleksitas Belajar', 'Rendah (semua berjalan di browser)', 'Lebih tinggi (batas Server vs "use client")'],
          ['Pemisahan dengan API Server', 'Tegas terpisah', 'Tersedia opsi menyatu dalam satu proyek'],
          ['Bug Khas Pemula', 'Bundle awal besar tanpa code splitting', 'Hydration mismatch & kebingungan cache'],
          ['Cocok Untuk', 'Kasir POS, Dashboard Internal, ERP', 'E-Commerce Publik, Blog, Portal Konten'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Batas Server Component vs "use client" di Next.js',
        language: 'tsx',
        caption: 'Referensi arsitektur agar kamu tidak bingung saat membaca proyek Next.js buatan tim atau AI.',
        lines: [
          {
            code: '// File: app/katalog/page.tsx (Default: Server Component)',
            syntaxFocus: 'React Server Component (RSC)',
            explanation: 'Komponen default di Next.js App Router berjalan di server, bukan di browser.',
            whyUsed: 'Ukuran JS yang dikirim ke browser jauh lebih kecil dan HTML awal langsung penuh.',
          },
          {
            code: 'interface CatalogItem { readonly id: number; readonly sku: string; readonly name: string; readonly price: number; }',
            syntaxFocus: 'Kontrak data publik',
            explanation: 'Bentuk data yang bisa diserialisasi JSON dari Server Component ke Client Component.',
            whyUsed: 'Data yang melewati batas server → klien harus bisa diubah menjadi JSON.',
          },
          {
            code: 'export default async function CatalogPage() {',
            syntaxFocus: 'async function Component',
            explanation: 'Hanya Server Component yang boleh ditandai async dan langsung memakai await.',
            whyUsed: 'Tidak perlu useEffect untuk memuat HTML awal halaman publik.',
          },
          {
            code: "  const res = await fetch('http://localhost:4000/products');",
            syntaxFocus: 'Fetch data awal di server',
            explanation: 'Mengambil katalog dari API server sebelum HTML dikirim ke browser.',
            whyUsed: 'Pengunjung dan mesin pencari langsung melihat daftar produk.',
          },
          {
            code: '  const products = (await res.json()) as CatalogItem[];',
            syntaxFocus: 'Parsing JSON respons',
            explanation: 'Mengambil array produk siap kirim.',
            whyUsed: 'Diteruskan sebagai props awal ke komponen interaktif.',
          },
          {
            code: '  return <InteractiveCatalogShell initialProducts={products} />;',
            syntaxFocus: 'Oper data awal ke Client Component',
            explanation: 'Menyerahkan hanya bagian interaktif (pencarian, tombol tambah) ke browser.',
            whyUsed: 'Menggabungkan kecepatan SSR dengan interaktivitas penuh.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Server Component',
            explanation: 'Hook useState/useEffect dilarang di dalam file Server Component.',
            whyUsed: 'Menjaga pemisahan tanggung jawab server vs browser.',
          },
          {
            code: '// File: components/InteractiveCatalogShell.tsx',
            syntaxFocus: 'File Client Component terpisah',
            explanation: 'Komponen yang membutuhkan state dan interaksi klik diisolasi ke file sendiri.',
            whyUsed: 'Membuat batas bundle klien tetap eksplisit.',
          },
          {
            code: "'use client';",
            syntaxFocus: "Direktif 'use client'",
            explanation: 'Wajib ditaruh di baris pertama bila memakai useState, useEffect, onClick, atau localStorage.',
            whyUsed: 'Memberi tahu bundler bahwa komponen ini melalui proses Hydration di browser.',
          },
          {
            code: 'export function InteractiveCatalogShell({ initialProducts }: { initialProducts: readonly CatalogItem[] }) {',
            syntaxFocus: 'Props initialProducts dari server',
            explanation: 'Menerima data awal dari Server Component lalu mengaktifkan interaksi lokal.',
            whyUsed: 'Hindari membaca jam lokal/localStorage sebelum mount agar bebas Hydration Mismatch.',
          },
          {
            code: '  return <p>Menampilkan {initialProducts.length} produk siap belanja.</p>;',
            syntaxFocus: 'Render identik server & klien',
            explanation: 'Output awal server dan browser cocok 100%.',
            whyUsed: 'Bebas peringatan Hydration Mismatch.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Client Component',
            explanation: 'Akhir contoh hibrida Next.js.',
            whyUsed: 'Bekal penting untuk menentukan pilihan proyek berikutnya.',
          },
        ],
      },
      exercises: [
        {
          id: 'f12-m9-ex1',
          title: 'Penasihat Arsitektur: React SPA vs Next.js',
          instruction:
            'Lengkapi recommendArchitecture(spec) agar mengembalikan "Next.js (SSR/RSC)" jika needsSeo atau isPublicCatalog bernilai true, dan "React SPA (Vite)" jika aplikasi bersifat internal.',
          difficulty: 1,
          language: 'typescript',
          starterCode: `interface AppSpec {
  readonly needsSeo: boolean;
  readonly isPublicCatalog: boolean;
  readonly behindLogin: boolean;
}

function recommendArchitecture(spec: AppSpec): string {
  // TODO: tentukan pilihan arsitektur secara objektif
  return 'React SPA (Vite)';
}

console.log(recommendArchitecture({ needsSeo: false, isPublicCatalog: false, behindLogin: true }));
console.log(recommendArchitecture({ needsSeo: true, isPublicCatalog: true, behindLogin: false }));
console.log(recommendArchitecture({ needsSeo: true, isPublicCatalog: false, behindLogin: false }));
`,
          expectedOutput: ['React SPA (Vite)', 'Next.js (SSR/RSC)', 'Next.js (SSR/RSC)'],
          hints: [
            'Jika spec.needsSeo || spec.isPublicCatalog, kembalikan "Next.js (SSR/RSC)".',
          ],
          solution: `interface AppSpec {
  readonly needsSeo: boolean;
  readonly isPublicCatalog: boolean;
  readonly behindLogin: boolean;
}

function recommendArchitecture(spec: AppSpec): string {
  if (spec.needsSeo || spec.isPublicCatalog) {
    return 'Next.js (SSR/RSC)';
  }
  return 'React SPA (Vite)';
}

console.log(recommendArchitecture({ needsSeo: false, isPublicCatalog: false, behindLogin: true }));
console.log(recommendArchitecture({ needsSeo: true, isPublicCatalog: true, behindLogin: false }));
console.log(recommendArchitecture({ needsSeo: true, isPublicCatalog: false, behindLogin: false }));
`,
        },
        {
          id: 'f12-m9-ex2',
          title: 'Pemeriksa Batas Direktif "use client"',
          instruction:
            'Lengkapi needsUseClientDirective(features) agar mengembalikan true bila daftar fitur memuat salah satu fitur khusus browser: "useState", "useEffect", "onClick", atau "localStorage".',
          difficulty: 2,
          language: 'typescript',
          starterCode: `function needsUseClientDirective(features: readonly string[]): boolean {
  const clientOnly = ['useState', 'useEffect', 'onClick', 'localStorage'];
  // TODO: cek apakah ada fitur yang termasuk clientOnly
  return false;
}

console.log(needsUseClientDirective(['fetch', 'map']));
console.log(needsUseClientDirective(['fetch', 'useState']));
console.log(needsUseClientDirective(['onClick']));
`,
          expectedOutput: ['false', 'true', 'true'],
          hints: [
            'Gunakan features.some((item) => clientOnly.includes(item)).',
          ],
          solution: `function needsUseClientDirective(features: readonly string[]): boolean {
  const clientOnly = ['useState', 'useEffect', 'onClick', 'localStorage'];
  return features.some((item) => clientOnly.includes(item));
}

console.log(needsUseClientDirective(['fetch', 'map']));
console.log(needsUseClientDirective(['fetch', 'useState']));
console.log(needsUseClientDirective(['onClick']));
`,
        },
        {
          id: 'f12-m9-ex3',
          title: 'Detektor Risiko Hydration Mismatch',
          instruction:
            'Lengkapi auditHydrationRisks(usages) agar menyaring hanya pemanggilan yang tidak deterministik antara server dan browser saat render pertama: "window", "localStorage", "new Date()", dan "Math.random()".',
          difficulty: 3,
          language: 'typescript',
          starterCode: `function auditHydrationRisks(usages: readonly string[]): string[] {
  const risky = ['window', 'localStorage', 'new Date()', 'Math.random()'];
  // TODO: kembalikan daftar usage yang berisiko Hydration Mismatch
  return [];
}

console.log(auditHydrationRisks(['props.name', 'new Date()', 'map', 'localStorage']).join(','));
console.log(auditHydrationRisks(['props.price', 'Math.random()', 'window']).join(','));
console.log(auditHydrationRisks(['props.sku', 'formatRupiah']).length);
`,
          expectedOutput: ['new Date(),localStorage', 'Math.random(),window', '0'],
          hints: [
            'Gunakan usages.filter((u) => risky.includes(u)).',
          ],
          solution: `function auditHydrationRisks(usages: readonly string[]): string[] {
  const risky = ['window', 'localStorage', 'new Date()', 'Math.random()'];
  return usages.filter((u) => risky.includes(u));
}

console.log(auditHydrationRisks(['props.name', 'new Date()', 'map', 'localStorage']).join(','));
console.log(auditHydrationRisks(['props.price', 'Math.random()', 'window']).join(','));
console.log(auditHydrationRisks(['props.sku', 'formatRupiah']).length);
`,
        },
      ],
      pitfalls: [
        {
          title: 'Memilih Next.js hanya karena tren padahal membangun dashboard internal',
          mistake: 'Menambah kerumitan batas server vs klien dan debugging hydration tanpa mendapat manfaat SEO.',
          industryFix: 'Pilih React + Vite untuk aplikasi internal seperti kasir POS, dan Next.js bila SEO/SSR memang menjadi syarat bisnis.',
        },
        {
          title: 'Membaca localStorage atau new Date() langsung saat render pertama di SSR',
          mistake: 'Output HTML server berbeda dengan hasil render pertama browser sehingga React melempar Hydration Mismatch.',
          industryFix: 'Baca API browser atau jam lokal di dalam useEffect setelah komponen selesai mount.',
        },
      ],
    },
  ],

  // ===========================================================================
  // CHALLENGE (6 blank berurutan b1–b6)
  // ===========================================================================
  challenge: {
    title: 'Lengkapi Alur Inti Aplikasi Kasir React Lanjutan',
    fileName: 'PosAdvancedFlow.tsx',
    language: 'tsx',
    context:
      'Potongan alur React Lanjutan TokoKarsa ini menguji 6 pola utama: pembatalan request cleanup useEffect, pengiriman aksi useReducer, pembacaan parameter React Router, pembukaan kunci anti double-submit, wrapper validasi react-hook-form, dan fallback React.lazy. Lengkapi b1–b6 di bawah ini.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'return () => controller.' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '();' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: "({ type: 'ADD_ITEM', sku: 'KPI-01' });" },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'const { id } = ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '();' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '} ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' { setIsSubmitting(false); }' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '<form onSubmit={' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(onSave)} noValidate>' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '<' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' fallback={<p>Memuat...</p>}> {/* membungkus <LazyHistory /> */}' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'method batal',
        acceptedAnswers: ['abort'],
        hint: 'Method pada AbortController untuk membatalkan fetch lama di cleanup useEffect.',
        widthCh: 14,
      },
      b2: {
        id: 'b2',
        placeholder: 'kirim aksi',
        acceptedAnswers: ['dispatch'],
        hint: 'Fungsi pengirim action yang dikembalikan oleh hook useReducer.',
        widthCh: 13,
      },
      b3: {
        id: 'b3',
        placeholder: 'hook param',
        acceptedAnswers: ['useParams'],
        hint: 'Hook React Router untuk membaca parameter dinamis :id dari URL.',
        widthCh: 13,
      },
      b4: {
        id: 'b4',
        placeholder: 'blok akhir',
        acceptedAnswers: ['finally'],
        hint: 'Blok try/catch yang selalu berjalan agar tombol tidak mati selamanya saat gagal.',
        widthCh: 13,
      },
      b5: {
        id: 'b5',
        placeholder: 'wrapper form',
        acceptedAnswers: ['handleSubmit'],
        hint: 'Fungsi pembungkus dari useForm() react-hook-form sebelum memanggil onSave.',
        widthCh: 15,
      },
      b6: {
        id: 'b6',
        placeholder: 'komponen tunggu',
        acceptedAnswers: ['Suspense'],
        hint: 'Komponen bawaan React yang menampilkan fallback saat React.lazy mengunduh chunk.',
        widthCh: 18,
      },
    },
    expectedOutput: [
      '[OK] Cleanup useEffect memanggil controller.abort() anti Race Condition.',
      '[OK] Transisi keranjang dikirim memakai dispatch() ke reducer.',
      '[OK] Parameter rute dibaca memakai useParams() dari React Router.',
      '[OK] Anti double-submit dijamin oleh finally, form memakai handleSubmit(), dan lazy route dibungkus Suspense.',
    ],
  },

  // ===========================================================================
  // SCRATCH MISSION (8 rubrik anti-komentar, luwes kutip/nama, zero any)
  // ===========================================================================
  scratchMission: {
    title: 'Bangun Kerangka Kasir Multi-Halaman React Lanjutan dari Nol',
    milestoneName: 'Milestone 12 · Kasir Multi-Halaman dengan API Tiruan',
    scenario:
      'Susun PosAdvancedShell.tsx yang menggabungkan pola utama React Lanjutan: Custom Hook pencarian ber-AbortController & cleanup, useReducer keranjang, 4 kondisi UI eksplisit (loading/error/empty/success), anti double-submit dengan disabled + finally, routing multi-halaman React Router lengkap dengan fallback path="*", pengecekan !res.ok, dan kontrak TypeScript ketat tanpa tipe any.',
    fileName: 'src/pages/PosAdvancedShell.tsx',
    requirements: [
      'Gunakan useEffect dengan AbortController dan Cleanup Function (return () => ... .abort()).',
      'Gunakan useReducer dengan dispatch dan switch/case untuk mengelola state keranjang.',
      'Tangani 4 kondisi UI secara eksplisit: loading, error, empty, dan success.',
      'Cegah double-submit dengan state isSubmitting/submitting, atribut disabled={...}, dan blok finally.',
      'Siapkan navigasi multi-halaman React Router (<Routes>, <Route>, dan catch-all path="*").',
      'Ekstrak logika ke Custom Hook (use...) atau Context (createContext/useContext).',
      'Periksa status HTTP (!res.ok / !response.ok) dan abaikan AbortError pada blok catch.',
      'Gunakan kontrak interface/type TypeScript ketat tanpa tipe any.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Buat Kontrak Tipe & Reducer Keranjang (useReducer)',
        instruction:
          'Definisikan interface Product/CartItem tanpa tipe any, lalu tulis fungsi reducer memakai switch/case dan pakai useReducer().',
        whyItMatters:
          'Seluruh transisi keranjang terpusat dalam fungsi murni yang mudah diuji.',
        syntaxTip:
          'function cartReducer(state: CartItem[], action: CartAction): CartItem[] {\n  switch (action.type) {\n    case "ADD": return [...state, action.item];\n    default: return state;\n  }\n}',
        ruleIds: ['r2', 'r8'],
      },
      {
        stepNumber: 2,
        title: 'Ekstrak Custom Hook Pencarian dengan useEffect & AbortController',
        instruction:
          'Tulis Custom Hook (awalan use...) yang memanggil fetch ke http://localhost:4000/products, memeriksa !res.ok, mengabaikan AbortError, dan mengembalikan cleanup controller.abort().',
        whyItMatters:
          'Mencegah Race Condition dan menjaga komponen halaman tetap ringkas.',
        syntaxTip:
          'function useCatalog(q: string) {\n  useEffect(() => {\n    const controller = new AbortController();\n    // fetch(..., { signal: controller.signal })\n    return () => controller.abort();\n  }, [q]);\n}',
        ruleIds: ['r1', 'r6', 'r7'],
      },
      {
        stepNumber: 3,
        title: 'Tangani 4 Kondisi UI & Anti Double-Submit',
        instruction:
          'Modelkan status "loading" | "error" | "empty" | "success" pada tampilan katalog, serta kunci tombol Bayar memakai isSubmitting + disabled={isSubmitting} dan buka kembali di blok finally.',
        whyItMatters:
          'Aplikasi tetap jujur saat jaringan lambat dan aman dari klik ganda.',
        syntaxTip:
          'if (isSubmitting) return;\nsetIsSubmitting(true);\ntry { /* POST /orders */ } finally { setIsSubmitting(false); }',
        ruleIds: ['r3', 'r4'],
      },
      {
        stepNumber: 4,
        title: 'Pasang Peta Rute React Router & Halaman 404',
        instruction:
          'Bungkus halaman Kasir dan fallback path="*" memakai <Routes> dan <Route> dari react-router-dom.',
        whyItMatters:
          'Alamat salah ketik langsung menampilkan halaman 404 ramah dengan jalan pulang.',
        syntaxTip:
          '<Routes>\n  <Route path="/" element={<CashierView />} />\n  <Route path="*" element={<p>404 Tidak Ditemukan</p>} />\n</Routes>',
        ruleIds: ['r5'],
      },
    ],
    starterCode: `import { useEffect, useReducer, useState } from 'react';
import { Route, Routes } from 'react-router-dom';

// Langkah 1: Kontrak interface/type (tanpa any) & cartReducer

// Langkah 2: Custom Hook useCatalog dengan useEffect + AbortController + !res.ok

// Langkah 3 & 4: PosAdvancedShell dengan 4 kondisi UI, anti double-submit, & Routes + 404
export function PosAdvancedShell() {
  return (
    <main>
      <h1>Kerangka Kasir Lanjutan</h1>
    </main>
  );
}
`,
    solutionCode: `import { useEffect, useReducer, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';

interface Product {
  readonly id: number;
  readonly sku: string;
  readonly name: string;
  readonly price: number;
}

type UiStatus = 'loading' | 'error' | 'empty' | 'success';

type CartAction =
  | { type: 'ADD'; item: Product }
  | { type: 'CLEAR' };

function cartReducer(state: readonly Product[], action: CartAction): readonly Product[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.item];
    case 'CLEAR':
      return [];
  }
}

function useCatalog(query: string) {
  const [items, setItems] = useState<Product[]>([]);
  const [status, setStatus] = useState<UiStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      setStatus('loading');
      try {
        const res = await fetch(
          \`http://localhost:4000/products?q=\${encodeURIComponent(query)}\`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = (await res.json()) as Product[];
        setItems(data);
        setStatus(data.length === 0 ? 'empty' : 'success');
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setStatus('error');
      }
    }
    void load();
    return () => controller.abort();
  }, [query]);

  return { items, status };
}

function CashierView() {
  const { items, status } = useCatalog('');
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCheckout(): Promise<void> {
    if (isSubmitting || cart.length === 0) return;
    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:4000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      if (!res.ok) throw new Error('Gagal menyimpan pesanan');
      dispatch({ type: 'CLEAR' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      {status === 'loading' && <p>Memuat katalog...</p>}
      {status === 'error' && <p role="alert">Gagal memuat katalog.</p>}
      {status === 'empty' && <p>Katalog masih kosong.</p>}
      {status === 'success' && (
        <ul>
          {items.map((item) => (
            <li key={item.sku}>
              {item.name}{' '}
              <button type="button" onClick={() => dispatch({ type: 'ADD', item })}>
                + Tambah
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" disabled={isSubmitting} onClick={() => void handleCheckout()}>
        {isSubmitting ? 'Memproses...' : 'Bayar Sekarang'}
      </button>
    </section>
  );
}

export function PosAdvancedShell() {
  return (
    <main>
      <nav>
        <Link to="/">Kasir</Link>
      </nav>
      <Routes>
        <Route path="/" element={<CashierView />} />
        <Route path="*" element={<p>404 Halaman Tidak Ditemukan</p>} />
      </Routes>
    </main>
  );
}
`,
    rules: [
      {
        id: 'r1',
        label: 'Memakai useEffect dengan AbortController dan cleanup .abort()',
        anyPatterns: ['useeffect'],
        allPatterns: ['abortcontroller', '.abort()'],
        allRegexPatterns: ['\\breturn\\s+(?:\\(\\s*\\)(?:\\s*:\\s*void)?\\s*=>|function\\b)'],
      },
      {
        id: 'r2',
        label: 'Memakai useReducer, dispatch, dan switch/case untuk state keranjang',
        anyPatterns: ['usereducer'],
        allPatterns: ['dispatch', 'case '],
        allRegexPatterns: ['\\bswitch\\s*\\('],
      },
      {
        id: 'r3',
        label: 'Menangani 4 kondisi UI secara eksplisit (loading, error, empty, success)',
        anyPatterns: [],
        patternGroups: [
          ["'loading'", '"loading"'],
          ["'error'", '"error"'],
          ["'empty'", '"empty"'],
          ["'success'", '"success"'],
        ],
      },
      {
        id: 'r4',
        label: 'Mengunci tombol anti double-submit (isSubmitting, disabled, finally)',
        anyPatterns: ['finally'],
        patternGroups: [
          ['issubmitting', 'submitting'],
          ['disabled={'],
        ],
      },
      {
        id: 'r5',
        label: 'Menyusun routing React Router (<Routes>, <Route>, dan catch-all 404 path="*")',
        anyPatterns: ['<routes'],
        allPatterns: ['<route'],
        patternGroups: [['path="*"', "path='*'"]],
      },
      {
        id: 'r6',
        label: 'Mengekstrak logika ke Custom Hook (use...) atau Context',
        anyPatterns: [],
        allRegexPatterns: [
          '(?:\\b(?:createcontext|usecontext)\\b|\\bfunction\\s+use(?!r\\b|rs\\b|rname\\b)[a-z0-9_]+\\s*(?:<[^>]*>)?\\s*\\(|\\b(?:const|let)\\s+use(?!r\\b|rs\\b|rname\\b)[a-z0-9_]+\\s*(?::[^=]+)?=\\s*(?:async\\s+)?(?:function\\b|(?:<[^>]*>\\s*)?\\([^)]*\\)\\s*(?::[^=]+)?=>|[a-z_$][a-z0-9_$]*\\s*=>))',
        ],
      },
      {
        id: 'r7',
        label: 'Memeriksa status HTTP (!res.ok / !response.ok) dan mengabaikan AbortError',
        anyPatterns: ['aborterror'],
        patternGroups: [['!res.ok', '!response.ok']],
      },
      {
        id: 'r8',
        label: 'Memakai kontrak interface/type TypeScript ketat tanpa tipe any',
        anyPatterns: ['interface ', 'type '],
        forbiddenPatterns: [': any', ':any', 'as any', '<any>', ', any>', ',any>', 'any[]', 'array<any>'],
      },
    ],
    expectedOutput: [
      '[PASS] useEffect + AbortController cleanup dan Custom Hook terverifikasi.',
      '[PASS] useReducer, 4 kondisi UI, serta anti double-submit (finally) lengkap.',
      '[PASS] React Router + 404 dan kontrak TypeScript ketat (Zero any) lolos seluruh rubrik.',
    ],
  },

  // ===========================================================================
  // QUIZ (10 soal, sebaran A/B/C/D tepat 2/3/3/2, panjang opsi berimbang)
  // ===========================================================================
  quiz: [
    {
      id: 'f12-q1',
      question: 'Apa tujuan utama memanggil controller.abort() di dalam Cleanup Function useEffect saat pencarian produk?',
      options: [
        'Membatalkan request lama agar respons lambat tidak menimpa hasil pencarian terbaru',
        'Menghapus seluruh isi riwayat cache browser setiap kali kasir menekan tombol spasi',
        'Mengubah metode HTTP GET menjadi metode POST secara otomatis sebelum data dikirim',
        'Menghentikan komponen React agar tidak pernah menjalankan proses render ulang lagi',
      ],
      correctIndex: 0,
      explanation:
        'Cleanup dengan AbortController membatalkan request pencarian lama sehingga terhindar dari Race Condition saat respons lama datang lebih lambat dari respons terbaru.',
    },
    {
      id: 'f12-q2',
      question: 'Dua komponen berbeda sama-sama memanggil Custom Hook useProductSearch(query). Bagaimana kondisi state di dalamnya?',
      options: [
        'Keduanya otomatis berbagi satu array items global seperti sebuah database pusat',
        'Setiap komponen pemanggil mendapat salinan state terpisah dengan logika yang sama',
        'Pemanggilan kedua langsung memicu error karena satu hook hanya boleh dipakai sekali',
        'Nilai state pemanggil pertama selalu otomatis menimpa hasil pada pemanggil kedua',
      ],
      correctIndex: 1,
      explanation:
        'Custom Hook berbagi logika (reusable behavior), bukan berbagi state global. Setiap komponen pemanggil mendapat ruang memori state sendiri.',
    },
    {
      id: 'f12-q3',
      question: 'Aturan wajib apa yang harus dipenuhi oleh sebuah fungsi reducer yang dipakai bersama useReducer?',
      options: [
        'Harus langsung memanggil fetch API di dalam tiap blok switch case agar data segar',
        'Boleh memutasi state.items.push() supaya alokasi memori browser menjadi lebih hemat',
        'Berupa fungsi murni yang mengembalikan state baru tanpa memutasi objek state lama',
        'Wajib ditulis menggunakan sintaks Class Component dengan method render dan catch',
      ],
      correctIndex: 2,
      explanation:
        'Reducer harus fungsi murni (state, action) => nextState tanpa efek samping dan selalu immutabel agar React mengenali perubahan state dengan benar.',
    },
    {
      id: 'f12-q4',
      question: 'Mengapa Zustand dengan selector useCartStore((s) => s.count) sering lebih hemat re-render dibanding satu Context besar?',
      options: [
        'Karena Zustand otomatis menyimpan seluruh perubahan langsung ke localStorage browser',
        'Karena Zustand menonaktifkan proses re-render komponen anak di seluruh halaman web',
        'Karena Zustand mengganti semua komponen React menjadi halaman HTML statis saat build',
        'Karena komponen hanya render ulang saat irisan data yang dipilihnya benar-benar berubah',
      ],
      correctIndex: 3,
      explanation:
        'Selector Zustand membandingkan nilai irisan sebelumnya dan terbaru; jika properti lain yang berubah, komponen yang hanya memantau s.count tidak ikut render ulang.',
    },
    {
      id: 'f12-q5',
      question: 'Di React Router, mengapa <NavLink to="/"> biasanya wajib diberi prop end?',
      options: [
        'Supaya React Router otomatis menghapus parameter :id dari seluruh URL di browser',
        'Agar tautan Kasir hanya aktif saat URL tepat "/" dan tidak aktif di "/riwayat"',
        'Untuk mengunci seluruh tombol navigasi ketika proses pembayaran belum selesai',
        'Agar browser selalu melakukan reload halaman penuh setiap berpindah ke rute awal',
      ],
      correctIndex: 1,
      explanation:
        'Tanpa prop end, rute "/" akan dianggap cocok dengan awalan semua URL lain seperti "/riwayat" atau "/produk/1" sehingga tautan tetap menyala aktif.',
    },
    {
      id: 'f12-q6',
      question: 'Apa risiko paling fatal bila setIsSubmitting(false) hanya diletakkan di akhir blok try tanpa blok finally?',
      options: [
        'Server otomatis menolak seluruh permintaan berikutnya dengan kode kesalahan 404',
        'Pesan kesalahan dari server akan diubah otomatis menjadi status berhasil oleh fetch',
        'Tombol Bayar akan tetap terkunci mati saat request gagal hingga halaman di-refresh',
        'Keranjang belanja otomatis terduplikasi menjadi dua salinan identik di dalam state',
      ],
      correctIndex: 2,
      explanation:
        'Jika request gagal dan eksekusi meloncat ke catch, baris akhir blok try tidak pernah dijalankan. Blok finally menjamin kunci tombol selalu dibuka kembali.',
    },
    {
      id: 'f12-q7',
      question: 'Apa fungsi opsi valueAsNumber: true saat memanggil register("price", ...) di react-hook-form?',
      options: [
        'Mengubah nilai input angka menjadi tipe number agar siap dihitung dan divalidasi',
        'Memformat otomatis ketikan pengguna dengan awalan teks Rupiah dan tanda titik',
        'Mengunci kolom input sehingga pengguna hanya bisa mengklik panah naik atau turun',
        'Mengirim nilai harga terpisah dari kolom formulir lain saat menekan tombol simpan',
      ],
      correctIndex: 0,
      explanation:
        'Secara bawaan nilai elemen HTML input selalu bertipe string. Opsi valueAsNumber: true memastikan data yang diterima onValid sudah bertipe number.',
    },
    {
      id: 'f12-q8',
      question: 'Apa yang terjadi jika komponen hasil React.lazy() dirender tanpa dibungkus <Suspense fallback={...}>?',
      options: [
        'React otomatis menggambar spinner bawaan browser berwarna biru di tengah layar',
        'Komponen tetap tampil lengkap tetapi seluruh gaya warna Tailwind akan dihilangkan',
        'Halaman beralih otomatis ke halaman 404 walaupun URL sudah sesuai daftar Route',
        'React melempar error karena tidak ada tampilan sementara saat chunk sedang diunduh',
      ],
      correctIndex: 3,
      explanation:
        'Komponen lazy memuat kode secara asinkron. <Suspense> wajib membungkusnya untuk menyediakan tampilan fallback selama proses unduh berlangsung.',
    },
    {
      id: 'f12-q9',
      question: 'Kapan penggunaan useMemo atau React.memo paling tepat dilakukan di aplikasi kasir?',
      options: [
        'Pada setiap fungsi kecil dan setiap tombol sederhana tanpa melihat ukuran datanya',
        'Saat perhitungan berat atau daftar besar terbukti lambat ketika diukur di Profiler',
        'Hanya di dalam fungsi event handler onClick untuk mempercepat pemanggilan fetch',
        'Sebagai pengganti penuh hook useEffect ketika mengambil data produk dari server',
      ],
      correctIndex: 1,
      explanation:
        'Memoization memiliki biaya perbandingan memori sendiri. Terapkan secara terukur hanya ketika ada komputasi mahal atau re-render daftar besar yang benar-benar terasa lambat.',
    },
    {
      id: 'f12-q10',
      question: 'Mengapa aplikasi internal seperti kasir POS di balik login sangat cocok memakai React + Vite (SPA)?',
      options: [
        'Karena React + Vite tidak memerlukan browser untuk menjalankan seluruh kode JavaScript',
        'Karena semua aplikasi kasir dilarang keras menggunakan rute dinamis seperti /produk/:id',
        'Model mentalnya sederhana, tidak perlu SEO publik, serta batas ke API jauh lebih jelas',
        'Karena Next.js sama sekali tidak mampu menampilkan formulir maupun tombol klik pengguna',
      ],
      correctIndex: 2,
      explanation:
        'React + Vite (SPA) unggul untuk alat operasional internal yang tidak mengandalkan pencarian Google, dengan kurva belajar lebih ringan dan batas arsitektur jelas.',
    },
  ],
};
