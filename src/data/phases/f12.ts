import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "React Lanjutan";

export const PHASE_F12: RawPhaseModule = {
  id: 12,
  blockId: "C",
  status: 'partial',
  layer: "Blok C · Frontend Modern",
  title: TITLE,
  shortTitle: "React Lanjutan",
  subtitle: "useEffect & cleanup, custom hooks, useReducer, Context/Zustand, routing, 4 kondisi UI, dan SPA vs Next.js. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 1320,
  posMilestone: "Aplikasi kasir multi-halaman dengan API tiruan",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S16.",
  ],
  submodules: [
  {
    "id": "f12-m1",
    "code": "12.1",
    "title": "useEffect, Dependency Array, Cleanup & Custom Hooks",
    "summary": "Kapan useEffect benar-benar diperlukan (dan kapan justru salah pakai), mencegah Race Condition pencarian dengan AbortController, serta merapikan logika ke Custom Hook.",
    "estimatedMinutes": 26,
    "paragraphs": [
      "Hook useEffect adalah fitur React yang paling sering disalahgunakan. Tujuan sejati useEffect BUKAN untuk merespons klik tombol atau menghitung nilai turunan—melainkan untuk menyinkronkan komponen React dengan sistem di luar React: memanggil API jaringan (fetch), mendaftarkan event listener keyboard global (seperti tombol F2 untuk fokus pencarian barcode), menyinkronkan localStorage, atau menjalankan timer setInterval.",
      "Argumen kedua useEffect adalah Dependency Array ([dep1, dep2]). Jika array kosong [], efek berjalan sekali saat komponen pertama kali muncul (mount). Jika diisi [query], efek berjalan saat mount DAN setiap kali nilai query berubah. Jika Anda lupa mencantumkan variabel yang dipakai di dalam efek, Anda akan terjebak bug Stale Closure (efek membaca nilai lama). Sebaliknya, jika Anda mengabaikan dependency array sama sekali (tidak menaruh []), efek berjalan di SETIAP render dan bisa memicu panggilan API tak terbatas (DDoS ke server sendiri!).",
      "Setiap efek yang berlangganan resource atau melakukan request jaringan WAJIB mengembalikan Cleanup Function (return () => { ... }). Pada kotak pencarian produk ke API, bayangkan kasir mengetik \"ko\" (request lambat 800ms) lalu cepat mengetik \"kopi\" (request cepat 100ms). Tanpa pembatalan, respons \"kopi\" tiba lebih dulu lalu 700ms kemudian ditimpa oleh hasil \"ko\" yang basi! Inilah Race Condition di frontend. Memanggil controller.abort() di cleanup function membatalkan request sebelumnya secara bersih.",
      "Ketika sebuah komponen mulai penuh dengan 40 baris logika fetch + loading + error + AbortController, ekstraklah logika tersebut ke Custom Hook (fungsi yang diawali kata \"use\", misalnya useProductSearch(query)). Dengan Custom Hook, komponen UI tetap bersih fokus pada tampilan, sementara logika jaringan bisa dipakai ulang di layar Kasir maupun layar Gudang."
    ],
    "table": {
      "caption": "Kapan Menggunakan useEffect vs Event Handler vs Derived State",
      "headers": [
        "Skenario di TokoKarsa POS",
        "Solusi Tepat",
        "Alasan Arsitektur"
      ],
      "rows": [
        [
          "Menghitung subtotal & pajak dari keranjang",
          "Derived State (const)",
          "Murni komputasi data, tidak menyentuh dunia luar"
        ],
        [
          "Mengirim POST /api/orders saat klik Bayar",
          "Event Handler (onClick)",
          "Dipicu aksi eksplisit user, bukan sinkronisasi pasif"
        ],
        [
          "Memuat daftar produk saat halaman dibuka / query berubah",
          "useEffect + AbortController",
          "Sinkronisasi state React dengan server eksternal"
        ],
        [
          "Shortcut keyboard F9 untuk buka modal bayar",
          "useEffect + removeEventListener",
          "Berinteraksi dengan objek global window"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Custom Hook useProductSearch Anti Race-Condition",
      "language": "tsx",
      "caption": "Pola standar industri yang menggabungkan debounce sederhana, AbortController, dan cleanup function.",
      "lines": [
        {
          "code": "export function useProductSearch(query: string) {",
          "syntaxFocus": "Custom Hook (awalan \"use\")",
          "explanation": "Fungsi pembungkus Hook yang wajib diawali kata \"use\" agar linter React memeriksa Rules of Hooks di dalamnya.",
          "whyUsed": "Memisahkan logika data-fetching dari komponen visual agar komponen UI pendek dan mudah diuji."
        },
        {
          "code": "  const [items, setItems] = useState<Product[]>([]);",
          "syntaxFocus": "State data hasil API",
          "explanation": "Menampung daftar produk yang berhasil diterima dari server backend.",
          "whyUsed": "Menjadi sumber data untuk daftar katalog kasir."
        },
        {
          "code": "  const [status, setStatus] = useState<\"loading\" | \"error\" | \"success\">(\"loading\");",
          "syntaxFocus": "Discriminated Union Status",
          "explanation": "Memodelkan status siklus jaringan dengan satu state enum union (bukan 3 boolean terpisah isLoading/isError/isDone).",
          "whyUsed": "Mencegah kondisi mustahil seperti isLoading === true sekaligus isError === true."
        },
        {
          "code": "  useEffect(() => {",
          "syntaxFocus": "useEffect(() => { ... }, [query])",
          "explanation": "Menjalankan efek samping sinkronisasi ke backend setiap kali kata kunci query berubah.",
          "whyUsed": "Otomatis mengambil ulang produk yang sesuai saat kasir mengetik pencarian."
        },
        {
          "code": "    const controller = new AbortController();",
          "syntaxFocus": "new AbortController()",
          "explanation": "Membuat objek pengendali pembatalan khusus untuk siklus efek kali ini.",
          "whyUsed": "Setiap kali query berubah, request lama bisa dibatalkan agar tidak menimpa hasil pencarian terbaru."
        },
        {
          "code": "    const timerId = window.setTimeout(async () => {",
          "syntaxFocus": "Debounce 250ms dengan setTimeout",
          "explanation": "Menunda pemanggilan API selama 250ms agar mengetik \"kopi\" (4 huruf) hanya mengirim 1 request, bukan 4 request.",
          "whyUsed": "Menghemat beban database PostgreSQL dan mencegah lag saat kasir mengetik cepat."
        },
        {
          "code": "      setStatus(\"loading\");",
          "syntaxFocus": "Transisi ke status loading",
          "explanation": "Memberi tahu UI untuk menampilkan indikator pemuatan saat request benar-benar dikirim.",
          "whyUsed": "Memberi umpan balik jujur ke pengguna bahwa pencarian sedang berjalan."
        },
        {
          "code": "      try {",
          "syntaxFocus": "try / catch di dalam callback async",
          "explanation": "Catatan penting: callback utama useEffect TIDAK boleh async; fungsi async harus dibuat di dalamnya.",
          "whyUsed": "useEffect hanya boleh mengembalikan undefined atau fungsi cleanup, bukan Promise."
        },
        {
          "code": "        const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`, { signal: controller.signal });",
          "syntaxFocus": "encodeURIComponent & signal",
          "explanation": "Mengamankan karakter khusus URL (seperti & atau spasi) sekaligus mengaitkan request ke sinyal pembatalan.",
          "whyUsed": "Mencegah query rusak jika produk mengandung tanda \"&\" dan memungkinkan pembatalan instan."
        },
        {
          "code": "        if (!res.ok) throw new Error(`HTTP ${res.status}`);",
          "syntaxFocus": "Guard res.ok",
          "explanation": "Melempar error secara manual saat server membalas status 404/500 karena fetch tidak otomatis reject.",
          "whyUsed": "Menghindari crash parsing JSON pada halaman error HTML."
        },
        {
          "code": "        const json: { data: Product[] } = await res.json();",
          "syntaxFocus": "Typed response JSON",
          "explanation": "Membaca isi respons JSON sesuai kontrak amplop API backend.",
          "whyUsed": "Menjaga konsistensi tipe data antara backend dan frontend."
        },
        {
          "code": "        setItems(json.data); setStatus(\"success\");",
          "syntaxFocus": "Commit data & status sukses",
          "explanation": "Memperbarui daftar produk dan menandai siklus pemuatan selesai.",
          "whyUsed": "Di-batch oleh React menjadi 1 kali re-render bersih."
        },
        {
          "code": "      } catch (err) {",
          "syntaxFocus": "Penanganan kegagalan & pembatalan",
          "explanation": "Menangkap error jaringan, error HTTP, maupun error pembatalan sengaja (AbortError).",
          "whyUsed": "Mencegah Unhandled Promise Rejection di browser."
        },
        {
          "code": "        if ((err as Error).name !== \"AbortError\") setStatus(\"error\");",
          "syntaxFocus": "Filter AbortError",
          "explanation": "Mengabaikan AbortError karena pembatalan request lama adalah perilaku normal, bukan kegagalan server.",
          "whyUsed": "Tanpa filter ini, layar kasir akan berkedip merah \"Gagal memuat\" setiap kali kasir mengetik huruf baru!"
        },
        {
          "code": "      }",
          "syntaxFocus": "Penutup try-catch",
          "explanation": "Mengakhiri blok penanganan request pencarian.",
          "whyUsed": "Semua jalur hasil (sukses, gagal, batal) sudah tertangani."
        },
        {
          "code": "    }, 250);",
          "syntaxFocus": "Durasi debounce 250ms",
          "explanation": "Menetapkan jeda 250 milidetik sebelum request benar-benar dilepas ke jaringan.",
          "whyUsed": "Titik ideal: terasa instan bagi manusia namun memangkas 70%+ request berlebih."
        },
        {
          "code": "    return () => { window.clearTimeout(timerId); controller.abort(); };",
          "syntaxFocus": "Cleanup Function (wajib!)",
          "explanation": "Berjalan otomatis sebelum efek berikutnya dijalankan atau saat komponen di-unmount: membatalkan timer dan fetch lama.",
          "whyUsed": "Menutup tuntas celah memory leak dan race condition."
        },
        {
          "code": "  }, [query]);",
          "syntaxFocus": "Dependency Array [query]",
          "explanation": "Memberi tahu React agar efek hanya dijalankan ulang ketika nilai query berubah.",
          "whyUsed": "Menghindari infinite loop fetch yang bisa menjatuhkan server."
        },
        {
          "code": "  return { items, status };",
          "syntaxFocus": "Return value Custom Hook",
          "explanation": "Mengembalikan data dan status bersih untuk dikonsumsi oleh komponen UI.",
          "whyUsed": "Komponen UI cukup memanggil const { items, status } = useProductSearch(query)."
        },
        {
          "code": "}",
          "syntaxFocus": "Penutup Custom Hook",
          "explanation": "Mengakhiri definisi hook pencarian produk.",
          "whyUsed": "Siap dipakai ulang lintas halaman POS."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menulis useEffect(async () => { ... }, [])",
        "mistake": "Fungsi async mengembalikan Promise, padahal React mengharapkan cleanup function, sehingga menimbulkan error runtime dan kebocoran resource.",
        "industryFix": "Buat fungsi async di dalam badan useEffect lalu panggil di sana."
      }
    ]
  },
  {
    "id": "f12-m4",
    "code": "12.4",
    "title": "Routing, State Global & Panduan Jujur: React SPA vs Next.js",
    "summary": "Membedakan Client State vs Server State, kapan Context API cukup atau berbahaya, serta membandingkan React + Vite (SPA) vs Next.js (SSR/RSC) tanpa terjebak hype.",
    "estimatedMinutes": 24,
    "paragraphs": [
      "Saat aplikasi tumbuh dari 1 layar menjadi banyak halaman (Kasir /pos, Inventaris /inventory, Laporan /reports, Login /login), Anda memerlukan Client-Side Routing (seperti React Router) yang mengubah URL browser lewat History API tanpa memuat ulang seluruh file HTML dari server. Transisi antarhalaman menjadi instan dan state sesi tetap terjaga.",
      "Jangan samakan semua state! Insinyur senior membagi state menjadi 3 jenis: (1) Local UI State (modal terbuka/tertutup, teks ketikan form — cukup pakai useState), (2) Global Client State (tema, data user login saat ini — cocok memakai React Context atau store ringan seperti Zustand), dan (3) Server Cache State (daftar produk, riwayat transaksi dari PostgreSQL — di aplikasi besar idealnya dikelola dengan pola caching seperti TanStack Query). Hati-hati menaruh data yang sering berubah (seperti ketikan search setiap milidetik) ke React Context di root aplikasi, karena setiap perubahan Context akan me-render ulang SELURUH komponen konsumennya.",
      "Sekarang, pertanyaan jujur yang sering membingungkan pemula: \"Haruskah saya memakai React + Vite (SPA) atau Next.js?\" React + Vite menghasilkan Single Page Application (CSR — Client-Side Rendering): browser menerima HTML kosong, lalu mengunduh bundel JS untuk menggambar layar. Ini SANGAT ideal, sederhana, cepat didebug, dan mudah di-deploy untuk aplikasi internal di balik login seperti Dashboard Admin, ERP, dan Aplikasi Kasir POS TokoKarsa yang tidak butuh Google Search mengindeks isi keranjang belanja.",
      "Sebaliknya, Next.js (App Router) menambahkan Server-Side Rendering (SSR) dan React Server Components (RSC): server Node.js merender komponen React langsung menjadi HTML jadi (dan bahkan bisa men-query database langsung di Server Component) sebelum dikirim ke browser, lalu browser melakukan Hydration (menyambungkan event listener klik pada HTML tersebut). Next.js unggul mutlak untuk toko online publik (e-commerce katalog publik), blog, portal berita, dan landing page yang wajib muncul di halaman pertama Google (SEO) dan memuat konten pertama (FCP) secepat kilat. Kelemahannya: kurva belajarnya lebih tinggi karena Anda harus terus sadar batas \"use client\" vs Server Component serta rawan Hydration Mismatch error."
    ],
    "table": {
      "caption": "Perbandingan Jujur: React + Vite (SPA) vs Next.js (Full-Stack SSR/RSC)",
      "headers": [
        "Aspek Evaluasi",
        "React + Vite (CSR / SPA)",
        "Next.js (SSR / RSC)"
      ],
      "rows": [
        [
          "SEO Google & Social Preview",
          "Lemah (HTML awal kosong)",
          "Sangat kuat (HTML utuh dari server)"
        ],
        [
          "Kesederhanaan Mental Model",
          "Tinggi (semua kode berjalan di browser)",
          "Lebih kompleks (batas Server vs \"use client\")"
        ],
        [
          "Pemisahan Backend API",
          "Jelas terpisah (Express / Go / Python)",
          "Terintegrasi dalam satu repo (Route Handlers / Server Actions)"
        ],
        [
          "Risiko Bug Umum",
          "Bundle besar jika tidak di-code-split",
          "Hydration mismatch & kebingungan caching server"
        ],
        [
          "Paling Cocok Untuk",
          "Kasir POS, Dashboard Admin, SaaS Internal",
          "E-Commerce Publik, Marketplace, Portal Konten"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Batas Server Component vs Client Component di Next.js (Referensi Arsitektur)",
      "language": "tsx",
      "caption": "Memahami mengapa Next.js memisahkan direktif \"use client\" agar Anda tidak bingung saat membaca kode Next.js buatan AI.",
      "lines": [
        {
          "code": "// File: app/catalog/page.tsx (Default: Server Component — berjalan di SERVER)",
          "syntaxFocus": "React Server Component (RSC)",
          "explanation": "Di Next.js App Router, semua komponen default-nya berjalan hanya di server dan kode sumbernya tidak dikirim ke browser.",
          "whyUsed": "Ukuran JavaScript yang diunduh browser menjadi sangat kecil dan koneksi database bisa dilakukan aman di server."
        },
        {
          "code": "export default async function CatalogPage() {",
          "syntaxFocus": "async function Component",
          "explanation": "Hanya Server Component yang boleh ditandai async dan melakukan await langsung di tubuh komponen.",
          "whyUsed": "Tidak perlu useEffect + loading spinner untuk data awal halaman publik."
        },
        {
          "code": "  const products = await db.query(\"SELECT id, sku, name, price FROM products\");",
          "syntaxFocus": "Akses DB langsung di Server",
          "explanation": "Query PostgreSQL dijalankan di server, sehingga kredensial DB tidak pernah bocor ke browser pengguna.",
          "whyUsed": "Mengurangi 1 putaran HTTP fetch ekstra dari browser ke API."
        },
        {
          "code": "  return <InteractivePosShell initialProducts={products.rows} />;",
          "syntaxFocus": "Mengoper data serializable ke Client",
          "explanation": "Server mengirim hasil data mentah (harus bisa di-JSON-kan) sebagai props ke komponen interaktif klien.",
          "whyUsed": "Menggabungkan kecepatan render awal server dengan interaktivitas penuh di browser."
        },
        {
          "code": "}",
          "syntaxFocus": "Akhir Server Component",
          "explanation": "Menutup komponen server halaman katalog.",
          "whyUsed": "Tidak boleh memakai useState, useEffect, atau onClick di dalam file ini."
        },
        {
          "code": "// File: components/InteractivePosShell.tsx",
          "syntaxFocus": "Pemisahan file Client",
          "explanation": "Komponen yang membutuhkan state, klik tombol, atau localStorage dipisahkan ke file sendiri.",
          "whyUsed": "Menjaga batas (boundary) antara kode server dan kode browser tetap eksplisit."
        },
        {
          "code": "\"use client\";",
          "syntaxFocus": "Direktif \"use client\"",
          "explanation": "Menandai bahwa komponen ini dan anak-anaknya akan di-bundle ke browser dan melalui proses Hydration.",
          "whyUsed": "Wajib ditulis di baris paling atas jika komponen memakai useState, useEffect, atau browser API."
        },
        {
          "code": "export function InteractivePosShell({ initialProducts }: { initialProducts: Product[] }) {",
          "syntaxFocus": "Menerima data awal dari server",
          "explanation": "Menerima daftar produk awal lalu mengaktifkan fitur keranjang, pencarian, dan interaksi tombol di browser.",
          "whyUsed": "Pola hibrida terbaik di Next.js: dorong \"use client\" sedalam mungkin ke daun komponen yang benar-benar interaktif."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Hydration Mismatch karena new Date() atau localStorage saat render pertama",
        "mistake": "Di Next.js SSR, server merender jam zona UTC sedangkan browser merender jam WIB — React langsung melempar Hydration Error.",
        "industryFix": "Baca API khusus browser (window, localStorage, jam lokal) di dalam useEffect setelah mount, atau pahami kapan cukup memakai React SPA."
      }
    ]
  },
  {
    "id": "f12-m6",
    "code": "12.6",
    "title": "4 Kondisi UI Produksi & Penguncian Anti Double-Submit",
    "summary": "Perbedaan mencolok antara demo buatan AI dan aplikasi produksi nyata: menangani Loading, Error + Retry, Empty State, serta mencegah transaksi terpotong dua kali.",
    "estimatedMinutes": 24,
    "paragraphs": [
      "Salah satu ciri paling kentara dari kode antarmuka buatan AI yang masih mentah adalah \"Happy Path Bias\": tampilan hanya dirancang untuk kondisi saat data sudah tersedia sempurna di jaringan lokal super cepat. Begitu dipakai di toko sungguhan dengan Wi-Fi kasir yang tersendat, aplikasi tampak membeku putih kosong, meledak saat katalog masih kosong, atau tidak memberi tahu kasir kenapa tombol bayar tidak bereaksi.",
      "Setiap layar yang berinteraksi dengan API atau database WAJIB merancang 4 Kondisi UI Produksi secara eksplisit: (1) Loading State (skeleton atau pesan memuat agar kasir tahu sistem bekerja), (2) Error State (pesan kegagalan yang jelas dalam bahasa manusia + tombol Coba Lagi), (3) Empty State (penjelasan ramah saat hasil pencarian nihil atau keranjang masih kosong + ajakan aksi), dan (4) Success State (tampilan data sesungguhnya).",
      "Masalah paling mahal di aplikasi kasir dan pembayaran adalah Double-Submit. Bayangkan koneksi sedang lambat 2 detik. Kasir mengklik tombol \"Proses Pembayaran\", lalu karena belum berubah ia mengklik lagi 2 kali secara refleks. Tanpa penguncian state isSubmitting, browser akan mengirim 3 request POST /api/orders berturut-turut, memotong stok 3 kali lipat, dan mencetak 3 struk kembar!",
      "Solusi pertahanan berlapis di frontend (yang nantinya diperkuat juga dengan Idempotency Key di backend pada Fase 4): segera kunci state setIsSubmitting(true) di baris pertama fungsi submit, nonaktifkan tombol (<button disabled={isSubmitting}>), ubah label tombol menjadi \"Memproses Transaksi...\", dan WAJIB buka kembali kunci di blok finally { setIsSubmitting(false); } agar tombol tidak mati selamanya jika jaringan terputus."
    ],
    "dissectedCode": {
      "title": "Bedah Submit Checkout Anti Double-Submit & Try-Finally",
      "language": "tsx",
      "caption": "Pola wajib untuk setiap tombol mutasi data (Bayar, Hapus, Simpan Stok) di aplikasi nyata.",
      "lines": [
        {
          "code": "const [isSubmitting, setIsSubmitting] = useState(false);",
          "syntaxFocus": "State pengunci mutasi",
          "explanation": "Flag boolean yang melacak apakah request checkout sedang dalam perjalanan menuju server.",
          "whyUsed": "Menjadi dasar untuk menonaktifkan tombol dan menampilkan feedback \"Memproses...\"."
        },
        {
          "code": "const [submitError, setSubmitError] = useState<string | null>(null);",
          "syntaxFocus": "State pesan error eksplisit",
          "explanation": "Menyimpan pesan kegagalan dari server (misal \"Stok Kopi sisa 1\") agar bisa ditampilkan di layar kasir.",
          "whyUsed": "Jangan pernah menelan error secara diam-diam di catch {} atau memakai window.alert()."
        },
        {
          "code": "async function handleCheckout() {",
          "syntaxFocus": "Handler submit transaksi",
          "explanation": "Fungsi async yang dipicu saat kasir menekan tombol Bayar.",
          "whyUsed": "Menangani siklus penuh request POST dan pembaruan UI pasca-transaksi."
        },
        {
          "code": "  if (isSubmitting || cart.length === 0) return;",
          "syntaxFocus": "Guard ganda di awal fungsi",
          "explanation": "Mencegah eksekusi ulang walaupun fungsi terpanggil lewat shortcut keyboard atau double-click cepat sebelum DOM re-render.",
          "whyUsed": "Perlindungan tambahan selain atribut disabled pada tombol."
        },
        {
          "code": "  setIsSubmitting(true);",
          "syntaxFocus": "Kunci tombol segera",
          "explanation": "Langsung mengunci status submit sebelum menunggu respons jaringan.",
          "whyUsed": "Memastikan klik kedua 100ms kemudian langsung diblokir."
        },
        {
          "code": "  setSubmitError(null);",
          "syntaxFocus": "Bersihkan error lama",
          "explanation": "Menghapus pesan kegagalan dari percobaan sebelumnya sebelum mengirim percobaan baru.",
          "whyUsed": "Agar kasir tidak bingung melihat pesan error basi saat mencoba ulang."
        },
        {
          "code": "  try {",
          "syntaxFocus": "Blok try-catch-finally",
          "explanation": "Membungkus operasi jaringan yang berisiko gagal.",
          "whyUsed": "Menjamin UI bisa pulih secara elegan ketika server down atau stok tidak cukup."
        },
        {
          "code": "    const res = await fetch(\"/api/orders\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ items: cart }) });",
          "syntaxFocus": "POST JSON hanya berisi SKU & qty",
          "explanation": "Mengirim daftar item ke backend untuk divalidasi harga & stoknya di server.",
          "whyUsed": "Harga total TIDAK dipercaya dari browser; server yang menghitung ulang dari PostgreSQL."
        },
        {
          "code": "    if (!res.ok) { const body = await res.json(); throw new Error(body.error?.message || \"Transaksi ditolak server\"); }",
          "syntaxFocus": "Ekstrak pesan error bisnis dari backend",
          "explanation": "Membaca pesan error spesifik dari server (misalnya status 409 Stok Kurang) lalu melemparnya ke catch.",
          "whyUsed": "Kasir mendapat penjelasan yang bisa ditindaklanjuti, bukan sekadar \"Error 409\"."
        },
        {
          "code": "    onOrderSuccess();",
          "syntaxFocus": "Reset keranjang & tampilkan struk",
          "explanation": "Hanya mengosongkan keranjang SETELAH server mengonfirmasi status 201 Created.",
          "whyUsed": "Jika jaringan gagal, keranjang kasir TIDAK hilang sehingga tinggal klik Ulangi."
        },
        {
          "code": "  } catch (err) {",
          "syntaxFocus": "Tangkap error jaringan / bisnis",
          "explanation": "Menyimpan pesan kegagalan ke state submitError agar tampil rapi di bawah tombol bayar.",
          "whyUsed": "Memberi visibilitas penuh saat gangguan jaringan terjadi."
        },
        {
          "code": "    setSubmitError(err instanceof Error ? err.message : \"Koneksi terputus. Coba lagi.\");",
          "syntaxFocus": "Type narrowing err instanceof Error",
          "explanation": "Memastikan objek error dibaca secara aman secara TypeScript.",
          "whyUsed": "Menghindari crash \"Cannot read properties of undefined\" di dalam blok catch."
        },
        {
          "code": "  } finally {",
          "syntaxFocus": "Blok finally (WAJIB!)",
          "explanation": "Selalu dijalankan baik transaksi sukses maupun gagal.",
          "whyUsed": "Jika setIsSubmitting(false) hanya ditaruh di dalam try, tombol Bayar akan membeku mati selamanya begitu terjadi satu error!"
        },
        {
          "code": "    setIsSubmitting(false);",
          "syntaxFocus": "Buka kembali pengunci tombol",
          "explanation": "Mengembalikan tombol ke keadaan siap dipakai lagi.",
          "whyUsed": "Kasir dapat langsung mencoba ulang atau melayani pelanggan berikutnya."
        },
        {
          "code": "  }",
          "syntaxFocus": "Penutup finally",
          "explanation": "Menutup struktur try-catch-finally.",
          "whyUsed": "Siklus hidup mutasi kini anti bocor dan anti beku."
        },
        {
          "code": "}",
          "syntaxFocus": "Penutup handleCheckout",
          "explanation": "Mengakhiri fungsi checkout yang aman untuk produksi.",
          "whyUsed": "Siap dipasangkan ke <button disabled={isSubmitting} onClick={handleCheckout}>."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menaruh setIsSubmitting(false) hanya di akhir blok try",
        "mistake": "Saat jaringan putus dan loncat ke catch, tombol tetap disabled selamanya sampai kasir me-refresh halaman (dan seluruh isi keranjang hilang!).",
        "industryFix": "Selalu lepaskan flag loading/submitting di dalam blok finally."
      }
    ]
  }
],
  challenge: createDraftChallenge(12, TITLE),
  scratchMission: createDraftScratchMission(12, TITLE),
  handsOnLab: createDraftHandsOnLab(12, TITLE),
  quiz: createDraftQuiz(12, TITLE),
};
