import type { RawPhaseModule } from '../types';

export const PHASE_3: RawPhaseModule = {
  id: 3,
  blockId: 'C',
  layer: 'Frontend Modern · React & Next.js',
  title: 'Arsitektur Frontend: React, State, Efek Samping & Next.js',
  shortTitle: 'React & State UI',
  subtitle:
    'Memahami bagaimana React merender ulang tampilan dari data (UI = f(state)), mengelola siklus hidup efek samping tanpa memory leak, memodelkan 4 kondisi UI produksi, dan memilih React SPA vs Next.js secara objektif.',
  estimatedMinutes: 145,
  posMilestone:
    'Layar Kasir TokoKarsa Interaktif (Pencarian Produk, Keranjang Reaktif, Validasi Stok & Submit Anti Dobel)',
  objectives: [
    'Memahami Virtual DOM, Reconciliation, JSX, dan aliran data searah (One-Way Data Flow) lewat Props read-only.',
    'Menguasai useState, updater function anti-stale, lifting state up, dan derived state agar tidak ada duplikasi sumber kebenaran.',
    'Menulis useEffect yang bersih dengan dependency array tepat, cleanup AbortController, serta mengekstrak Custom Hook.',
    'Membangun 4 kondisi UI produksi (Loading, Error, Empty, Success) dan mekanisme penguncian tombol anti double-submit.',
    'Memahami arsitektur React SPA vs Next.js (CSR, SSR, RSC, Hydration) tanpa bias tren.'
  ],
  simulatorId: 'react-state',
  simulatorTitle: 'Simulator Re-Render React & State Keranjang POS',
  simulatorSubtitle:
    'Uji bagaimana perubahan state memicu re-render komponen, bandingkan Derived State vs state duplikat, dan aktifkan pengunci anti double-submit saat checkout.',
  submodules: [
    {
      id: 'p3-m1',
      code: '3.1',
      title: 'Cara Kerja React: UI = f(state), JSX, Reconciliation & Props',
      summary:
        'Mengapa kita berhenti memanipulasi DOM secara manual dengan querySelector, bagaimana JSX dikompilasi menjadi objek JavaScript, dan mengapa Props bersifat read-only.',
      estimatedMinutes: 22,
      paragraphs: [
        'Di JavaScript murni (Vanilla JS), membangun aplikasi kasir yang kompleks sangat rentan bug sinkronisasi. Ketika kasir menambah 1 bungkus Kopi, Anda harus mencari elemen daftar keranjang dengan document.querySelector, membuat elemen <li> baru, mencari elemen subtotal, menghitung ulang teksnya, lalu memperbarui tombol bayar. Jika ada 12 bagian layar yang bergantung pada data keranjang, melupakan satu elemen saja akan membuat tampilan kasir tidak konsisten (misalnya total Rp50.000 padahal daftar item kosong).',
        'React menyelesaikan masalah tersebut lewat paradigma Deklaratif yang diringkas dalam satu rumus matematika: UI = f(state). Anda tidak lagi memberi perintah langkah demi langkah bagaimana mengubah DOM ("cari div ini, ganti teksnya"). Anda cukup mendeskripsikan seperti apa bentuk tampilan untuk suatu kondisi data saat ini. Setiap kali data (state) berubah, React menjalankan ulang fungsi komponen Anda untuk menghasilkan pohon deskripsi baru di memori (Virtual DOM), membandingkannya dengan pohon sebelumnya (proses Diffing / Reconciliation), lalu memperbarui HANYA node DOM asli yang benar-benar berubah.',
        'JSX (JavaScript XML) yang terlihat seperti HTML di dalam file .tsx sebenarnya bukan HTML. Saat proses build (Vite/esbuild/SWC), sintaks <ProductCard title="Kopi" /> diubah menjadi pemanggilan fungsi JavaScript React.createElement(ProductCard, { title: "Kopi" }). Aturan wajibnya: setiap komponen hanya boleh mengembalikan satu root element (atau dibungkus React Fragment <>...</>), atribut HTML memakai camelCase (className, htmlFor, onClick), dan ekspresi JavaScript ditaruh di dalam kurung kurawal { ... }.',
        'Untuk mengirim data dari komponen induk (Parent) ke anak (Child), React menggunakan Props. Prinsip sakral React adalah One-Way Data Flow (aliran data satu arah dari atas ke bawah) dan Props bersifat Read-Only (hanya baca). Komponen anak DILARANG mengubah props secara langsung (props.price = 0). Jika anak ingin meminta perubahan data (misalnya tombol "Tambah ke Keranjang" diklik), induk mengirimkan fungsi callback lewat props (onAddToCart) agar induk yang memperbarui state-nya sendiri.'
      ],
      analogy:
        'Bayangkan papan skor stadion digital. Anda tidak menyuruh petugas naik tangga mengganti lampu LED satu per satu (imperatif/DOM manual). Anda cukup memasukkan angka skor baru ke komputer pusat (state), dan papan skor secara otomatis menghitung lampu mana yang harus menyala atau padam (deklaratif/React).',
      bullets: [
        'Komponen React adalah fungsi JavaScript biasa yang namanya WAJIB diawali huruf kapital (PascalCase), misalnya ProductCard, agar React bisa membedakannya dari tag HTML bawaan seperti <div>.',
        'React Fragment (<> ... </>) digunakan untuk mengelompokkan beberapa elemen sejajar tanpa menambah <div> sampah ke pohon DOM.',
        'Rendering kondisional memakai ternary (isOutOfStock ? "Habis" : "Tersedia") atau logical AND — hati-hati dengan angka 0 pada {items.length && <List />} karena React akan merender angka "0" mentah di layar! Selalu tulis {items.length > 0 && <List />}.',
        'Props drilling terjadi jika data harus dioper menembus 5 lapis komponen yang tidak membutuhkannya; kita bisa mengatasinya lewat Komposisi Komponen (children prop) sebelum buru-buru memakai Context.'
      ],
      dissectedCode: {
        title: 'Bedah Komponen Produk Deklaratif & Props Read-Only',
        language: 'tsx',
        caption: 'Klik tiap baris untuk membedah TypeScript Props, JSX, rendering kondisional aman, dan callback ke Parent.',
        lines: [
          {
            code: 'interface ProductCardProps {',
            syntaxFocus: 'interface ProductCardProps',
            explanation: 'Mendefinisikan kontrak tipe data apa saja yang wajib dan opsional diterima komponen anak dari induknya.',
            whyUsed: 'Mencegah bug salah ketik nama prop atau lupa mengirim prop wajib saat komponen dipakai ulang di 10 halaman berbeda.'
          },
          {
            code: '  sku: string; name: string; price: number; stock: number;',
            syntaxFocus: 'sku / name / price / stock',
            explanation: 'Data primitif yang bersifat read-only dari komponen induk untuk dirender menjadi elemen visual.',
            whyUsed: 'Menjaga komponen tetap murni (pure): input props yang sama selalu menghasilkan tampilan yang sama.'
          },
          {
            code: '  onAdd: (sku: string) => void;',
            syntaxFocus: '(sku: string) => void',
            explanation: 'Fungsi callback yang dikirim dari Induk agar komponen anak bisa melaporkan peristiwa klik tanpa mengubah state secara ilegal.',
            whyUsed: 'Menegakkan One-Way Data Flow: data mengalir turun lewat props, event mengalir naik lewat callback.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup kontrak interface',
            explanation: 'Menutup deklarasi bentuk objek props sebelum dipakai pada parameter fungsi komponen.',
            whyUsed: 'Memisahkan kontrak tipe dari implementasi UI agar mudah dibaca saat code review.'
          },
          {
            code: 'export function ProductCard({ sku, name, price, stock, onAdd }: ProductCardProps) {',
            syntaxFocus: 'Destructuring { sku, name, ... } : ProductCardProps',
            explanation: 'Memecah objek props langsung di parameter fungsi sekaligus mengikatnya ke tipe ProductCardProps.',
            whyUsed: 'Lebih ringkas daripada mengetik props.name berulang kali dan langsung terlihat prop apa saja yang dipakai.'
          },
          {
            code: '  const isOutOfStock = stock <= 0;',
            syntaxFocus: 'const isOutOfStock (Nilai Turunan)',
            explanation: 'Menghitung flag boolean langsung saat render dari prop stock tanpa perlu membuat state tambahan.',
            whyUsed: 'Menjaga komponen tetap deterministik dan menghindari state yang bisa basi.'
          },
          {
            code: '  return (',
            syntaxFocus: 'return ( ... )',
            explanation: 'Mengembalikan pohon JSX (Virtual DOM) yang merepresentasikan UI komponen ini untuk nilai props saat ini.',
            whyUsed: 'Tanda kurung mencegah JavaScript Automatic Semicolon Insertion (ASI) memotong baris return yang kosong.'
          },
          {
            code: '    <article className="border p-4 rounded-md">',
            syntaxFocus: 'className vs class',
            explanation: 'Menggunakan tag semantik HTML5 <article> dan atribut className (bukan class karena class adalah kata kunci JS).',
            whyUsed: 'Setiap elemen JSX diterjemahkan ke properti objek DOM; properti DOM untuk kelas CSS memang bernama className.'
          },
          {
            code: '      <h3>{name}</h3>',
            syntaxFocus: '{name} Ekspresi JSX',
            explanation: 'Kurung kurawal menanamkan nilai variabel JavaScript ke dalam markup; React otomatis meng-escape string agar aman dari XSS.',
            whyUsed: 'Auto-escaping melindungi kasir dari injeksi script jahat jika ada nama produk berisi tag <script>.'
          },
          {
            code: '      <p>Rp {price.toLocaleString("id-ID")}</p>',
            syntaxFocus: 'price.toLocaleString("id-ID")',
            explanation: 'Memformat angka integer (18000) menjadi format rupiah yang manusiawi (18.000) hanya pada lapisan tampilan.',
            whyUsed: 'Data mentah di memori dan database tetap angka murni agar mudah dijumlahkan, pemformatan cukup di UI.'
          },
          {
            code: '      <button type="button" disabled={isOutOfStock} onClick={() => onAdd(sku)}>',
            syntaxFocus: 'onClick={() => onAdd(sku)}',
            explanation: 'Membungkus pemanggilan onAdd(sku) di dalam arrow function agar fungsi baru berjalan SAAT tombol diklik, bukan saat render.',
            whyUsed: 'Kesalahan pemula paling fatal adalah menulis onClick={onAdd(sku)} yang langsung mengeksekusi fungsi di tengah render dan menyebabkan infinite loop!'
          },
          {
            code: '        {isOutOfStock ? "Stok Habis" : "Tambah ke Keranjang"}',
            syntaxFocus: 'Ternary Operator ? :',
            explanation: 'Menampilkan label teks eksplisit berdasarkan ketersediaan stok (bukan sekadar memudarkan warna tombol).',
            whyUsed: 'Dual-coding aksesibilitas: kasir langsung membaca status stok dengan jelas.'
          },
          {
            code: '      </button></article>',
            syntaxFocus: 'Penutup elemen JSX',
            explanation: 'Menutup tombol dan pembungkus root <article> agar pohon JSX valid.',
            whyUsed: 'JSX bersifat ketat (seperti XML): setiap tag pembuka wajib punya pasangan penutup.'
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return JSX',
            explanation: 'Mengakhiri pengembalian pohon Virtual DOM dari komponen ProductCard.',
            whyUsed: 'React menerima hasil return ini untuk dibandingkan di tahap Reconciliation.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi komponen',
            explanation: 'Mengakhiri definisi komponen fungsional ProductCard.',
            whyUsed: 'Komponen kini bisa diimpor dan dirender berkali-kali di halaman katalog kasir.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menulis onClick={handleAdd(item.sku)} tanpa Arrow Function',
          mistake: 'Memanggil fungsi secara langsung di JSX membuat fungsi tereksekusi setiap kali komponen dirender, memicu loop re-render tak berujung.',
          industryFix: 'Selalu kirim referensi fungsi (onClick={handleReset}) atau bungkus dengan arrow function (onClick={() => handleAdd(item.sku)}).'
        },
        {
          title: 'Merender angka 0 secara tidak sengaja dengan &&',
          mistake: '{cart.length && <CartList />} mencetak angka "0" di layar ketika keranjang kosong.',
          industryFix: 'Konversi ke boolean eksplisit: {cart.length > 0 && <CartList />} atau gunakan ternary.'
        }
      ]
    },
    {
      id: 'p3-m2',
      code: '3.2',
      title: 'useState, Updater Function, Batching & Lifting State Up',
      summary:
        'Mengapa variabel lokal biasa tidak memicu render ulang, bahaya mutasi state secara langsung, aturan Functional Updater, dan cara menentukan lokasi kepemilikan state.',
      estimatedMinutes: 25,
      paragraphs: [
        'Mengapa kita tidak bisa memakai variabel biasa seperti let count = 0 di dalam komponen React? Ada dua alasan: pertama, setiap kali komponen merender ulang, seluruh fungsi komponen dijalankan lagi dari baris pertama sehingga variabel lokal biasa akan di-reset kembali ke 0. Kedua, mengubah variabel lokal tidak memberi tahu React bahwa tampilan perlu diperbarui. Hook useState menyelesaikan keduanya: React menyimpan nilai state di luar fungsi komponen agar bertahan antar-render, dan memberi fungsi setter (misalnya setCart) yang memberi sinyal ke React untuk menjadwalkan render ulang.',
        'Prinsip terpenting useState adalah Immutability dan Snapshot. Dalam satu siklus render, nilai state bersifat seperti foto polaroid (snapshot) yang tidak berubah meskipun Anda memanggil setCount(count + 1) tiga kali berturut-turut! Ketiga panggilan tersebut membaca snapshot count yang sama (misal 0), sehingga hasil akhirnya tetap 1, bukan 3. Jika pembaruan state baru bergantung pada nilai state sebelumnya, Anda WAJIB menggunakan Functional Updater: setCount((prev) => prev + 1).',
        'React 18+ melakukan Automatic Batching: jika dalam satu klik tombol Anda memanggil setCart(...), setDiscount(0), dan setMessage("Berhasil"), React tidak merender layar 3 kali, melainkan menggabungkannya menjadi 1 kali render efisien di akhir event handler.',
        'Bagaimana jika dua komponen bersaudara (Sibling)—misalnya ProductCatalog di kiri dan CartSidebar di kanan—sama-sama butuh data keranjang? Anda tidak bisa mengirim state ke samping. Solusinya adalah Lifting State Up: naikkan state cart ke induk terdekat yang menaungi keduanya (PosPage), lalu kirim data cart dan fungsi onAddToCart ke masing-masing anak lewat props. Prinsip ini menjamin hanya ada satu "Single Source of Truth" di aplikasi Anda.'
      ],
      table: {
        caption: 'Perbandingan Pola Pembaruan State pada Array & Objek (Immutability)',
        headers: ['Operasi Keranjang', 'Salah (Mutasi — React Tidak Tahu Berubah)', 'Benar (Immutabel — Referensi Baru)'],
        rows: [
          ['Tambah item baru', 'cart.push(newItem); setCart(cart);', 'setCart((prev) => [...prev, newItem]);'],
          ['Ubah qty satu item', 'item.qty += 1; setCart(cart);', 'setCart((prev) => prev.map((i) => i.sku === sku ? { ...i, qty: i.qty + 1 } : i));'],
          ['Hapus item', 'cart.splice(idx, 1); setCart(cart);', 'setCart((prev) => prev.filter((i) => i.sku !== sku));'],
          ['Ubah satu field objek', 'form.name = val; setForm(form);', 'setForm((prev) => ({ ...prev, name: val }));']
        ]
      },
      dissectedCode: {
        title: 'Bedah Fungsi Tambah Keranjang Immutabel dengan Functional Updater',
        language: 'tsx',
        caption: 'Pola produksi anti-stale state saat kasir memindai barcode dengan sangat cepat.',
        lines: [
          {
            code: 'const [cart, setCart] = useState<CartItem[]>([]);',
            syntaxFocus: 'useState<CartItem[]>([])',
            explanation: 'Mendeklarasikan state array keranjang dengan generic TypeScript <CartItem[]> dan nilai awal array kosong [].',
            whyUsed: 'Tanpa generic <CartItem[]>, TypeScript akan mengira tipe cart adalah never[] sehingga menolak item baru.'
          },
          {
            code: 'function handleAddItem(product: Product) {',
            syntaxFocus: 'Event handler di komponen induk',
            explanation: 'Fungsi yang akan dikirim sebagai prop onAdd ke komponen katalog produk (Lifting State Up).',
            whyUsed: 'Memusatkan seluruh logika perubahan keranjang di satu tempat agar mudah diaudit.'
          },
          {
            code: '  setCart((prevCart) => {',
            syntaxFocus: '(prevCart) => { ... }',
            explanation: 'Menggunakan Functional Updater agar selalu membaca state keranjang paling mutakhir dari antrean React.',
            whyUsed: 'Jika scanner barcode memindai 2 item dalam 10 milidetik, tidak ada item yang tertimpa atau hilang (anti stale closure).'
          },
          {
            code: '    const existing = prevCart.find((item) => item.sku === product.sku);',
            syntaxFocus: 'prevCart.find(...)',
            explanation: 'Mengecek apakah produk dengan SKU yang sama sudah ada di keranjang.',
            whyUsed: 'Di aplikasi kasir, memindai produk yang sama 2 kali harus menaikkan qty menjadi 2, bukan membuat 2 baris kembar.'
          },
          {
            code: '    if (existing) {',
            syntaxFocus: 'Percabangan item sudah ada',
            explanation: 'Jika produk sudah ditemukan di keranjang, kita hanya perlu menambah kuantitasnya dengan menjaga batas stok.',
            whyUsed: 'Menghindari duplikasi SKU yang akan merusak perhitungan diskon dan pengurangan stok.'
          },
          {
            code: '      if (existing.qty >= product.stock) return prevCart;',
            syntaxFocus: 'Guard clause batas stok & return prevCart',
            explanation: 'Mengembalikan referensi array lama persis seperti semula jika kuantitas sudah mencapai batas stok.',
            whyUsed: 'Mengembalikan referensi yang identik (Object.is) membuat React melewati re-render yang tidak perlu.'
          },
          {
            code: '      return prevCart.map((item) =>',
            syntaxFocus: 'prevCart.map(...)',
            explanation: 'Membuat array baru dengan menyalin semua item lama dan mengganti objek pada item yang cocok.',
            whyUsed: 'Tidak pernah memutasi prevCart secara langsung agar React mendeteksi perubahan referensi.'
          },
          {
            code: '        item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item',
            syntaxFocus: '{ ...item, qty: item.qty + 1 }',
            explanation: 'Spread operator membuat salinan objek baru dengan field qty yang dinaikkan 1.',
            whyUsed: 'Memastikan objek item lama tetap utuh untuk perbandingan memori dan fitur Undo/Time-travel debugging.'
          },
          {
            code: '      );',
            syntaxFocus: 'Akhir return .map()',
            explanation: 'Mengembalikan array keranjang baru hasil pemetaan kepada React.',
            whyUsed: 'React menjadwalkan pembaruan tampilan baris item dan subtotal secara atomik.'
          },
          {
            code: '    }',
            syntaxFocus: 'Akhir blok if (existing)',
            explanation: 'Jika produk belum ada di keranjang, eksekusi lanjut ke baris penambahan item baru.',
            whyUsed: 'Alur kontrol flat (early return) jauh lebih mudah dibaca daripada nested if-else berlapis.'
          },
          {
            code: '    return [...prevCart, { sku: product.sku, name: product.name, unitPrice: product.price, qty: 1 }];',
            syntaxFocus: '[...prevCart, newItem]',
            explanation: 'Membuat array baru berisi seluruh item sebelumnya ditambah 1 item baru di ujung akhir.',
            whyUsed: 'Pengganti .push() yang aman secara immutabel di ekosistem React.'
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup setCart updater',
            explanation: 'Menutup pemanggilan fungsi setter state.',
            whyUsed: 'Setelah fungsi ini selesai, React membandingkan Virtual DOM dan memperbarui layar kasir.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup handleAddItem',
            explanation: 'Mengakhiri fungsi handler penambahan produk.',
            whyUsed: 'Siap diteruskan ke <ProductCard onAdd={handleAddItem} />.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengubah array dengan .push() lalu setCart(cart)',
          mistake: 'Karena referensi memori array cart tetap sama, React mengira tidak ada perubahan dan layar kasir membeku tidak ikut ter-update.',
          industryFix: 'Selalu ciptakan array/objek baru menggunakan spread ([...prev, item]), .map(), atau .filter().'
        }
      ]
    },
    {
      id: 'p3-m3',
      code: '3.3',
      title: 'Derived State, List Rendering (key Stabil) & Controlled Forms',
      summary:
        'Menghilangkan bug sinkronisasi dengan tidak menyimpan nilai turunan di state, bahaya memakai index sebagai key, serta pola Controlled Input untuk form kasir.',
      estimatedMinutes: 24,
      paragraphs: [
        'Salah satu kesalahan arsitektur paling umum yang sering dihasilkan kode AI pemula adalah menyimpan Derived State (nilai turunan) ke dalam useState + useEffect. Contohnya: menyimpan cart di satu state, lalu membuat state terpisah const [totalPrice, setTotalPrice] = useState(0) yang diperbarui lewat useEffect setiap kali cart berubah. Pola ini menyebabkan double-render (layar sempat berkedip menampilkan total lama sebelum effect jalan) dan menciptakan risiko data tidak sinkron.',
        'Prinsip utama dalam pengelolaan state React: apabila sebuah nilai dapat dihitung langsung dari `props` atau `state` yang sudah ada saat proses render, nilai tersebut tidak perlu disimpan dalam `useState` terpisah. Cukup hitung dengan variabel biasa, misalnya `const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)`. Gunakan `useMemo` hanya jika komputasinya benar-benar berat.',
        'Saat merender daftar produk atau baris keranjang dengan .map(), React mewajibkan atribut key yang unik dan stabil di antara saudara-saudaranya. Jangan gunakan indeks array (key={index}) jika daftar bisa difilter, diurutkan, atau dihapus di tengah! Ketika item ke-0 dihapus, item ke-1 bergeser menjadi indeks 0, dan React akan keliru mempertahankan state input/fokus milik item lama pada item baru. Selalu gunakan ID stabil dari database seperti item.sku atau item.id.',
        'Untuk formulir (pencarian produk, input nominal uang tunai, form tambah stok), standar React adalah Controlled Component: nilai <input value={cashInput} /> dikendalikan 100% oleh state React, dan setiap ketikan memperbarui state lewat onChange={(e) => setCashInput(e.target.value)}. Dengan cara ini, Anda bisa langsung melakukan validasi real-time (misalnya mengecek apakah uang tunai kurang dari total belanja) dan menonaktifkan tombol Bayar secara instan.'
      ],
      dissectedCode: {
        title: 'Bedah Derived State, Controlled Input & Key Stabil pada Keranjang POS',
        language: 'tsx',
        caption: 'Perhatikan bagaimana subtotal, pajak, dan kembalian dihitung murni tanpa useEffect tambahan.',
        lines: [
          {
            code: 'const [query, setQuery] = useState("");',
            syntaxFocus: 'Controlled search state',
            explanation: 'Menyimpan kata kunci pencarian kasir sebagai satu-satunya sumber kebenaran kotak pencarian.',
            whyUsed: 'Memungkinkan tombol "Bersihkan Pencarian" mereset kotak input cukup dengan setQuery("").'
          },
          {
            code: 'const [cashText, setCashText] = useState("");',
            syntaxFocus: 'Input angka disimpan sebagai string',
            explanation: 'Menyimpan teks input uang tunai sebagai string agar pengguna bebas menghapus angka hingga kosong tanpa terjebak "0" membandel.',
            whyUsed: 'Mengonversi input number secara prematur saat mengetik sering merusak pengalaman kasir ketika menghapus digit.'
          },
          {
            code: 'const filteredProducts = products.filter((p) =>',
            syntaxFocus: 'Derived State (tanpa useState)',
            explanation: 'Menghitung daftar produk tersaring langsung selama render dari gabungan props products dan state query.',
            whyUsed: 'Mustahil terjadi bug "daftar tersaring tertinggal dari kata kunci" karena selalu dihitung ulang serentak.'
          },
          {
            code: '  p.name.toLowerCase().includes(query.trim().toLowerCase())',
            syntaxFocus: '.toLowerCase() & .trim()',
            explanation: 'Menyamakan huruf besar-kecil dan membuang spasi berlebih di awal/akhir kata kunci pencarian.',
            whyUsed: 'Kasir yang mengetik " kopi " tetap menemukan "Kopi Arabika 250g".'
          },
          {
            code: ');',
            syntaxFocus: 'Akhir filter produk',
            explanation: 'Menghasilkan array baru berisi produk yang cocok dengan pencarian saat ini.',
            whyUsed: 'Array asli products sama sekali tidak berubah atau termutasi.'
          },
          {
            code: 'const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);',
            syntaxFocus: 'Derived subtotal dengan .reduce()',
            explanation: 'Menghitung total belanja secara deterministik langsung dari array cart.',
            whyUsed: 'Menghilangkan kebutuhan useEffect untuk menyinkronkan total belanja.'
          },
          {
            code: 'const cashReceived = Number(cashText.replace(/[^0-9]/g, "")) || 0;',
            syntaxFocus: 'Sanitasi digit & fallback || 0',
            explanation: 'Membuang karakter selain angka (titik/huruf) sebelum diubah menjadi number, dengan fallback aman 0 jika kosong/NaN.',
            whyUsed: 'Mencegah tampilan "Kembalian: Rp NaN" di layar kasir saat input dikosongkan.'
          },
          {
            code: 'const changeDue = cashReceived - subtotal;',
            syntaxFocus: 'Derived changeDue',
            explanation: 'Menghitung uang kembalian (atau kekurangan jika negatif) langsung di fase render.',
            whyUsed: 'Bisa langsung dipakai untuk validasi tombol bayar: disabled={cart.length === 0 || changeDue < 0}.'
          },
          {
            code: '{cart.map((item) => (',
            syntaxFocus: 'List Rendering .map()',
            explanation: 'Memetakan setiap objek item keranjang menjadi satu elemen baris <li> JSX.',
            whyUsed: 'Setiap penambahan atau penghapusan elemen otomatis direfleksikan ke DOM.'
          },
          {
            code: '  <li key={item.sku} className="flex justify-between py-2">',
            syntaxFocus: 'key={item.sku} (Identitas Stabil)',
            explanation: 'Memberikan identitas unik berbasis kode SKU produk (BUKAN indeks array) agar React mengenali baris mana yang dihapus/diubah.',
            whyUsed: 'Menjaga performa diffing tetap optimal dan mencegah state komponen anak tertukar antar-baris.'
          },
          {
            code: '    <span>{item.name} x {item.qty}</span>',
            syntaxFocus: 'Interpolasi nama & kuantitas',
            explanation: 'Menampilkan ringkasan baris belanja yang terbaca jelas oleh kasir.',
            whyUsed: 'Simpel, eksplisit, dan mudah dipindai mata di jam sibuk toko.'
          },
          {
            code: '  </li>',
            syntaxFocus: 'Penutup baris item',
            explanation: 'Menutup satu item dalam daftar keranjang.',
            whyUsed: 'Struktur list semantik <ul>/<li> membantu navigasi keyboard dan screen reader.'
          },
          {
            code: '))}',
            syntaxFocus: 'Penutup .map()',
            explanation: 'Mengakhiri ekspresi rendering daftar keranjang.',
            whyUsed: 'Mengembalikan array elemen JSX yang dipahami oleh mesin render React.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menyimpan hasil filter atau total ke useState terpisah',
          mistake: 'Menulis const [filtered, setFiltered] = useState([]) + useEffect untuk menyinkronkannya menyebabkan double render dan kode rawan lupa update.',
          industryFix: 'Hitung langsung sebagai const di tubuh komponen (Derived State).'
        },
        {
          title: 'Memakai key={index} pada daftar yang bisa dihapus',
          mistake: 'Menghapus item pertama membuat input atau animasi baris kedua mewarisi state milik item pertama.',
          industryFix: 'Gunakan primary key stabil seperti item.id atau item.sku.'
        }
      ]
    },
    {
      id: 'p3-m4',
      code: '3.4',
      title: 'useEffect, Dependency Array, Cleanup & Custom Hooks',
      summary:
        'Kapan useEffect benar-benar diperlukan (dan kapan justru salah pakai), mencegah Race Condition pencarian dengan AbortController, serta merapikan logika ke Custom Hook.',
      estimatedMinutes: 26,
      paragraphs: [
        'Hook useEffect adalah fitur React yang paling sering disalahgunakan. Tujuan sejati useEffect BUKAN untuk merespons klik tombol atau menghitung nilai turunan—melainkan untuk menyinkronkan komponen React dengan sistem di luar React: memanggil API jaringan (fetch), mendaftarkan event listener keyboard global (seperti tombol F2 untuk fokus pencarian barcode), menyinkronkan localStorage, atau menjalankan timer setInterval.',
        'Argumen kedua useEffect adalah Dependency Array ([dep1, dep2]). Jika array kosong [], efek berjalan sekali saat komponen pertama kali muncul (mount). Jika diisi [query], efek berjalan saat mount DAN setiap kali nilai query berubah. Jika Anda lupa mencantumkan variabel yang dipakai di dalam efek, Anda akan terjebak bug Stale Closure (efek membaca nilai lama). Sebaliknya, jika Anda mengabaikan dependency array sama sekali (tidak menaruh []), efek berjalan di SETIAP render dan bisa memicu panggilan API tak terbatas (DDoS ke server sendiri!).',
        'Setiap efek yang berlangganan resource atau melakukan request jaringan WAJIB mengembalikan Cleanup Function (return () => { ... }). Pada kotak pencarian produk ke API, bayangkan kasir mengetik "ko" (request lambat 800ms) lalu cepat mengetik "kopi" (request cepat 100ms). Tanpa pembatalan, respons "kopi" tiba lebih dulu lalu 700ms kemudian ditimpa oleh hasil "ko" yang basi! Inilah Race Condition di frontend. Memanggil controller.abort() di cleanup function membatalkan request sebelumnya secara bersih.',
        'Ketika sebuah komponen mulai penuh dengan 40 baris logika fetch + loading + error + AbortController, ekstraklah logika tersebut ke Custom Hook (fungsi yang diawali kata "use", misalnya useProductSearch(query)). Dengan Custom Hook, komponen UI tetap bersih fokus pada tampilan, sementara logika jaringan bisa dipakai ulang di layar Kasir maupun layar Gudang.'
      ],
      table: {
        caption: 'Kapan Menggunakan useEffect vs Event Handler vs Derived State',
        headers: ['Skenario di TokoKarsa POS', 'Solusi Tepat', 'Alasan Arsitektur'],
        rows: [
          ['Menghitung subtotal & pajak dari keranjang', 'Derived State (const)', 'Murni komputasi data, tidak menyentuh dunia luar'],
          ['Mengirim POST /api/orders saat klik Bayar', 'Event Handler (onClick)', 'Dipicu aksi eksplisit user, bukan sinkronisasi pasif'],
          ['Memuat daftar produk saat halaman dibuka / query berubah', 'useEffect + AbortController', 'Sinkronisasi state React dengan server eksternal'],
          ['Shortcut keyboard F9 untuk buka modal bayar', 'useEffect + removeEventListener', 'Berinteraksi dengan objek global window']
        ]
      },
      dissectedCode: {
        title: 'Bedah Custom Hook useProductSearch Anti Race-Condition',
        language: 'tsx',
        caption: 'Pola standar industri yang menggabungkan debounce sederhana, AbortController, dan cleanup function.',
        lines: [
          {
            code: 'export function useProductSearch(query: string) {',
            syntaxFocus: 'Custom Hook (awalan "use")',
            explanation: 'Fungsi pembungkus Hook yang wajib diawali kata "use" agar linter React memeriksa Rules of Hooks di dalamnya.',
            whyUsed: 'Memisahkan logika data-fetching dari komponen visual agar komponen UI pendek dan mudah diuji.'
          },
          {
            code: '  const [items, setItems] = useState<Product[]>([]);',
            syntaxFocus: 'State data hasil API',
            explanation: 'Menampung daftar produk yang berhasil diterima dari server backend.',
            whyUsed: 'Menjadi sumber data untuk daftar katalog kasir.'
          },
          {
            code: '  const [status, setStatus] = useState<"loading" | "error" | "success">("loading");',
            syntaxFocus: 'Discriminated Union Status',
            explanation: 'Memodelkan status siklus jaringan dengan satu state enum union (bukan 3 boolean terpisah isLoading/isError/isDone).',
            whyUsed: 'Mencegah kondisi mustahil seperti isLoading === true sekaligus isError === true.'
          },
          {
            code: '  useEffect(() => {',
            syntaxFocus: 'useEffect(() => { ... }, [query])',
            explanation: 'Menjalankan efek samping sinkronisasi ke backend setiap kali kata kunci query berubah.',
            whyUsed: 'Otomatis mengambil ulang produk yang sesuai saat kasir mengetik pencarian.'
          },
          {
            code: '    const controller = new AbortController();',
            syntaxFocus: 'new AbortController()',
            explanation: 'Membuat objek pengendali pembatalan khusus untuk siklus efek kali ini.',
            whyUsed: 'Setiap kali query berubah, request lama bisa dibatalkan agar tidak menimpa hasil pencarian terbaru.'
          },
          {
            code: '    const timerId = window.setTimeout(async () => {',
            syntaxFocus: 'Debounce 250ms dengan setTimeout',
            explanation: 'Menunda pemanggilan API selama 250ms agar mengetik "kopi" (4 huruf) hanya mengirim 1 request, bukan 4 request.',
            whyUsed: 'Menghemat beban database PostgreSQL dan mencegah lag saat kasir mengetik cepat.'
          },
          {
            code: '      setStatus("loading");',
            syntaxFocus: 'Transisi ke status loading',
            explanation: 'Memberi tahu UI untuk menampilkan indikator pemuatan saat request benar-benar dikirim.',
            whyUsed: 'Memberi umpan balik jujur ke pengguna bahwa pencarian sedang berjalan.'
          },
          {
            code: '      try {',
            syntaxFocus: 'try / catch di dalam callback async',
            explanation: 'Catatan penting: callback utama useEffect TIDAK boleh async; fungsi async harus dibuat di dalamnya.',
            whyUsed: 'useEffect hanya boleh mengembalikan undefined atau fungsi cleanup, bukan Promise.'
          },
          {
            code: '        const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`, { signal: controller.signal });',
            syntaxFocus: 'encodeURIComponent & signal',
            explanation: 'Mengamankan karakter khusus URL (seperti & atau spasi) sekaligus mengaitkan request ke sinyal pembatalan.',
            whyUsed: 'Mencegah query rusak jika produk mengandung tanda "&" dan memungkinkan pembatalan instan.'
          },
          {
            code: '        if (!res.ok) throw new Error(`HTTP ${res.status}`);',
            syntaxFocus: 'Guard res.ok',
            explanation: 'Melempar error secara manual saat server membalas status 404/500 karena fetch tidak otomatis reject.',
            whyUsed: 'Menghindari crash parsing JSON pada halaman error HTML.'
          },
          {
            code: '        const json: { data: Product[] } = await res.json();',
            syntaxFocus: 'Typed response JSON',
            explanation: 'Membaca isi respons JSON sesuai kontrak amplop API backend.',
            whyUsed: 'Menjaga konsistensi tipe data antara backend dan frontend.'
          },
          {
            code: '        setItems(json.data); setStatus("success");',
            syntaxFocus: 'Commit data & status sukses',
            explanation: 'Memperbarui daftar produk dan menandai siklus pemuatan selesai.',
            whyUsed: 'Di-batch oleh React menjadi 1 kali re-render bersih.'
          },
          {
            code: '      } catch (err) {',
            syntaxFocus: 'Penanganan kegagalan & pembatalan',
            explanation: 'Menangkap error jaringan, error HTTP, maupun error pembatalan sengaja (AbortError).',
            whyUsed: 'Mencegah Unhandled Promise Rejection di browser.'
          },
          {
            code: '        if ((err as Error).name !== "AbortError") setStatus("error");',
            syntaxFocus: 'Filter AbortError',
            explanation: 'Mengabaikan AbortError karena pembatalan request lama adalah perilaku normal, bukan kegagalan server.',
            whyUsed: 'Tanpa filter ini, layar kasir akan berkedip merah "Gagal memuat" setiap kali kasir mengetik huruf baru!'
          },
          {
            code: '      }',
            syntaxFocus: 'Penutup try-catch',
            explanation: 'Mengakhiri blok penanganan request pencarian.',
            whyUsed: 'Semua jalur hasil (sukses, gagal, batal) sudah tertangani.'
          },
          {
            code: '    }, 250);',
            syntaxFocus: 'Durasi debounce 250ms',
            explanation: 'Menetapkan jeda 250 milidetik sebelum request benar-benar dilepas ke jaringan.',
            whyUsed: 'Titik ideal: terasa instan bagi manusia namun memangkas 70%+ request berlebih.'
          },
          {
            code: '    return () => { window.clearTimeout(timerId); controller.abort(); };',
            syntaxFocus: 'Cleanup Function (wajib!)',
            explanation: 'Berjalan otomatis sebelum efek berikutnya dijalankan atau saat komponen di-unmount: membatalkan timer dan fetch lama.',
            whyUsed: 'Menutup tuntas celah memory leak dan race condition.'
          },
          {
            code: '  }, [query]);',
            syntaxFocus: 'Dependency Array [query]',
            explanation: 'Memberi tahu React agar efek hanya dijalankan ulang ketika nilai query berubah.',
            whyUsed: 'Menghindari infinite loop fetch yang bisa menjatuhkan server.'
          },
          {
            code: '  return { items, status };',
            syntaxFocus: 'Return value Custom Hook',
            explanation: 'Mengembalikan data dan status bersih untuk dikonsumsi oleh komponen UI.',
            whyUsed: 'Komponen UI cukup memanggil const { items, status } = useProductSearch(query).'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Custom Hook',
            explanation: 'Mengakhiri definisi hook pencarian produk.',
            whyUsed: 'Siap dipakai ulang lintas halaman POS.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menulis useEffect(async () => { ... }, [])',
          mistake: 'Fungsi async mengembalikan Promise, padahal React mengharapkan cleanup function, sehingga menimbulkan error runtime dan kebocoran resource.',
          industryFix: 'Buat fungsi async di dalam badan useEffect lalu panggil di sana.'
        }
      ]
    },
    {
      id: 'p3-m5',
      code: '3.5',
      title: '4 Kondisi UI Produksi & Penguncian Anti Double-Submit',
      summary:
        'Perbedaan mencolok antara demo buatan AI dan aplikasi produksi nyata: menangani Loading, Error + Retry, Empty State, serta mencegah transaksi terpotong dua kali.',
      estimatedMinutes: 24,
      includeSimulator: true,
      paragraphs: [
        'Salah satu ciri paling kentara dari kode antarmuka buatan AI yang masih mentah adalah "Happy Path Bias": tampilan hanya dirancang untuk kondisi saat data sudah tersedia sempurna di jaringan lokal super cepat. Begitu dipakai di toko sungguhan dengan Wi-Fi kasir yang tersendat, aplikasi tampak membeku putih kosong, meledak saat katalog masih kosong, atau tidak memberi tahu kasir kenapa tombol bayar tidak bereaksi.',
        'Setiap layar yang berinteraksi dengan API atau database WAJIB merancang 4 Kondisi UI Produksi secara eksplisit: (1) Loading State (skeleton atau pesan memuat agar kasir tahu sistem bekerja), (2) Error State (pesan kegagalan yang jelas dalam bahasa manusia + tombol Coba Lagi), (3) Empty State (penjelasan ramah saat hasil pencarian nihil atau keranjang masih kosong + ajakan aksi), dan (4) Success State (tampilan data sesungguhnya).',
        'Masalah paling mahal di aplikasi kasir dan pembayaran adalah Double-Submit. Bayangkan koneksi sedang lambat 2 detik. Kasir mengklik tombol "Proses Pembayaran", lalu karena belum berubah ia mengklik lagi 2 kali secara refleks. Tanpa penguncian state isSubmitting, browser akan mengirim 3 request POST /api/orders berturut-turut, memotong stok 3 kali lipat, dan mencetak 3 struk kembar!',
        'Solusi pertahanan berlapis di frontend (yang nantinya diperkuat juga dengan Idempotency Key di backend pada Fase 4): segera kunci state setIsSubmitting(true) di baris pertama fungsi submit, nonaktifkan tombol (<button disabled={isSubmitting}>), ubah label tombol menjadi "Memproses Transaksi...", dan WAJIB buka kembali kunci di blok finally { setIsSubmitting(false); } agar tombol tidak mati selamanya jika jaringan terputus.'
      ],
      dissectedCode: {
        title: 'Bedah Submit Checkout Anti Double-Submit & Try-Finally',
        language: 'tsx',
        caption: 'Pola wajib untuk setiap tombol mutasi data (Bayar, Hapus, Simpan Stok) di aplikasi nyata.',
        lines: [
          {
            code: 'const [isSubmitting, setIsSubmitting] = useState(false);',
            syntaxFocus: 'State pengunci mutasi',
            explanation: 'Flag boolean yang melacak apakah request checkout sedang dalam perjalanan menuju server.',
            whyUsed: 'Menjadi dasar untuk menonaktifkan tombol dan menampilkan feedback "Memproses...".'
          },
          {
            code: 'const [submitError, setSubmitError] = useState<string | null>(null);',
            syntaxFocus: 'State pesan error eksplisit',
            explanation: 'Menyimpan pesan kegagalan dari server (misal "Stok Kopi sisa 1") agar bisa ditampilkan di layar kasir.',
            whyUsed: 'Jangan pernah menelan error secara diam-diam di catch {} atau memakai window.alert().'
          },
          {
            code: 'async function handleCheckout() {',
            syntaxFocus: 'Handler submit transaksi',
            explanation: 'Fungsi async yang dipicu saat kasir menekan tombol Bayar.',
            whyUsed: 'Menangani siklus penuh request POST dan pembaruan UI pasca-transaksi.'
          },
          {
            code: '  if (isSubmitting || cart.length === 0) return;',
            syntaxFocus: 'Guard ganda di awal fungsi',
            explanation: 'Mencegah eksekusi ulang walaupun fungsi terpanggil lewat shortcut keyboard atau double-click cepat sebelum DOM re-render.',
            whyUsed: 'Perlindungan tambahan selain atribut disabled pada tombol.'
          },
          {
            code: '  setIsSubmitting(true);',
            syntaxFocus: 'Kunci tombol segera',
            explanation: 'Langsung mengunci status submit sebelum menunggu respons jaringan.',
            whyUsed: 'Memastikan klik kedua 100ms kemudian langsung diblokir.'
          },
          {
            code: '  setSubmitError(null);',
            syntaxFocus: 'Bersihkan error lama',
            explanation: 'Menghapus pesan kegagalan dari percobaan sebelumnya sebelum mengirim percobaan baru.',
            whyUsed: 'Agar kasir tidak bingung melihat pesan error basi saat mencoba ulang.'
          },
          {
            code: '  try {',
            syntaxFocus: 'Blok try-catch-finally',
            explanation: 'Membungkus operasi jaringan yang berisiko gagal.',
            whyUsed: 'Menjamin UI bisa pulih secara elegan ketika server down atau stok tidak cukup.'
          },
          {
            code: '    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: cart }) });',
            syntaxFocus: 'POST JSON hanya berisi SKU & qty',
            explanation: 'Mengirim daftar item ke backend untuk divalidasi harga & stoknya di server.',
            whyUsed: 'Harga total TIDAK dipercaya dari browser; server yang menghitung ulang dari PostgreSQL.'
          },
          {
            code: '    if (!res.ok) { const body = await res.json(); throw new Error(body.error?.message || "Transaksi ditolak server"); }',
            syntaxFocus: 'Ekstrak pesan error bisnis dari backend',
            explanation: 'Membaca pesan error spesifik dari server (misalnya status 409 Stok Kurang) lalu melemparnya ke catch.',
            whyUsed: 'Kasir mendapat penjelasan yang bisa ditindaklanjuti, bukan sekadar "Error 409".'
          },
          {
            code: '    onOrderSuccess();',
            syntaxFocus: 'Reset keranjang & tampilkan struk',
            explanation: 'Hanya mengosongkan keranjang SETELAH server mengonfirmasi status 201 Created.',
            whyUsed: 'Jika jaringan gagal, keranjang kasir TIDAK hilang sehingga tinggal klik Ulangi.'
          },
          {
            code: '  } catch (err) {',
            syntaxFocus: 'Tangkap error jaringan / bisnis',
            explanation: 'Menyimpan pesan kegagalan ke state submitError agar tampil rapi di bawah tombol bayar.',
            whyUsed: 'Memberi visibilitas penuh saat gangguan jaringan terjadi.'
          },
          {
            code: '    setSubmitError(err instanceof Error ? err.message : "Koneksi terputus. Coba lagi.");',
            syntaxFocus: 'Type narrowing err instanceof Error',
            explanation: 'Memastikan objek error dibaca secara aman secara TypeScript.',
            whyUsed: 'Menghindari crash "Cannot read properties of undefined" di dalam blok catch.'
          },
          {
            code: '  } finally {',
            syntaxFocus: 'Blok finally (WAJIB!)',
            explanation: 'Selalu dijalankan baik transaksi sukses maupun gagal.',
            whyUsed: 'Jika setIsSubmitting(false) hanya ditaruh di dalam try, tombol Bayar akan membeku mati selamanya begitu terjadi satu error!'
          },
          {
            code: '    setIsSubmitting(false);',
            syntaxFocus: 'Buka kembali pengunci tombol',
            explanation: 'Mengembalikan tombol ke keadaan siap dipakai lagi.',
            whyUsed: 'Kasir dapat langsung mencoba ulang atau melayani pelanggan berikutnya.'
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup finally',
            explanation: 'Menutup struktur try-catch-finally.',
            whyUsed: 'Siklus hidup mutasi kini anti bocor dan anti beku.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup handleCheckout',
            explanation: 'Mengakhiri fungsi checkout yang aman untuk produksi.',
            whyUsed: 'Siap dipasangkan ke <button disabled={isSubmitting} onClick={handleCheckout}>.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menaruh setIsSubmitting(false) hanya di akhir blok try',
          mistake: 'Saat jaringan putus dan loncat ke catch, tombol tetap disabled selamanya sampai kasir me-refresh halaman (dan seluruh isi keranjang hilang!).',
          industryFix: 'Selalu lepaskan flag loading/submitting di dalam blok finally.'
        }
      ]
    },
    {
      id: 'p3-m6',
      code: '3.6',
      title: 'Routing, State Global & Panduan Jujur: React SPA vs Next.js',
      summary:
        'Membedakan Client State vs Server State, kapan Context API cukup atau berbahaya, serta membandingkan React + Vite (SPA) vs Next.js (SSR/RSC) tanpa terjebak hype.',
      estimatedMinutes: 24,
      paragraphs: [
        'Saat aplikasi tumbuh dari 1 layar menjadi banyak halaman (Kasir /pos, Inventaris /inventory, Laporan /reports, Login /login), Anda memerlukan Client-Side Routing (seperti React Router) yang mengubah URL browser lewat History API tanpa memuat ulang seluruh file HTML dari server. Transisi antarhalaman menjadi instan dan state sesi tetap terjaga.',
        'Jangan samakan semua state! Insinyur senior membagi state menjadi 3 jenis: (1) Local UI State (modal terbuka/tertutup, teks ketikan form — cukup pakai useState), (2) Global Client State (tema, data user login saat ini — cocok memakai React Context atau store ringan seperti Zustand), dan (3) Server Cache State (daftar produk, riwayat transaksi dari PostgreSQL — di aplikasi besar idealnya dikelola dengan pola caching seperti TanStack Query). Hati-hati menaruh data yang sering berubah (seperti ketikan search setiap milidetik) ke React Context di root aplikasi, karena setiap perubahan Context akan me-render ulang SELURUH komponen konsumennya.',
        'Sekarang, pertanyaan jujur yang sering membingungkan pemula: "Haruskah saya memakai React + Vite (SPA) atau Next.js?" React + Vite menghasilkan Single Page Application (CSR — Client-Side Rendering): browser menerima HTML kosong, lalu mengunduh bundel JS untuk menggambar layar. Ini SANGAT ideal, sederhana, cepat didebug, dan mudah di-deploy untuk aplikasi internal di balik login seperti Dashboard Admin, ERP, dan Aplikasi Kasir POS TokoKarsa yang tidak butuh Google Search mengindeks isi keranjang belanja.',
        'Sebaliknya, Next.js (App Router) menambahkan Server-Side Rendering (SSR) dan React Server Components (RSC): server Node.js merender komponen React langsung menjadi HTML jadi (dan bahkan bisa men-query database langsung di Server Component) sebelum dikirim ke browser, lalu browser melakukan Hydration (menyambungkan event listener klik pada HTML tersebut). Next.js unggul mutlak untuk toko online publik (e-commerce katalog publik), blog, portal berita, dan landing page yang wajib muncul di halaman pertama Google (SEO) dan memuat konten pertama (FCP) secepat kilat. Kelemahannya: kurva belajarnya lebih tinggi karena Anda harus terus sadar batas "use client" vs Server Component serta rawan Hydration Mismatch error.'
      ],
      table: {
        caption: 'Perbandingan Jujur: React + Vite (SPA) vs Next.js (Full-Stack SSR/RSC)',
        headers: ['Aspek Evaluasi', 'React + Vite (CSR / SPA)', 'Next.js (SSR / RSC)'],
        rows: [
          ['SEO Google & Social Preview', 'Lemah (HTML awal kosong)', 'Sangat kuat (HTML utuh dari server)'],
          ['Kesederhanaan Mental Model', 'Tinggi (semua kode berjalan di browser)', 'Lebih kompleks (batas Server vs "use client")'],
          ['Pemisahan Backend API', 'Jelas terpisah (Express / Go / Python)', 'Terintegrasi dalam satu repo (Route Handlers / Server Actions)'],
          ['Risiko Bug Umum', 'Bundle besar jika tidak di-code-split', 'Hydration mismatch & kebingungan caching server'],
          ['Paling Cocok Untuk', 'Kasir POS, Dashboard Admin, SaaS Internal', 'E-Commerce Publik, Marketplace, Portal Konten']
        ]
      },
      dissectedCode: {
        title: 'Bedah Batas Server Component vs Client Component di Next.js (Referensi Arsitektur)',
        language: 'tsx',
        caption: 'Memahami mengapa Next.js memisahkan direktif "use client" agar Anda tidak bingung saat membaca kode Next.js buatan AI.',
        lines: [
          {
            code: '// File: app/catalog/page.tsx (Default: Server Component — berjalan di SERVER)',
            syntaxFocus: 'React Server Component (RSC)',
            explanation: 'Di Next.js App Router, semua komponen default-nya berjalan hanya di server dan kode sumbernya tidak dikirim ke browser.',
            whyUsed: 'Ukuran JavaScript yang diunduh browser menjadi sangat kecil dan koneksi database bisa dilakukan aman di server.'
          },
          {
            code: 'export default async function CatalogPage() {',
            syntaxFocus: 'async function Component',
            explanation: 'Hanya Server Component yang boleh ditandai async dan melakukan await langsung di tubuh komponen.',
            whyUsed: 'Tidak perlu useEffect + loading spinner untuk data awal halaman publik.'
          },
          {
            code: '  const products = await db.query("SELECT id, sku, name, price FROM products");',
            syntaxFocus: 'Akses DB langsung di Server',
            explanation: 'Query PostgreSQL dijalankan di server, sehingga kredensial DB tidak pernah bocor ke browser pengguna.',
            whyUsed: 'Mengurangi 1 putaran HTTP fetch ekstra dari browser ke API.'
          },
          {
            code: '  return <InteractivePosShell initialProducts={products.rows} />;',
            syntaxFocus: 'Mengoper data serializable ke Client',
            explanation: 'Server mengirim hasil data mentah (harus bisa di-JSON-kan) sebagai props ke komponen interaktif klien.',
            whyUsed: 'Menggabungkan kecepatan render awal server dengan interaktivitas penuh di browser.'
          },
          {
            code: '}',
            syntaxFocus: 'Akhir Server Component',
            explanation: 'Menutup komponen server halaman katalog.',
            whyUsed: 'Tidak boleh memakai useState, useEffect, atau onClick di dalam file ini.'
          },
          {
            code: '// File: components/InteractivePosShell.tsx',
            syntaxFocus: 'Pemisahan file Client',
            explanation: 'Komponen yang membutuhkan state, klik tombol, atau localStorage dipisahkan ke file sendiri.',
            whyUsed: 'Menjaga batas (boundary) antara kode server dan kode browser tetap eksplisit.'
          },
          {
            code: '"use client";',
            syntaxFocus: 'Direktif "use client"',
            explanation: 'Menandai bahwa komponen ini dan anak-anaknya akan di-bundle ke browser dan melalui proses Hydration.',
            whyUsed: 'Wajib ditulis di baris paling atas jika komponen memakai useState, useEffect, atau browser API.'
          },
          {
            code: 'export function InteractivePosShell({ initialProducts }: { initialProducts: Product[] }) {',
            syntaxFocus: 'Menerima data awal dari server',
            explanation: 'Menerima daftar produk awal lalu mengaktifkan fitur keranjang, pencarian, dan interaksi tombol di browser.',
            whyUsed: 'Pola hibrida terbaik di Next.js: dorong "use client" sedalam mungkin ke daun komponen yang benar-benar interaktif.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Hydration Mismatch karena new Date() atau localStorage saat render pertama',
          mistake: 'Di Next.js SSR, server merender jam zona UTC sedangkan browser merender jam WIB — React langsung melempar Hydration Error.',
          industryFix: 'Baca API khusus browser (window, localStorage, jam lokal) di dalam useEffect setelah mount, atau pahami kapan cukup memakai React SPA.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Perbaiki Mutasi State, Key Tidak Stabil & Double-Submit pada Keranjang Kasir',
    fileName: 'PosCartPanel.tsx',
    language: 'tsx',
    context:
      'Komponen keranjang kasir TokoKarsa berikut memiliki 4 cacat kritis React: memakai mutasi langsung, belum memakai functional updater, memakai index sebagai key, dan lupa membuka pengunci tombol di blok finally. Lengkapi 5 bagian kosong di bawah ini.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'const subtotal = cart.' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '((sum, item) => sum + item.unitPrice * item.qty, 0);' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'function removeItem(sku: string) {' }
        ]
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '  setCart((prev) => prev.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '((item) => item.sku !== sku));' }
        ]
      },
      {
        lineNumber: 4,
        parts: [{ type: 'text', value: '}' }]
      },
      {
        lineNumber: 5,
        parts: [{ type: 'text', value: 'async function submitOrder() {' }]
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '  setIsSubmitting(true); try { await postOrder(cart); } ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' { setIsSubmitting(false); }' }
        ]
      },
      {
        lineNumber: 7,
        parts: [{ type: 'text', value: '}' }]
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '// Render baris item dengan identitas stabil:' }
        ]
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: '{cart.map((item) => <li key={item.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '}>{item.name}</li>)}' }
        ]
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '<button type="button" ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '={isSubmitting} onClick={submitOrder}>Bayar</button>' }
        ]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'metode array',
        acceptedAnswers: ['reduce'],
        hint: 'Metode array untuk meringkas seluruh item keranjang menjadi satu nilai angka subtotal.',
        widthCh: 10
      },
      b2: {
        id: 'b2',
        placeholder: 'metode hapus',
        acceptedAnswers: ['filter'],
        hint: 'Metode immutabel untuk menghasilkan array baru tanpa item yang cocok dengan sku.',
        widthCh: 10
      },
      b3: {
        id: 'b3',
        placeholder: 'blok penutup',
        acceptedAnswers: ['finally'],
        hint: 'Blok yang DIJAMIN selalu dieksekusi baik try berhasil maupun error agar tombol tidak membeku.',
        widthCh: 10
      },
      b4: {
        id: 'b4',
        placeholder: 'field unik',
        acceptedAnswers: ['sku'],
        hint: 'Gunakan kode unik produk (bukan index) agar React tidak salah memetakan baris.',
        widthCh: 8
      },
      b5: {
        id: 'b5',
        placeholder: 'atribut HTML',
        acceptedAnswers: ['disabled'],
        hint: 'Atribut tombol untuk mengunci klik ganda selama isSubmitting bernilai true.',
        widthCh: 11
      }
    },
    expectedOutput: [
      '[OK] Derived state subtotal dihitung murni dengan .reduce() tanpa useEffect.',
      '[OK] Penghapusan item memakai .filter() immutabel + functional updater.',
      '[OK] Pengunci anti double-submit aman karena dilepas di blok finally.',
      '[OK] List rendering menggunakan key={item.sku} yang stabil.'
    ]
  },
  scratchMission: {
    title: 'Bangun Komponen Layar Kasir Interaktif TokoKarsa dari Nol',
    milestoneName: 'Milestone 03 · Layar Kasir Reaktif React',
    scenario:
      'Tulis komponen PosCashierPage.tsx yang memiliki state keranjang (useState), penambahan item secara immutabel dengan functional updater, perhitungan subtotal sebagai Derived State, daftar item dengan key stabil, serta fungsi checkout anti double-submit menggunakan try-finally.',
    fileName: 'src/pages/PosCashierPage.tsx',
    requirements: [
      'Deklarasikan state keranjang (useState) dan status pengiriman (isSubmitting).',
      'Buat fungsi tambah item secara immutabel menggunakan functional updater (prev => ...).',
      'Hitung subtotal sebagai Derived State memakai .reduce() tanpa state duplikat.',
      'Render daftar item menggunakan .map() dengan key={item.sku} (atau item.id).',
      'Implementasikan handleCheckout dengan penguncian disabled={isSubmitting} dan pemulihan di blok finally.'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Deklarasikan State Keranjang & Pengunci Submit',
        instruction:
          'Impor useState dari "react", lalu buat state cart bertipe CartItem[] dan isSubmitting bertipe boolean di dalam komponen PosCashierPage.',
        whyItMatters:
          'Memisahkan data keranjang dari status jaringan membuat UI bisa bereaksi secara deklaratif tanpa menyentuh DOM manual.',
        syntaxTip: 'const [cart, setCart] = useState<CartItem[]>([]);\nconst [isSubmitting, setIsSubmitting] = useState(false);',
        ruleIds: ['r1']
      },
      {
        stepNumber: 2,
        title: 'Tulis Handler Tambah Item Secara Immutabel',
        instruction:
          'Buat fungsi handleAdd(product) yang memakai setCart((prev) => ...) untuk menaikkan qty jika SKU sudah ada (.map) atau menambah item baru ([...prev, newItem]).',
        whyItMatters:
          'Functional updater + immutability mencegah item hilang saat kasir memindai barcode secara beruntun.',
        syntaxTip: 'setCart((prev) => {\n  const found = prev.find((i) => i.sku === product.sku);\n  return found ? prev.map((i) => i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, qty: 1 }];\n});',
        ruleIds: ['r2']
      },
      {
        stepNumber: 3,
        title: 'Hitung Subtotal Sebagai Derived State',
        instruction:
          'Hitung total belanja langsung di tubuh komponen menggunakan cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0). Jangan pakai useEffect.',
        whyItMatters:
          'Menghilangkan risiko total belanja tidak sinkron dengan isi daftar keranjang.',
        syntaxTip: 'const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);',
        ruleIds: ['r3']
      },
      {
        stepNumber: 4,
        title: 'Bangun Handler Checkout Anti Double-Submit (try-finally)',
        instruction:
          'Tulis async function handleCheckout() yang mengunci setIsSubmitting(true), memeriksa res.ok, dan WAJIB memanggil setIsSubmitting(false) di dalam blok finally.',
        whyItMatters:
          'Mencegah transaksi tercatat ganda dan menjamin tombol tidak membeku selamanya ketika koneksi terputus.',
        syntaxTip: 'if (isSubmitting || cart.length === 0) return;\nsetIsSubmitting(true);\ntry { ... } finally { setIsSubmitting(false); }',
        ruleIds: ['r5']
      },
      {
        stepNumber: 5,
        title: 'Render Daftar Item (Key Stabil) & Tombol Terkunci',
        instruction:
          'Tampilkan daftar keranjang dengan cart.map((item) => <li key={item.sku}>...</li>) dan pasang atribut disabled={isSubmitting || cart.length === 0} pada tombol Bayar.',
        whyItMatters:
          'Key berbasis SKU menjaga integritas diffing React dan atribut disabled melindungi kasir dari klik ganda.',
        syntaxTip: '{cart.map((item) => <li key={item.sku}>{item.name} x {item.qty}</li>)}\n<button type="button" disabled={isSubmitting} onClick={handleCheckout}>Bayar</button>',
        ruleIds: ['r4', 'r6']
      }
    ],
    starterCode: `import { useState } from 'react';

interface CartItem {
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export function PosCashierPage() {
  // Langkah 1: Deklarasikan state cart & isSubmitting

  // Langkah 2: Fungsi handleAdd immutabel dengan functional updater

  // Langkah 3: Derived state subtotal dengan .reduce()

  // Langkah 4: handleCheckout async dengan try-finally

  // Langkah 5: Return JSX daftar key={item.sku} & tombol disabled={isSubmitting}
  return <section></section>;
}
`,
    solutionCode: `import { useState } from 'react';

interface CartItem {
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

interface ProductInput {
  sku: string;
  name: string;
  unitPrice: number;
}

export function PosCashierPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleAdd(product: ProductInput) {
    setCart((prev) => {
      const existing = prev.find((item) => item.sku === product.sku);
      if (existing) {
        return prev.map((item) =>
          item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  async function handleCheckout() {
    if (isSubmitting || cart.length === 0) return;
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart.map((i) => ({ sku: i.sku, qty: i.qty })) }),
      });
      if (!res.ok) throw new Error('Transaksi ditolak server');
      setCart([]);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal terhubung ke server');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      <button
        type="button"
        onClick={() => handleAdd({ sku: 'KOPI-01', name: 'Kopi Arabika', unitPrice: 28000 })}
      >
        Tambah Kopi
      </button>

      {cart.length === 0 ? (
        <p>Keranjang masih kosong.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.sku}>
              {item.name} x {item.qty}
            </li>
          ))}
        </ul>
      )}

      <p>Total: Rp {subtotal.toLocaleString('id-ID')}</p>
      {errorMessage && <p role="alert">{errorMessage}</p>}

      <button type="button" disabled={isSubmitting || cart.length === 0} onClick={handleCheckout}>
        {isSubmitting ? 'Memproses...' : 'Proses Pembayaran'}
      </button>
    </section>
  );
}
`,
    rules: [
      { id: 'r1', label: 'Menggunakan useState untuk keranjang dan status isSubmitting', anyPatterns: ['usestate'] },
      { id: 'r2', label: 'Pembaruan state immutabel dengan functional updater (prev => ...)', anyPatterns: ['setcart((prev)', 'setcart(prev'] },
      { id: 'r3', label: 'Menghitung subtotal sebagai Derived State memakai .reduce()', anyPatterns: ['.reduce('] },
      { id: 'r4', label: 'Merender daftar item memakai .map() dengan key stabil (sku/id)', anyPatterns: ['key={item.sku}', 'key={item.id}'] },
      { id: 'r5', label: 'Membuka pengunci tombol secara aman di blok finally', anyPatterns: ['finally'] },
      { id: 'r6', label: 'Menonaktifkan tombol bayar dengan atribut disabled={isSubmitting...}', anyPatterns: ['disabled={issubmitting'] }
    ],
    expectedOutput: [
      '[PASS] PosCashierPage menerapkan pola UI = f(state) secara deklaratif.',
      '[PASS] Tidak ada mutasi array langsung dan tidak ada derived state duplikat.',
      '[PASS] Proteksi anti double-submit dan pemulihan blok finally terverifikasi.'
    ]
  },
  quiz: [
    {
      id: 'p3-q1',
      question: 'Mengapa mengubah array keranjang dengan cart.push(item); setCart(cart); sering membuat tampilan React tidak ikut diperbarui?',
      options: [
        'Karena metode .push() dilarang di JavaScript modern',
        'Karena referensi objek array di memori tetap sama sehingga React mengira state tidak berubah',
        'Karena setCart hanya menerima tipe data string',
        'Karena React membutuhkan window.location.reload() setelah push'
      ],
      correctIndex: 1,
      explanation: 'React membandingkan state lama dan baru berdasarkan referensi memori (Object.is). Mutasi langsung mempertahankan alamat memori yang sama sehingga React melewati re-render.'
    },
    {
      id: 'p3-q2',
      question: 'Apa kesalahan fatal dari kode JSX: <button onClick={handleDelete(item.sku)}>Hapus</button>?',
      options: [
        'Nama atribut seharusnya onclick huruf kecil semua',
        'Fungsi handleDelete langsung dieksekusi SAAT render berlangsung, bukan saat tombol diklik',
        'item.sku tidak bisa dikirim sebagai argumen fungsi',
        'Tombol wajib dibungkus di dalam tag <form>'
      ],
      correctIndex: 1,
      explanation: 'Menaruh tanda kurung pemanggilan langsung mengeksekusi fungsi di tengah fase render. Seharusnya ditulis onClick={() => handleDelete(item.sku)}.'
    },
    {
      id: 'p3-q3',
      question: 'Kasir ingin menampilkan total harga keranjang. Manakah pendekatan terbaik standar React?',
      options: [
        'Buat state terpisah const [total, setTotal] = useState(0) dan sinkronkan dengan useEffect',
        'Hitung langsung saat render sebagai variabel turunan: const total = cart.reduce(...)',
        'Simpan total di document.getElementById("total").innerText',
        'Kirim permintaan ke server setiap kali angka berubah tanpa menghitung di UI'
      ],
      correctIndex: 1,
      explanation: 'Total belanja adalah Derived State dari cart. Menghitungnya langsung saat render mencegah double-render dan menjamin total selalu 100% sinkron dengan isi keranjang.'
    },
    {
      id: 'p3-q4',
      question: 'Mengapa memakai key={index} saat merender daftar item keranjang yang bisa dihapus sangat berbahaya?',
      options: [
        'Karena JavaScript tidak mendukung angka sebagai key',
        'Saat item di awal/tengah dihapus, indeks bergeser sehingga React bisa salah memasangkan state/fokus ke item yang keliru',
        'Karena membuat ukuran bundel CSS menjadi dua kali lipat',
        'Karena browser akan memblokir event klik pada elemen tersebut'
      ],
      correctIndex: 1,
      explanation: 'React menggunakan key untuk melacak identitas setiap elemen antar-render. Gunakan ID stabil seperti item.sku atau item.id.'
    },
    {
      id: 'p3-q5',
      question: 'Dalam custom hook pencarian produk ke API, apa fungsi mengembalikan () => controller.abort() di akhir useEffect?',
      options: [
        'Menghapus seluruh cache localStorage browser',
        'Membatalkan request pencarian lama saat kata kunci baru diketik agar respons lambat tidak menimpa hasil terbaru (Race Condition)',
        'Mempercepat koneksi internet pengguna secara otomatis',
        'Memaksa React merender ulang halaman dua kali'
      ],
      correctIndex: 1,
      explanation: 'Cleanup function dengan AbortController mencegah respons jaringan lama yang datang terlambat menimpa hasil pencarian yang lebih baru.'
    },
    {
      id: 'p3-q6',
      question: 'Mengapa setIsSubmitting(false) wajib diletakkan di dalam blok finally pada handler submit pembayaran?',
      options: [
        'Agar tombol tetap terkunci permanen setelah transaksi pertama selesai',
        'Karena blok finally selalu berjalan baik transaksi berhasil maupun gagal/error sehingga tombol tidak membeku selamanya',
        'Karena JavaScript melarang pemanggilan setState di dalam blok try',
        'Agar transaksi otomatis dicoba ulang 10 kali'
      ],
      correctIndex: 1,
      explanation: 'Jika setIsSubmitting(false) hanya ada di blok try, satu kegagalan jaringan saja akan membuat tombol Bayar terkunci mati sampai halaman di-refresh.'
    },
    {
      id: 'p3-q7',
      question: 'Dua komponen sejajar (ProductCatalog dan CartSummary) membutuhkan state keranjang yang sama. Apa solusi idiomatis React pertama yang harus dipakai?',
      options: [
        'Menyimpan keranjang di variabel global window.cart',
        'Lifting State Up: memindahkan state keranjang ke komponen induk terdekat lalu mengirim data & callback lewat props',
        'Menduplikasi useState cart di kedua komponen secara terpisah',
        'Menggunakan document.querySelector untuk membaca DOM komponen tetangga'
      ],
      correctIndex: 1,
      explanation: 'Lifting State Up menjaga Single Source of Truth dengan aliran data searah dari induk ke anak.'
    },
    {
      id: 'p3-q8',
      question: 'Kapan Next.js (SSR/RSC) memberikan keunggulan paling nyata dibandingkan React + Vite (SPA)?',
      options: [
        'Saat membangun kalkulator offline tanpa jaringan internet',
        'Saat membangun halaman publik yang butuh SEO Google kuat, pratinjau tautan sosial, dan muat konten awal (FCP) cepat',
        'Saat membangun aplikasi kasir internal yang selalu berada di balik layar login',
        'Saat Anda tidak ingin menggunakan React sama sekali'
      ],
      correctIndex: 1,
      explanation: 'SSR/RSC mengirim HTML utuh dari server sehingga sangat unggul untuk SEO dan halaman publik, sementara SPA React + Vite lebih ringkas untuk aplikasi internal/POS di balik login.'
    }
  ]
};
