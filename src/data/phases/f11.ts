import type { RawPhaseModule } from '../../types';

export const PHASE_F11: RawPhaseModule = {
  "id": 11,
  "blockId": "C",
  "status": "ready",
  "layer": "Blok C · Frontend Modern",
  "title": "React Dasar & Styling Tailwind",
  "shortTitle": "React Dasar",
  "subtitle": "JSX, komponen, props, useState, list rendering & key stabil, controlled form, lifting state, serta Tailwind CSS. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 03 lama.",
  "estimatedMinutes": 1320,
  "posMilestone": "Layar kasir React interaktif dengan data dummy & Tailwind CSS",
  "objectives": [
    "Memahami Virtual DOM, Reconciliation, JSX, dan aliran data searah (One-Way Data Flow) lewat Props read-only.",
    "Menguasai useState, updater function anti-stale, lifting state up, dan derived state agar tidak ada duplikasi sumber kebenaran.",
    "Menulis useEffect yang bersih dengan dependency array tepat, cleanup AbortController, serta mengekstrak Custom Hook.",
    "Membangun 4 kondisi UI produksi (Loading, Error, Empty, Success) dan mekanisme penguncian tombol anti double-submit.",
    "Memahami arsitektur React SPA vs Next.js (CSR, SSR, RSC, Hydration) tanpa bias tren."
  ],
  "simulatorId": "react-state",
  "simulatorTitle": "Simulator Re-Render React & State Keranjang POS",
  "simulatorSubtitle": "Uji bagaimana perubahan state memicu re-render komponen, bandingkan Derived State vs state duplikat, dan aktifkan pengunci anti double-submit saat checkout.",
  "submodules": [
    {
      "id": "f11-m1",
      "code": "11.1",
      "title": "Cara Kerja React: UI = f(state), JSX, Reconciliation & Props",
      "summary": "Mengapa kita berhenti memanipulasi DOM secara manual dengan querySelector, bagaimana JSX dikompilasi menjadi objek JavaScript, dan mengapa Props bersifat read-only.",
      "estimatedMinutes": 22,
      "paragraphs": [
        "Di JavaScript murni (Vanilla JS), membangun aplikasi kasir yang kompleks sangat rentan bug sinkronisasi. Ketika kasir menambah 1 bungkus Kopi, Anda harus mencari elemen daftar keranjang dengan document.querySelector, membuat elemen <li> baru, mencari elemen subtotal, menghitung ulang teksnya, lalu memperbarui tombol bayar. Jika ada 12 bagian layar yang bergantung pada data keranjang, melupakan satu elemen saja akan membuat tampilan kasir tidak konsisten (misalnya total Rp50.000 padahal daftar item kosong).",
        "React menyelesaikan masalah tersebut lewat paradigma Deklaratif yang diringkas dalam satu rumus matematika: UI = f(state). Anda tidak lagi memberi perintah langkah demi langkah bagaimana mengubah DOM (\"cari div ini, ganti teksnya\"). Anda cukup mendeskripsikan seperti apa bentuk tampilan untuk suatu kondisi data saat ini. Setiap kali data (state) berubah, React menjalankan ulang fungsi komponen Anda untuk menghasilkan pohon deskripsi baru di memori (Virtual DOM), membandingkannya dengan pohon sebelumnya (proses Diffing / Reconciliation), lalu memperbarui HANYA node DOM asli yang benar-benar berubah.",
        "JSX (JavaScript XML) yang terlihat seperti HTML di dalam file .tsx sebenarnya bukan HTML. Saat proses build (Vite/esbuild/SWC), sintaks <ProductCard title=\"Kopi\" /> diubah menjadi pemanggilan fungsi JavaScript React.createElement(ProductCard, { title: \"Kopi\" }). Aturan wajibnya: setiap komponen hanya boleh mengembalikan satu root element (atau dibungkus React Fragment <>...</>), atribut HTML memakai camelCase (className, htmlFor, onClick), dan ekspresi JavaScript ditaruh di dalam kurung kurawal { ... }.",
        "Untuk mengirim data dari komponen induk (Parent) ke anak (Child), React menggunakan Props. Prinsip sakral React adalah One-Way Data Flow (aliran data satu arah dari atas ke bawah) dan Props bersifat Read-Only (hanya baca). Komponen anak DILARANG mengubah props secara langsung (props.price = 0). Jika anak ingin meminta perubahan data (misalnya tombol \"Tambah ke Keranjang\" diklik), induk mengirimkan fungsi callback lewat props (onAddToCart) agar induk yang memperbarui state-nya sendiri."
      ],
      "analogy": "Bayangkan papan skor stadion digital. Anda tidak menyuruh petugas naik tangga mengganti lampu LED satu per satu (imperatif/DOM manual). Anda cukup memasukkan angka skor baru ke komputer pusat (state), dan papan skor secara otomatis menghitung lampu mana yang harus menyala atau padam (deklaratif/React).",
      "bullets": [
        "Komponen React adalah fungsi JavaScript biasa yang namanya WAJIB diawali huruf kapital (PascalCase), misalnya ProductCard, agar React bisa membedakannya dari tag HTML bawaan seperti <div>.",
        "React Fragment (<> ... </>) digunakan untuk mengelompokkan beberapa elemen sejajar tanpa menambah <div> sampah ke pohon DOM.",
        "Rendering kondisional memakai ternary (isOutOfStock ? \"Habis\" : \"Tersedia\") atau logical AND — hati-hati dengan angka 0 pada {items.length && <List />} karena React akan merender angka \"0\" mentah di layar! Selalu tulis {items.length > 0 && <List />}.",
        "Props drilling terjadi jika data harus dioper menembus 5 lapis komponen yang tidak membutuhkannya; kita bisa mengatasinya lewat Komposisi Komponen (children prop) sebelum buru-buru memakai Context."
      ],
      "dissectedCode": {
        "title": "Bedah Komponen Produk Deklaratif & Props Read-Only",
        "language": "tsx",
        "caption": "Klik tiap baris untuk membedah TypeScript Props, JSX, rendering kondisional aman, dan callback ke Parent.",
        "lines": [
          {
            "code": "interface ProductCardProps {",
            "syntaxFocus": "interface ProductCardProps",
            "explanation": "Mendefinisikan kontrak tipe data apa saja yang wajib dan opsional diterima komponen anak dari induknya.",
            "whyUsed": "Mencegah bug salah ketik nama prop atau lupa mengirim prop wajib saat komponen dipakai ulang di 10 halaman berbeda."
          },
          {
            "code": "  sku: string; name: string; price: number; stock: number;",
            "syntaxFocus": "sku / name / price / stock",
            "explanation": "Data primitif yang bersifat read-only dari komponen induk untuk dirender menjadi elemen visual.",
            "whyUsed": "Menjaga komponen tetap murni (pure): input props yang sama selalu menghasilkan tampilan yang sama."
          },
          {
            "code": "  onAdd: (sku: string) => void;",
            "syntaxFocus": "(sku: string) => void",
            "explanation": "Fungsi callback yang dikirim dari Induk agar komponen anak bisa melaporkan peristiwa klik tanpa mengubah state secara ilegal.",
            "whyUsed": "Menegakkan One-Way Data Flow: data mengalir turun lewat props, event mengalir naik lewat callback."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup kontrak interface",
            "explanation": "Menutup deklarasi bentuk objek props sebelum dipakai pada parameter fungsi komponen.",
            "whyUsed": "Memisahkan kontrak tipe dari implementasi UI agar mudah dibaca saat code review."
          },
          {
            "code": "export function ProductCard({ sku, name, price, stock, onAdd }: ProductCardProps) {",
            "syntaxFocus": "Destructuring { sku, name, ... } : ProductCardProps",
            "explanation": "Memecah objek props langsung di parameter fungsi sekaligus mengikatnya ke tipe ProductCardProps.",
            "whyUsed": "Lebih ringkas daripada mengetik props.name berulang kali dan langsung terlihat prop apa saja yang dipakai."
          },
          {
            "code": "  const isOutOfStock = stock <= 0;",
            "syntaxFocus": "const isOutOfStock (Nilai Turunan)",
            "explanation": "Menghitung flag boolean langsung saat render dari prop stock tanpa perlu membuat state tambahan.",
            "whyUsed": "Menjaga komponen tetap deterministik dan menghindari state yang bisa basi."
          },
          {
            "code": "  return (",
            "syntaxFocus": "return ( ... )",
            "explanation": "Mengembalikan pohon JSX (Virtual DOM) yang merepresentasikan UI komponen ini untuk nilai props saat ini.",
            "whyUsed": "Tanda kurung mencegah JavaScript Automatic Semicolon Insertion (ASI) memotong baris return yang kosong."
          },
          {
            "code": "    <article className=\"border p-4 rounded-md\">",
            "syntaxFocus": "className vs class",
            "explanation": "Menggunakan tag semantik HTML5 <article> dan atribut className (bukan class karena class adalah kata kunci JS).",
            "whyUsed": "Setiap elemen JSX diterjemahkan ke properti objek DOM; properti DOM untuk kelas CSS memang bernama className."
          },
          {
            "code": "      <h3>{name}</h3>",
            "syntaxFocus": "{name} Ekspresi JSX",
            "explanation": "Kurung kurawal menanamkan nilai variabel JavaScript ke dalam markup; React otomatis meng-escape string agar aman dari XSS.",
            "whyUsed": "Auto-escaping melindungi kasir dari injeksi script jahat jika ada nama produk berisi tag <script>."
          },
          {
            "code": "      <p>Rp {price.toLocaleString(\"id-ID\")}</p>",
            "syntaxFocus": "price.toLocaleString(\"id-ID\")",
            "explanation": "Memformat angka integer (18000) menjadi format rupiah yang manusiawi (18.000) hanya pada lapisan tampilan.",
            "whyUsed": "Data mentah di memori dan database tetap angka murni agar mudah dijumlahkan, pemformatan cukup di UI."
          },
          {
            "code": "      <button type=\"button\" disabled={isOutOfStock} onClick={() => onAdd(sku)}>",
            "syntaxFocus": "onClick={() => onAdd(sku)}",
            "explanation": "Membungkus pemanggilan onAdd(sku) di dalam arrow function agar fungsi baru berjalan SAAT tombol diklik, bukan saat render.",
            "whyUsed": "Kesalahan pemula paling fatal adalah menulis onClick={onAdd(sku)} yang langsung mengeksekusi fungsi di tengah render dan menyebabkan infinite loop!"
          },
          {
            "code": "        {isOutOfStock ? \"Stok Habis\" : \"Tambah ke Keranjang\"}",
            "syntaxFocus": "Ternary Operator ? :",
            "explanation": "Menampilkan label teks eksplisit berdasarkan ketersediaan stok (bukan sekadar memudarkan warna tombol).",
            "whyUsed": "Dual-coding aksesibilitas: kasir langsung membaca status stok dengan jelas."
          },
          {
            "code": "      </button></article>",
            "syntaxFocus": "Penutup elemen JSX",
            "explanation": "Menutup tombol dan pembungkus root <article> agar pohon JSX valid.",
            "whyUsed": "JSX bersifat ketat (seperti XML): setiap tag pembuka wajib punya pasangan penutup."
          },
          {
            "code": "  );",
            "syntaxFocus": "Akhir return JSX",
            "explanation": "Mengakhiri pengembalian pohon Virtual DOM dari komponen ProductCard.",
            "whyUsed": "React menerima hasil return ini untuk dibandingkan di tahap Reconciliation."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup fungsi komponen",
            "explanation": "Mengakhiri definisi komponen fungsional ProductCard.",
            "whyUsed": "Komponen kini bisa diimpor dan dirender berkali-kali di halaman katalog kasir."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menulis onClick={handleAdd(item.sku)} tanpa Arrow Function",
          "mistake": "Memanggil fungsi secara langsung di JSX membuat fungsi tereksekusi setiap kali komponen dirender, memicu loop re-render tak berujung.",
          "industryFix": "Selalu kirim referensi fungsi (onClick={handleReset}) atau bungkus dengan arrow function (onClick={() => handleAdd(item.sku)})."
        },
        {
          "title": "Merender angka 0 secara tidak sengaja dengan &&",
          "mistake": "{cart.length && <CartList />} mencetak angka \"0\" di layar ketika keranjang kosong.",
          "industryFix": "Konversi ke boolean eksplisit: {cart.length > 0 && <CartList />} atau gunakan ternary."
        }
      ]
    },
    {
      "id": "f11-m4",
      "code": "11.4",
      "title": "useState, Updater Function, Batching & Lifting State Up",
      "summary": "Mengapa variabel lokal biasa tidak memicu render ulang, bahaya mutasi state secara langsung, aturan Functional Updater, dan cara menentukan lokasi kepemilikan state.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "Mengapa kita tidak bisa memakai variabel biasa seperti let count = 0 di dalam komponen React? Ada dua alasan: pertama, setiap kali komponen merender ulang, seluruh fungsi komponen dijalankan lagi dari baris pertama sehingga variabel lokal biasa akan di-reset kembali ke 0. Kedua, mengubah variabel lokal tidak memberi tahu React bahwa tampilan perlu diperbarui. Hook useState menyelesaikan keduanya: React menyimpan nilai state di luar fungsi komponen agar bertahan antar-render, dan memberi fungsi setter (misalnya setCart) yang memberi sinyal ke React untuk menjadwalkan render ulang.",
        "Prinsip terpenting useState adalah Immutability dan Snapshot. Dalam satu siklus render, nilai state bersifat seperti foto polaroid (snapshot) yang tidak berubah meskipun Anda memanggil setCount(count + 1) tiga kali berturut-turut! Ketiga panggilan tersebut membaca snapshot count yang sama (misal 0), sehingga hasil akhirnya tetap 1, bukan 3. Jika pembaruan state baru bergantung pada nilai state sebelumnya, Anda WAJIB menggunakan Functional Updater: setCount((prev) => prev + 1).",
        "React 18+ melakukan Automatic Batching: jika dalam satu klik tombol Anda memanggil setCart(...), setDiscount(0), dan setMessage(\"Berhasil\"), React tidak merender layar 3 kali, melainkan menggabungkannya menjadi 1 kali render efisien di akhir event handler.",
        "Bagaimana jika dua komponen bersaudara (Sibling)—misalnya ProductCatalog di kiri dan CartSidebar di kanan—sama-sama butuh data keranjang? Anda tidak bisa mengirim state ke samping. Solusinya adalah Lifting State Up: naikkan state cart ke induk terdekat yang menaungi keduanya (PosPage), lalu kirim data cart dan fungsi onAddToCart ke masing-masing anak lewat props. Prinsip ini menjamin hanya ada satu \"Single Source of Truth\" di aplikasi Anda."
      ],
      "table": {
        "caption": "Perbandingan Pola Pembaruan State pada Array & Objek (Immutability)",
        "headers": [
          "Operasi Keranjang",
          "Salah (Mutasi — React Tidak Tahu Berubah)",
          "Benar (Immutabel — Referensi Baru)"
        ],
        "rows": [
          [
            "Tambah item baru",
            "cart.push(newItem); setCart(cart);",
            "setCart((prev) => [...prev, newItem]);"
          ],
          [
            "Ubah qty satu item",
            "item.qty += 1; setCart(cart);",
            "setCart((prev) => prev.map((i) => i.sku === sku ? { ...i, qty: i.qty + 1 } : i));"
          ],
          [
            "Hapus item",
            "cart.splice(idx, 1); setCart(cart);",
            "setCart((prev) => prev.filter((i) => i.sku !== sku));"
          ],
          [
            "Ubah satu field objek",
            "form.name = val; setForm(form);",
            "setForm((prev) => ({ ...prev, name: val }));"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Fungsi Tambah Keranjang Immutabel dengan Functional Updater",
        "language": "tsx",
        "caption": "Pola produksi anti-stale state saat kasir memindai barcode dengan sangat cepat.",
        "lines": [
          {
            "code": "const [cart, setCart] = useState<CartItem[]>([]);",
            "syntaxFocus": "useState<CartItem[]>([])",
            "explanation": "Mendeklarasikan state array keranjang dengan generic TypeScript <CartItem[]> dan nilai awal array kosong [].",
            "whyUsed": "Tanpa generic <CartItem[]>, TypeScript akan mengira tipe cart adalah never[] sehingga menolak item baru."
          },
          {
            "code": "function handleAddItem(product: Product) {",
            "syntaxFocus": "Event handler di komponen induk",
            "explanation": "Fungsi yang akan dikirim sebagai prop onAdd ke komponen katalog produk (Lifting State Up).",
            "whyUsed": "Memusatkan seluruh logika perubahan keranjang di satu tempat agar mudah diaudit."
          },
          {
            "code": "  setCart((prevCart) => {",
            "syntaxFocus": "(prevCart) => { ... }",
            "explanation": "Menggunakan Functional Updater agar selalu membaca state keranjang paling mutakhir dari antrean React.",
            "whyUsed": "Jika scanner barcode memindai 2 item dalam 10 milidetik, tidak ada item yang tertimpa atau hilang (anti stale closure)."
          },
          {
            "code": "    const existing = prevCart.find((item) => item.sku === product.sku);",
            "syntaxFocus": "prevCart.find(...)",
            "explanation": "Mengecek apakah produk dengan SKU yang sama sudah ada di keranjang.",
            "whyUsed": "Di aplikasi kasir, memindai produk yang sama 2 kali harus menaikkan qty menjadi 2, bukan membuat 2 baris kembar."
          },
          {
            "code": "    if (existing) {",
            "syntaxFocus": "Percabangan item sudah ada",
            "explanation": "Jika produk sudah ditemukan di keranjang, kita hanya perlu menambah kuantitasnya dengan menjaga batas stok.",
            "whyUsed": "Menghindari duplikasi SKU yang akan merusak perhitungan diskon dan pengurangan stok."
          },
          {
            "code": "      if (existing.qty >= product.stock) return prevCart;",
            "syntaxFocus": "Guard clause batas stok & return prevCart",
            "explanation": "Mengembalikan referensi array lama persis seperti semula jika kuantitas sudah mencapai batas stok.",
            "whyUsed": "Mengembalikan referensi yang identik (Object.is) membuat React melewati re-render yang tidak perlu."
          },
          {
            "code": "      return prevCart.map((item) =>",
            "syntaxFocus": "prevCart.map(...)",
            "explanation": "Membuat array baru dengan menyalin semua item lama dan mengganti objek pada item yang cocok.",
            "whyUsed": "Tidak pernah memutasi prevCart secara langsung agar React mendeteksi perubahan referensi."
          },
          {
            "code": "        item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item",
            "syntaxFocus": "{ ...item, qty: item.qty + 1 }",
            "explanation": "Spread operator membuat salinan objek baru dengan field qty yang dinaikkan 1.",
            "whyUsed": "Memastikan objek item lama tetap utuh untuk perbandingan memori dan fitur Undo/Time-travel debugging."
          },
          {
            "code": "      );",
            "syntaxFocus": "Akhir return .map()",
            "explanation": "Mengembalikan array keranjang baru hasil pemetaan kepada React.",
            "whyUsed": "React menjadwalkan pembaruan tampilan baris item dan subtotal secara atomik."
          },
          {
            "code": "    }",
            "syntaxFocus": "Akhir blok if (existing)",
            "explanation": "Jika produk belum ada di keranjang, eksekusi lanjut ke baris penambahan item baru.",
            "whyUsed": "Alur kontrol flat (early return) jauh lebih mudah dibaca daripada nested if-else berlapis."
          },
          {
            "code": "    return [...prevCart, { sku: product.sku, name: product.name, unitPrice: product.price, qty: 1 }];",
            "syntaxFocus": "[...prevCart, newItem]",
            "explanation": "Membuat array baru berisi seluruh item sebelumnya ditambah 1 item baru di ujung akhir.",
            "whyUsed": "Pengganti .push() yang aman secara immutabel di ekosistem React."
          },
          {
            "code": "  });",
            "syntaxFocus": "Penutup setCart updater",
            "explanation": "Menutup pemanggilan fungsi setter state.",
            "whyUsed": "Setelah fungsi ini selesai, React membandingkan Virtual DOM dan memperbarui layar kasir."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup handleAddItem",
            "explanation": "Mengakhiri fungsi handler penambahan produk.",
            "whyUsed": "Siap diteruskan ke <ProductCard onAdd={handleAddItem} />."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mengubah array dengan .push() lalu setCart(cart)",
          "mistake": "Karena referensi memori array cart tetap sama, React mengira tidak ada perubahan dan layar kasir membeku tidak ikut ter-update.",
          "industryFix": "Selalu ciptakan array/objek baru menggunakan spread ([...prev, item]), .map(), atau .filter()."
        }
      ]
    },
    {
      "id": "f11-m5",
      "code": "11.5",
      "title": "Derived State, List Rendering (key Stabil) & Controlled Forms",
      "summary": "Menghilangkan bug sinkronisasi dengan tidak menyimpan nilai turunan di state, bahaya memakai index sebagai key, serta pola Controlled Input untuk form kasir.",
      "estimatedMinutes": 24,
      "paragraphs": [
        "Salah satu kesalahan arsitektur paling umum yang sering dihasilkan kode AI pemula adalah menyimpan Derived State (nilai turunan) ke dalam useState + useEffect. Contohnya: menyimpan cart di satu state, lalu membuat state terpisah const [totalPrice, setTotalPrice] = useState(0) yang diperbarui lewat useEffect setiap kali cart berubah. Pola ini menyebabkan double-render (layar sempat berkedip menampilkan total lama sebelum effect jalan) dan menciptakan risiko data tidak sinkron.",
        "Prinsip utama dalam pengelolaan state React: apabila sebuah nilai dapat dihitung langsung dari `props` atau `state` yang sudah ada saat proses render, nilai tersebut tidak perlu disimpan dalam `useState` terpisah. Cukup hitung dengan variabel biasa, misalnya `const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)`. Gunakan `useMemo` hanya jika komputasinya benar-benar berat.",
        "Saat merender daftar produk atau baris keranjang dengan .map(), React mewajibkan atribut key yang unik dan stabil di antara saudara-saudaranya. Jangan gunakan indeks array (key={index}) jika daftar bisa difilter, diurutkan, atau dihapus di tengah! Ketika item ke-0 dihapus, item ke-1 bergeser menjadi indeks 0, dan React akan keliru mempertahankan state input/fokus milik item lama pada item baru. Selalu gunakan ID stabil dari database seperti item.sku atau item.id.",
        "Untuk formulir (pencarian produk, input nominal uang tunai, form tambah stok), standar React adalah Controlled Component: nilai <input value={cashInput} /> dikendalikan 100% oleh state React, dan setiap ketikan memperbarui state lewat onChange={(e) => setCashInput(e.target.value)}. Dengan cara ini, Anda bisa langsung melakukan validasi real-time (misalnya mengecek apakah uang tunai kurang dari total belanja) dan menonaktifkan tombol Bayar secara instan."
      ],
      "dissectedCode": {
        "title": "Bedah Derived State, Controlled Input & Key Stabil pada Keranjang POS",
        "language": "tsx",
        "caption": "Perhatikan bagaimana subtotal, pajak, dan kembalian dihitung murni tanpa useEffect tambahan.",
        "lines": [
          {
            "code": "const [query, setQuery] = useState(\"\");",
            "syntaxFocus": "Controlled search state",
            "explanation": "Menyimpan kata kunci pencarian kasir sebagai satu-satunya sumber kebenaran kotak pencarian.",
            "whyUsed": "Memungkinkan tombol \"Bersihkan Pencarian\" mereset kotak input cukup dengan setQuery(\"\")."
          },
          {
            "code": "const [cashText, setCashText] = useState(\"\");",
            "syntaxFocus": "Input angka disimpan sebagai string",
            "explanation": "Menyimpan teks input uang tunai sebagai string agar pengguna bebas menghapus angka hingga kosong tanpa terjebak \"0\" membandel.",
            "whyUsed": "Mengonversi input number secara prematur saat mengetik sering merusak pengalaman kasir ketika menghapus digit."
          },
          {
            "code": "const filteredProducts = products.filter((p) =>",
            "syntaxFocus": "Derived State (tanpa useState)",
            "explanation": "Menghitung daftar produk tersaring langsung selama render dari gabungan props products dan state query.",
            "whyUsed": "Mustahil terjadi bug \"daftar tersaring tertinggal dari kata kunci\" karena selalu dihitung ulang serentak."
          },
          {
            "code": "  p.name.toLowerCase().includes(query.trim().toLowerCase())",
            "syntaxFocus": ".toLowerCase() & .trim()",
            "explanation": "Menyamakan huruf besar-kecil dan membuang spasi berlebih di awal/akhir kata kunci pencarian.",
            "whyUsed": "Kasir yang mengetik \" kopi \" tetap menemukan \"Kopi Arabika 250g\"."
          },
          {
            "code": ");",
            "syntaxFocus": "Akhir filter produk",
            "explanation": "Menghasilkan array baru berisi produk yang cocok dengan pencarian saat ini.",
            "whyUsed": "Array asli products sama sekali tidak berubah atau termutasi."
          },
          {
            "code": "const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);",
            "syntaxFocus": "Derived subtotal dengan .reduce()",
            "explanation": "Menghitung total belanja secara deterministik langsung dari array cart.",
            "whyUsed": "Menghilangkan kebutuhan useEffect untuk menyinkronkan total belanja."
          },
          {
            "code": "const cashReceived = Number(cashText.replace(/[^0-9]/g, \"\")) || 0;",
            "syntaxFocus": "Sanitasi digit & fallback || 0",
            "explanation": "Membuang karakter selain angka (titik/huruf) sebelum diubah menjadi number, dengan fallback aman 0 jika kosong/NaN.",
            "whyUsed": "Mencegah tampilan \"Kembalian: Rp NaN\" di layar kasir saat input dikosongkan."
          },
          {
            "code": "const changeDue = cashReceived - subtotal;",
            "syntaxFocus": "Derived changeDue",
            "explanation": "Menghitung uang kembalian (atau kekurangan jika negatif) langsung di fase render.",
            "whyUsed": "Bisa langsung dipakai untuk validasi tombol bayar: disabled={cart.length === 0 || changeDue < 0}."
          },
          {
            "code": "{cart.map((item) => (",
            "syntaxFocus": "List Rendering .map()",
            "explanation": "Memetakan setiap objek item keranjang menjadi satu elemen baris <li> JSX.",
            "whyUsed": "Setiap penambahan atau penghapusan elemen otomatis direfleksikan ke DOM."
          },
          {
            "code": "  <li key={item.sku} className=\"flex justify-between py-2\">",
            "syntaxFocus": "key={item.sku} (Identitas Stabil)",
            "explanation": "Memberikan identitas unik berbasis kode SKU produk (BUKAN indeks array) agar React mengenali baris mana yang dihapus/diubah.",
            "whyUsed": "Menjaga performa diffing tetap optimal dan mencegah state komponen anak tertukar antar-baris."
          },
          {
            "code": "    <span>{item.name} x {item.qty}</span>",
            "syntaxFocus": "Interpolasi nama & kuantitas",
            "explanation": "Menampilkan ringkasan baris belanja yang terbaca jelas oleh kasir.",
            "whyUsed": "Simpel, eksplisit, dan mudah dipindai mata di jam sibuk toko."
          },
          {
            "code": "  </li>",
            "syntaxFocus": "Penutup baris item",
            "explanation": "Menutup satu item dalam daftar keranjang.",
            "whyUsed": "Struktur list semantik <ul>/<li> membantu navigasi keyboard dan screen reader."
          },
          {
            "code": "))}",
            "syntaxFocus": "Penutup .map()",
            "explanation": "Mengakhiri ekspresi rendering daftar keranjang.",
            "whyUsed": "Mengembalikan array elemen JSX yang dipahami oleh mesin render React."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menyimpan hasil filter atau total ke useState terpisah",
          "mistake": "Menulis const [filtered, setFiltered] = useState([]) + useEffect untuk menyinkronkannya menyebabkan double render dan kode rawan lupa update.",
          "industryFix": "Hitung langsung sebagai const di tubuh komponen (Derived State)."
        },
        {
          "title": "Memakai key={index} pada daftar yang bisa dihapus",
          "mistake": "Menghapus item pertama membuat input atau animasi baris kedua mewarisi state milik item pertama.",
          "industryFix": "Gunakan primary key stabil seperti item.id atau item.sku."
        }
      ]
    },
    {
      "id": "f11-m8",
      "code": "11.8",
      "title": "Alur Kerja Tailwind CSS, Inspeksi DevTools & Blueprint Kasir",
      "summary": "Memahami bagaimana Tailwind CSS memetakan utilitas langsung ke properti CSS murni serta cara memakai Chrome DevTools Elements & Computed untuk mengaudit tampilan.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "Di ekosistem React dan Next.js modern, hampir semua tim industri memakai Tailwind CSS. Penting untuk dipahami: Tailwind BUKAN pengganti ilmu CSS—Tailwind adalah lapisan utilitas tipis yang setiap kelasnya memetakan 1-ke-1 ke properti CSS murni yang baru saja Anda pelajari! Misalnya flex items-center justify-between adalah persis display: flex; align-items: center; justify-content: space-between;, dan lg:grid-cols-[minmax(0,1fr)_360px] adalah media query 1024px yang kita bedah di Sub-Modul 1.5.",
        "Mengapa tim industri menyukai Tailwind? Karena Anda tidak perlu bolak-balik antara file komponen dan file .css terpisah, tidak takut merusak halaman lain saat mengubah satu class global (zero side-effect CSS), dan ukuran file CSS produksi sangat kecil karena compiler Tailwind hanya menyertakan class yang benar-benar dipakai di kode Anda.",
        "Terakhir, kuasai senjata harian engineer frontend: Chrome DevTools tab Elements. Klik kanan elemen mana pun → Inspect. Di panel kanan ada dua tab penting: Styles (menunjukkan aturan CSS mana yang menang dan mana yang dicoret karena kalah Specificity) dan Computed (menunjukkan diagram visual Box Model aktual dalam piksel: content, padding, border, margin). Jangan menebak bug tata letak—periksa langsung di diagram Box Model DevTools."
      ],
      "dissectedCode": {
        "title": "Bedah Baris demi Baris: Terjemahan CSS Murni ke Kelas Tailwind Produksi",
        "language": "tsx",
        "caption": "Lihat bagaimana setiap kelas Tailwind sebenarnya adalah properti CSS standar yang sangat terukur.",
        "lines": [
          {
            "code": "<div className=\"mx-auto max-w-6xl px-6 py-8\">",
            "syntaxFocus": "Container Terpusat (mx-auto, max-w-6xl, px-6, py-8)",
            "explanation": "mx-auto = margin-left/right: auto (memusatkan kotak); max-w-6xl = max-width: 72rem (1152px); px-6 = padding kiri-kanan 24px; py-8 = padding atas-bawah 32px.",
            "whyUsed": "Menjaga konten tidak terlalu melebar di monitor ultrawide sekaligus memberi ruang tepi yang lega di ponsel."
          },
          {
            "code": "  <div className=\"grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]\">",
            "syntaxFocus": "Prefix Responsif lg: & Nilai Arbitrer [...]",
            "explanation": "Default 1 kolom dengan gap 24px; mulai breakpoint lg (1024px) berubah menjadi 2 kolom kustom minmax(0,1fr) dan 360px.",
            "whyUsed": "Menulis layout responsif presisi tinggi langsung di elemen tanpa membuat file CSS baru."
          },
          {
            "code": "    <section className=\"min-w-0 border border-gray-200 bg-white p-5\">",
            "syntaxFocus": "Kelas Penyelamat min-w-0",
            "explanation": "min-w-0 = min-width: 0px. Dipasang pada anak Grid/Flex agar teks truncate atau tabel scroll-x bisa menyusut dengan benar.",
            "whyUsed": "Trik senior engineer nomor satu untuk membasmi bug layout meluber di dalam container flex/grid."
          },
          {
            "code": "      <p className=\"font-mono text-sm tabular-nums text-gray-900\">Rp 45.000</p>",
            "syntaxFocus": "Tipografi Angka tabular-nums",
            "explanation": "font-variant-numeric: tabular-nums membuat lebar setiap digit angka 0–9 sama persis.",
            "whyUsed": "Pada struk kasir dan tabel keuangan, ribuan dan ratusan akan selalu lurus sejajar vertikal dari atas ke bawah."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menulis kelas Tailwind secara dinamis lewat string template (Purge Bug)",
          "mistake": "Menulis className={`bg-${color}-500`} — compiler Tailwind memindai teks mentah saat build sehingga kelas dinamis ini tidak terdeteksi dan hilang di produksi!",
          "industryFix": "Selalu tulis nama kelas Tailwind secara utuh lewat peta objek eksplisit: const styles = { ok: \"bg-emerald-50 text-emerald-800\", err: \"bg-red-50 text-red-800\" }."
        }
      ],
      "includeSimulator": true
    }
  ],
  "challenge": {
    "title": "Perbaiki Mutasi State, Key Tidak Stabil & Double-Submit pada Keranjang Kasir",
    "fileName": "PosCartPanel.tsx",
    "language": "tsx",
    "context": "Komponen keranjang kasir TokoKarsa berikut memiliki 4 cacat kritis React: memakai mutasi langsung, belum memakai functional updater, memakai index sebagai key, dan lupa membuka pengunci tombol di blok finally. Lengkapi 5 bagian kosong di bawah ini.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "const subtotal = cart."
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "((sum, item) => sum + item.unitPrice * item.qty, 0);"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "function removeItem(sku: string) {"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "  setCart((prev) => prev."
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": "((item) => item.sku !== sku));"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "}"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "async function submitOrder() {"
          }
        ]
      },
      {
        "lineNumber": 6,
        "parts": [
          {
            "type": "text",
            "value": "  setIsSubmitting(true); try { await postOrder(cart); } "
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": " { setIsSubmitting(false); }"
          }
        ]
      },
      {
        "lineNumber": 7,
        "parts": [
          {
            "type": "text",
            "value": "}"
          }
        ]
      },
      {
        "lineNumber": 8,
        "parts": [
          {
            "type": "text",
            "value": "// Render baris item dengan identitas stabil:"
          }
        ]
      },
      {
        "lineNumber": 9,
        "parts": [
          {
            "type": "text",
            "value": "{cart.map((item) => <li key={item."
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": "}>{item.name}</li>)}"
          }
        ]
      },
      {
        "lineNumber": 10,
        "parts": [
          {
            "type": "text",
            "value": "<button type=\"button\" "
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": "={isSubmitting} onClick={submitOrder}>Bayar</button>"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "metode array",
        "acceptedAnswers": [
          "reduce"
        ],
        "hint": "Metode array untuk meringkas seluruh item keranjang menjadi satu nilai angka subtotal.",
        "widthCh": 10
      },
      "b2": {
        "id": "b2",
        "placeholder": "metode hapus",
        "acceptedAnswers": [
          "filter"
        ],
        "hint": "Metode immutabel untuk menghasilkan array baru tanpa item yang cocok dengan sku.",
        "widthCh": 10
      },
      "b3": {
        "id": "b3",
        "placeholder": "blok penutup",
        "acceptedAnswers": [
          "finally"
        ],
        "hint": "Blok yang DIJAMIN selalu dieksekusi baik try berhasil maupun error agar tombol tidak membeku.",
        "widthCh": 10
      },
      "b4": {
        "id": "b4",
        "placeholder": "field unik",
        "acceptedAnswers": [
          "sku"
        ],
        "hint": "Gunakan kode unik produk (bukan index) agar React tidak salah memetakan baris.",
        "widthCh": 8
      },
      "b5": {
        "id": "b5",
        "placeholder": "atribut HTML",
        "acceptedAnswers": [
          "disabled"
        ],
        "hint": "Atribut tombol untuk mengunci klik ganda selama isSubmitting bernilai true.",
        "widthCh": 11
      }
    },
    "expectedOutput": [
      "[OK] Derived state subtotal dihitung murni dengan .reduce() tanpa useEffect.",
      "[OK] Penghapusan item memakai .filter() immutabel + functional updater.",
      "[OK] Pengunci anti double-submit aman karena dilepas di blok finally.",
      "[OK] List rendering menggunakan key={item.sku} yang stabil."
    ]
  },
  "scratchMission": {
    "title": "Bangun Komponen Layar Kasir Interaktif TokoKarsa dari Nol",
    "milestoneName": "Milestone 03 · Layar Kasir Reaktif React",
    "scenario": "Tulis komponen PosCashierPage.tsx yang memiliki state keranjang (useState), penambahan item secara immutabel dengan functional updater, perhitungan subtotal sebagai Derived State, daftar item dengan key stabil, serta fungsi checkout anti double-submit menggunakan try-finally.",
    "fileName": "src/pages/PosCashierPage.tsx",
    "requirements": [
      "Deklarasikan state keranjang (useState) dan status pengiriman (isSubmitting).",
      "Buat fungsi tambah item secara immutabel menggunakan functional updater (prev => ...).",
      "Hitung subtotal sebagai Derived State memakai .reduce() tanpa state duplikat.",
      "Render daftar item menggunakan .map() dengan key={item.sku} (atau item.id).",
      "Implementasikan handleCheckout dengan penguncian disabled={isSubmitting} dan pemulihan di blok finally."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Deklarasikan State Keranjang & Pengunci Submit",
        "instruction": "Impor useState dari \"react\", lalu buat state cart bertipe CartItem[] dan isSubmitting bertipe boolean di dalam komponen PosCashierPage.",
        "whyItMatters": "Memisahkan data keranjang dari status jaringan membuat UI bisa bereaksi secara deklaratif tanpa menyentuh DOM manual.",
        "syntaxTip": "const [cart, setCart] = useState<CartItem[]>([]);\nconst [isSubmitting, setIsSubmitting] = useState(false);",
        "ruleIds": [
          "r1"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Tulis Handler Tambah Item Secara Immutabel",
        "instruction": "Buat fungsi handleAdd(product) yang memakai setCart((prev) => ...) untuk menaikkan qty jika SKU sudah ada (.map) atau menambah item baru ([...prev, newItem]).",
        "whyItMatters": "Functional updater + immutability mencegah item hilang saat kasir memindai barcode secara beruntun.",
        "syntaxTip": "setCart((prev) => {\n  const found = prev.find((i) => i.sku === product.sku);\n  return found ? prev.map((i) => i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, qty: 1 }];\n});",
        "ruleIds": [
          "r2"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Hitung Subtotal Sebagai Derived State",
        "instruction": "Hitung total belanja langsung di tubuh komponen menggunakan cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0). Jangan pakai useEffect.",
        "whyItMatters": "Menghilangkan risiko total belanja tidak sinkron dengan isi daftar keranjang.",
        "syntaxTip": "const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Bangun Handler Checkout Anti Double-Submit (try-finally)",
        "instruction": "Tulis async function handleCheckout() yang mengunci setIsSubmitting(true), memeriksa res.ok, dan WAJIB memanggil setIsSubmitting(false) di dalam blok finally.",
        "whyItMatters": "Mencegah transaksi tercatat ganda dan menjamin tombol tidak membeku selamanya ketika koneksi terputus.",
        "syntaxTip": "if (isSubmitting || cart.length === 0) return;\nsetIsSubmitting(true);\ntry { ... } finally { setIsSubmitting(false); }",
        "ruleIds": [
          "r5"
        ]
      },
      {
        "stepNumber": 5,
        "title": "Render Daftar Item (Key Stabil) & Tombol Terkunci",
        "instruction": "Tampilkan daftar keranjang dengan cart.map((item) => <li key={item.sku}>...</li>) dan pasang atribut disabled={isSubmitting || cart.length === 0} pada tombol Bayar.",
        "whyItMatters": "Key berbasis SKU menjaga integritas diffing React dan atribut disabled melindungi kasir dari klik ganda.",
        "syntaxTip": "{cart.map((item) => <li key={item.sku}>{item.name} x {item.qty}</li>)}\n<button type=\"button\" disabled={isSubmitting} onClick={handleCheckout}>Bayar</button>",
        "ruleIds": [
          "r4",
          "r6"
        ]
      }
    ],
    "starterCode": "import { useState } from 'react';\n\ninterface CartItem {\n  sku: string;\n  name: string;\n  unitPrice: number;\n  qty: number;\n}\n\nexport function PosCashierPage() {\n  // Langkah 1: Deklarasikan state cart & isSubmitting\n\n  // Langkah 2: Fungsi handleAdd immutabel dengan functional updater\n\n  // Langkah 3: Derived state subtotal dengan .reduce()\n\n  // Langkah 4: handleCheckout async dengan try-finally\n\n  // Langkah 5: Return JSX daftar key={item.sku} & tombol disabled={isSubmitting}\n  return <section></section>;\n}\n",
    "solutionCode": "import { useState } from 'react';\n\ninterface CartItem {\n  sku: string;\n  name: string;\n  unitPrice: number;\n  qty: number;\n}\n\ninterface ProductInput {\n  sku: string;\n  name: string;\n  unitPrice: number;\n}\n\nexport function PosCashierPage() {\n  const [cart, setCart] = useState<CartItem[]>([]);\n  const [isSubmitting, setIsSubmitting] = useState(false);\n  const [errorMessage, setErrorMessage] = useState<string | null>(null);\n\n  function handleAdd(product: ProductInput) {\n    setCart((prev) => {\n      const existing = prev.find((item) => item.sku === product.sku);\n      if (existing) {\n        return prev.map((item) =>\n          item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item\n        );\n      }\n      return [...prev, { ...product, qty: 1 }];\n    });\n  }\n\n  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);\n\n  async function handleCheckout() {\n    if (isSubmitting || cart.length === 0) return;\n    setIsSubmitting(true);\n    setErrorMessage(null);\n    try {\n      const res = await fetch('/api/orders', {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ items: cart.map((i) => ({ sku: i.sku, qty: i.qty })) }),\n      });\n      if (!res.ok) throw new Error('Transaksi ditolak server');\n      setCart([]);\n    } catch (err) {\n      setErrorMessage(err instanceof Error ? err.message : 'Gagal terhubung ke server');\n    } finally {\n      setIsSubmitting(false);\n    }\n  }\n\n  return (\n    <section>\n      <button\n        type=\"button\"\n        onClick={() => handleAdd({ sku: 'KOPI-01', name: 'Kopi Arabika', unitPrice: 28000 })}\n      >\n        Tambah Kopi\n      </button>\n\n      {cart.length === 0 ? (\n        <p>Keranjang masih kosong.</p>\n      ) : (\n        <ul>\n          {cart.map((item) => (\n            <li key={item.sku}>\n              {item.name} x {item.qty}\n            </li>\n          ))}\n        </ul>\n      )}\n\n      <p>Total: Rp {subtotal.toLocaleString('id-ID')}</p>\n      {errorMessage && <p role=\"alert\">{errorMessage}</p>}\n\n      <button type=\"button\" disabled={isSubmitting || cart.length === 0} onClick={handleCheckout}>\n        {isSubmitting ? 'Memproses...' : 'Proses Pembayaran'}\n      </button>\n    </section>\n  );\n}\n",
    "rules": [
      {
        "id": "r1",
        "label": "Menggunakan useState untuk keranjang dan status isSubmitting",
        "anyPatterns": [
          "usestate"
        ]
      },
      {
        "id": "r2",
        "label": "Pembaruan state immutabel dengan functional updater (prev => ...)",
        "anyPatterns": [
          "setcart((prev)",
          "setcart(prev"
        ]
      },
      {
        "id": "r3",
        "label": "Menghitung subtotal sebagai Derived State memakai .reduce()",
        "anyPatterns": [
          ".reduce("
        ]
      },
      {
        "id": "r4",
        "label": "Merender daftar item memakai .map() dengan key stabil (sku/id)",
        "anyPatterns": [
          "key={item.sku}",
          "key={item.id}"
        ]
      },
      {
        "id": "r5",
        "label": "Membuka pengunci tombol secara aman di blok finally",
        "anyPatterns": [
          "finally"
        ]
      },
      {
        "id": "r6",
        "label": "Menonaktifkan tombol bayar dengan atribut disabled={isSubmitting...}",
        "anyPatterns": [
          "disabled={issubmitting"
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] PosCashierPage menerapkan pola UI = f(state) secara deklaratif.",
      "[PASS] Tidak ada mutasi array langsung dan tidak ada derived state duplikat.",
      "[PASS] Proteksi anti double-submit dan pemulihan blok finally terverifikasi."
    ]
  },
  "quiz": [
    {
      "id": "f11-q1",
      "question": "Mengapa mengubah array keranjang dengan cart.push(item); setCart(cart); sering membuat tampilan React tidak ikut diperbarui?",
      "options": [
        "Karena metode .push() dilarang di JavaScript modern",
        "Karena referensi objek array di memori tetap sama sehingga React mengira state tidak berubah",
        "Karena setCart hanya menerima tipe data string",
        "Karena React membutuhkan window.location.reload() setelah push"
      ],
      "correctIndex": 1,
      "explanation": "React membandingkan state lama dan baru berdasarkan referensi memori (Object.is). Mutasi langsung mempertahankan alamat memori yang sama sehingga React melewati re-render."
    },
    {
      "id": "f11-q2",
      "question": "Apa kesalahan fatal dari kode JSX: <button onClick={handleDelete(item.sku)}>Hapus</button>?",
      "options": [
        "Nama atribut seharusnya onclick huruf kecil semua",
        "Fungsi handleDelete langsung dieksekusi SAAT render berlangsung, bukan saat tombol diklik",
        "item.sku tidak bisa dikirim sebagai argumen fungsi",
        "Tombol wajib dibungkus di dalam tag <form>"
      ],
      "correctIndex": 1,
      "explanation": "Menaruh tanda kurung pemanggilan langsung mengeksekusi fungsi di tengah fase render. Seharusnya ditulis onClick={() => handleDelete(item.sku)}."
    },
    {
      "id": "f11-q3",
      "question": "Kasir ingin menampilkan total harga keranjang. Manakah pendekatan terbaik standar React?",
      "options": [
        "Buat state terpisah const [total, setTotal] = useState(0) dan sinkronkan dengan useEffect",
        "Hitung langsung saat render sebagai variabel turunan: const total = cart.reduce(...)",
        "Simpan total di document.getElementById(\"total\").innerText",
        "Kirim permintaan ke server setiap kali angka berubah tanpa menghitung di UI"
      ],
      "correctIndex": 1,
      "explanation": "Total belanja adalah Derived State dari cart. Menghitungnya langsung saat render mencegah double-render dan menjamin total selalu 100% sinkron dengan isi keranjang."
    },
    {
      "id": "f11-q4",
      "question": "Mengapa memakai key={index} saat merender daftar item keranjang yang bisa dihapus sangat berbahaya?",
      "options": [
        "Karena JavaScript tidak mendukung angka sebagai key",
        "Saat item di awal/tengah dihapus, indeks bergeser sehingga React bisa salah memasangkan state/fokus ke item yang keliru",
        "Karena membuat ukuran bundel CSS menjadi dua kali lipat",
        "Karena browser akan memblokir event klik pada elemen tersebut"
      ],
      "correctIndex": 1,
      "explanation": "React menggunakan key untuk melacak identitas setiap elemen antar-render. Gunakan ID stabil seperti item.sku atau item.id."
    },
    {
      "id": "f11-q5",
      "question": "Dalam custom hook pencarian produk ke API, apa fungsi mengembalikan () => controller.abort() di akhir useEffect?",
      "options": [
        "Menghapus seluruh cache localStorage browser",
        "Membatalkan request pencarian lama saat kata kunci baru diketik agar respons lambat tidak menimpa hasil terbaru (Race Condition)",
        "Mempercepat koneksi internet pengguna secara otomatis",
        "Memaksa React merender ulang halaman dua kali"
      ],
      "correctIndex": 1,
      "explanation": "Cleanup function dengan AbortController mencegah respons jaringan lama yang datang terlambat menimpa hasil pencarian yang lebih baru."
    },
    {
      "id": "f11-q6",
      "question": "Mengapa setIsSubmitting(false) wajib diletakkan di dalam blok finally pada handler submit pembayaran?",
      "options": [
        "Agar tombol tetap terkunci permanen setelah transaksi pertama selesai",
        "Karena blok finally selalu berjalan baik transaksi berhasil maupun gagal/error sehingga tombol tidak membeku selamanya",
        "Karena JavaScript melarang pemanggilan setState di dalam blok try",
        "Agar transaksi otomatis dicoba ulang 10 kali"
      ],
      "correctIndex": 1,
      "explanation": "Jika setIsSubmitting(false) hanya ada di blok try, satu kegagalan jaringan saja akan membuat tombol Bayar terkunci mati sampai halaman di-refresh."
    },
    {
      "id": "f11-q7",
      "question": "Dua komponen sejajar (ProductCatalog dan CartSummary) membutuhkan state keranjang yang sama. Apa solusi idiomatis React pertama yang harus dipakai?",
      "options": [
        "Menyimpan keranjang di variabel global window.cart",
        "Lifting State Up: memindahkan state keranjang ke komponen induk terdekat lalu mengirim data & callback lewat props",
        "Menduplikasi useState cart di kedua komponen secara terpisah",
        "Menggunakan document.querySelector untuk membaca DOM komponen tetangga"
      ],
      "correctIndex": 1,
      "explanation": "Lifting State Up menjaga Single Source of Truth dengan aliran data searah dari induk ke anak."
    },
    {
      "id": "f11-q8",
      "question": "Kapan Next.js (SSR/RSC) memberikan keunggulan paling nyata dibandingkan React + Vite (SPA)?",
      "options": [
        "Saat membangun kalkulator offline tanpa jaringan internet",
        "Saat membangun halaman publik yang butuh SEO Google kuat, pratinjau tautan sosial, dan muat konten awal (FCP) cepat",
        "Saat membangun aplikasi kasir internal yang selalu berada di balik layar login",
        "Saat Anda tidak ingin menggunakan React sama sekali"
      ],
      "correctIndex": 1,
      "explanation": "SSR/RSC mengirim HTML utuh dari server sehingga sangat unggul untuk SEO dan halaman publik, sementara SPA React + Vite lebih ringkas untuk aplikasi internal/POS di balik login."
    }
  ]
};
