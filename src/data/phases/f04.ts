import type { RawPhaseModule } from '../../types';

export const PHASE_F04: RawPhaseModule = {
  id: 4,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'Layout & Responsive',
  shortTitle: 'Layout & Responsive',
  subtitle:
    'Menguasai tata letak CSS modern secara bertahap: Flexbox I & II untuk satu sumbu, CSS Grid I & II untuk dua dimensi, Responsive Design Mobile-First beserta gambar responsif, dan pola layout umum Toko Karsa hingga layar kasir 2 kolom.',
  estimatedMinutes: 840,
  posMilestone:
    'Landing page Toko Karsa yang responsif (HP & laptop) + pratinjau layar kasir 2 kolom',
  objectives: [
    'Mengatur wadah Flexbox (container) dan anak-anaknya (item) memakai flex-direction, justify-content, dan align-items pada sumbu utama dan sumbu silang.',
    'Mengelola pembungkusan baris, jarak aman, dan pembagian sisa ruang dengan flex-wrap, gap, flex-grow, flex-shrink, flex-basis, shorthand flex, dan align-self.',
    'Merancang kisi dua dimensi memakai CSS Grid (grid-template-columns/rows, fr, repeat, gap, dan minmax) serta mencegah overflow lewat minmax(0, 1fr).',
    'Menyusun kerangka halaman utuh dengan grid-template-areas dan grid kartu adaptif memakai repeat(auto-fit, minmax(...)), termasuk membedakan auto-fit dari auto-fill.',
    'Menerapkan pendekatan Mobile-First lewat @media (min-width: ...), breakpoint umum, meta viewport, dan gambar responsif (max-width, aspect-ratio, object-fit, srcset, <picture>).',
    'Menggabungkan Flexbox, CSS Grid, dan Mobile-First untuk membangun pola header–sidebar–konten, grid kartu produk sejajar tinggi, dan layar kasir 2 kolom Toko Karsa.',
  ],
  simulatorId: 'http-layout',
  simulatorTitle: 'Studio Tata Letak Responsif & Box Model Kasir',
  simulatorSubtitle:
    'Uji perubahan tampilan Desktop, Tablet, dan Mobile pada CSS Grid 2 kolom Toko Karsa serta bandingkan dampak box-sizing: border-box vs content-box.',
  submodules: [
    {
      id: 'f04-m1',
      code: '04.1',
      title: 'Flexbox I: Container, Item, Arah & Perataan Sumbu',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan flex container dan flex item, menentukan arah susunan dengan flex-direction, serta meratakan elemen di kedua sumbu memakai justify-content dan align-items.',
      estimatedMinutes: 140,
      paragraphs: [
        'Di Fase 03 kamu sudah memakai display: inline-block untuk menjejerkan tautan menu satu baris. Cara tersebut masih membutuhkan perhitungan manual saat kita ingin mendorong logo ke kiri, menaruh menu di kanan, dan menyejajarkan keduanya tepat di tengah secara vertikal. Flexbox (Flexible Box Layout) dibuat untuk menyelesaikan tugas satu dimensi—yaitu menata deretan elemen dalam satu baris mendatar ATAU satu kolom menurun.',
        'Aturan pertama Flexbox adalah memahami hubungan dua peran: Flex Container (elemen induk yang diberi display: flex;) dan Flex Item (elemen anak langsung di dalam induk tersebut). Properti flex-direction menentukan arah sumbu utama (Main Axis): nilai bawaannya adalah row (kiri ke kanan), sedangkan column menumpuk item dari atas ke bawah. Ada pula row-reverse dan column-reverse bila urutan visualnya perlu dibalik.',
        'Setelah arah sumbu utama jelas, kita tinggal mengendalikan dua properti perataan. Properti justify-content selalu meratakan item di sepanjang Main Axis—misalnya flex-start, center, flex-end, space-between (ujung ke ujung), space-around, atau space-evenly (jarak benar-benar sama di semua sisi). Sementara itu, align-items selalu meratakan item di sepanjang Cross Axis (sumbu tegak lurus dari Main Axis)—misalnya stretch (bawaan, meregang setinggi wadah), flex-start, center, flex-end, atau baseline (meratakan garis dasar teks).',
        'Coba sendiri: pada sebuah <header> berisi <h1>Toko Karsa</h1> dan <nav> di dalamnya, tambahkan display: flex; justify-content: space-between; align-items: center;. Lihat bagaimana judul langsung rapat kiri, menu rapat kanan, dan keduanya sejajar rapi di tengah tinggi header.',
      ],
      analogy:
        'Bayangkan barisan gelas kopi di atas meja bar Toko Karsa. Meja barnya adalah flex container dan setiap gelas adalah flex item. Mengubah flex-direction seperti menentukan apakah gelas ditaruh berjajar ke samping (row) atau ke belakang (column). justify-content mengatur kerapatan gelas di sepanjang barisan tersebut, sedangkan align-items mengatur posisi gelas terhadap tepi depan dan belakang meja.',
      bullets: [
        'Flexbox fokus pada tata letak 1 dimensi: satu baris (row) atau satu kolom (column).',
        'Pasang display: flex pada induk (container); anak langsungnya otomatis menjadi flex item.',
        'flex-direction menentukan arah Main Axis (bawaan: row).',
        'justify-content meratakan item di Main Axis (contoh: center, space-between, space-evenly).',
        'align-items meratakan item di Cross Axis (contoh: stretch, center, flex-start, baseline).',
      ],
      table: {
        caption: 'Tabel 4.1 — Properti Utama Flexbox I dan Fungsinya',
        headers: ['Properti', 'Berlaku Pada', 'Nilai Umum', 'Fungsi Singkat'],
        rows: [
          ['display: flex', 'Container', 'flex', 'Mengaktifkan mode Flexbox bagi anak langsung'],
          ['flex-direction', 'Container', 'row / column / row-reverse / column-reverse', 'Menentukan arah Main Axis'],
          ['justify-content', 'Container', 'flex-start / center / flex-end / space-between / space-around / space-evenly', 'Mengatur distribusi ruang di sepanjang Main Axis'],
          ['align-items', 'Container', 'stretch / flex-start / center / flex-end / baseline', 'Mengatur perataan item di sepanjang Cross Axis'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Baris Atas & Kartu Vertikal dengan Flexbox I',
        language: 'css',
        caption:
          'Memahami perubahan peran Main Axis dan Cross Axis pada arah row serta column.',
        lines: [
          {
            code: '.baris-header { display: flex; flex-direction: row; justify-content: space-between; align-items: center; }',
            syntaxFocus: 'Flexbox arah horizontal (row)',
            explanation:
              'Container menjejerkan anak langsung secara mendatar, mendorong elemen pertama ke kiri dan elemen terakhir ke kanan, serta menyejajarkan keduanya di tengah vertikal.',
            whyUsed:
              'Pola paling umum untuk kepala halaman agar judul dan navigasi tetap rapi tanpa position: absolute.',
          },
          {
            code: '.baris-tengah { display: flex; justify-content: center; align-items: center; min-height: 12rem; }',
            syntaxFocus: 'Pemusatan vertikal dan horizontal',
            explanation:
              'Karena Main Axis mendatar dan Cross Axis vertikal, gabungan center pada keduanya menempatkan item tepat di pusat kotak.',
            whyUsed:
              'Menyelesaikan tantangan klasik memusatkan tombol atau pesan tepat di tengah ruang hanya dengan 3 baris.',
          },
          {
            code: '.tumpuk-kolom { display: flex; flex-direction: column; align-items: flex-start; }',
            syntaxFocus: 'Perubahan sumbu pada flex-direction: column',
            explanation:
              'Main Axis kini berputar menjadi vertikal, sehingga align-items: flex-start mengatur posisi mendatar item agar merapat ke kiri (tidak meregang penuh).',
            whyUsed:
              'Berguna saat menumpuk label, judul, dan tombol di dalam satu kotak tanpa memaksa tombol melebar 100%.',
          },
          {
            code: '.baris-sebar { display: flex; justify-content: space-evenly; align-items: baseline; }',
            syntaxFocus: 'space-evenly dan baseline',
            explanation:
              'Membagi ruang sisa sama persis di tepi kiri, antarelemen, dan tepi kanan, sembari meluruskan garis dasar huruf meski ukuran font berbeda.',
            whyUsed:
              'Membuat deretan label harga dengan teks besar dan teks satuan kecil tetap tampak lurus secara tipografi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m1-ex1',
          title: 'Kenali Main Axis dan Cross Axis',
          instruction:
            'Ganti tanda ??? dengan mendatar atau vertikal sesuai arah sumbu saat flex-direction bernilai row atau column.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan mendatar atau vertikal\nconsole.log("Main Axis saat flex-direction row:", "???");\nconsole.log("Cross Axis saat flex-direction row:", "???");\nconsole.log("Main Axis saat flex-direction column:", "???");\n',
          expectedOutput: [
            'Main Axis saat flex-direction row: mendatar',
            'Cross Axis saat flex-direction row: vertikal',
            'Main Axis saat flex-direction column: vertikal',
          ],
          hints: [
            'Nilai row menyusun item ke samping (mendatar), sehingga Main Axis-nya mendatar.',
            'Cross Axis selalu tegak lurus dengan Main Axis.',
          ],
          solution:
            'console.log("Main Axis saat flex-direction row:", "mendatar");\nconsole.log("Cross Axis saat flex-direction row:", "vertikal");\nconsole.log("Main Axis saat flex-direction column:", "vertikal");',
        },
        {
          id: 'f04-m1-ex2',
          title: 'Pilih Properti Perataan Sumbu yang Tepat',
          instruction:
            'Ganti tanda ??? dengan justify-content, align-items, atau display: flex.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan properti Flexbox yang sesuai\nconsole.log("Mengaktifkan Flexbox pada container:", "???");\nconsole.log("Meratakan item sepanjang Main Axis:", "???");\nconsole.log("Meratakan item sepanjang Cross Axis:", "???");\n',
          expectedOutput: [
            'Mengaktifkan Flexbox pada container: display: flex',
            'Meratakan item sepanjang Main Axis: justify-content',
            'Meratakan item sepanjang Cross Axis: align-items',
          ],
          hints: [
            'Ingat pasangan: Main Axis dikendalikan justify-content, Cross Axis dikendalikan align-items.',
            'Flexbox selalu diaktifkan di elemen induk menggunakan display: flex.',
          ],
          solution:
            'console.log("Mengaktifkan Flexbox pada container:", "display: flex");\nconsole.log("Meratakan item sepanjang Main Axis:", "justify-content");\nconsole.log("Meratakan item sepanjang Cross Axis:", "align-items");',
        },
        {
          id: 'f04-m1-ex3',
          title: 'Pilih Nilai justify-content untuk Baris Header & Struk',
          instruction:
            'Ganti tanda ??? dengan space-between, space-evenly, atau center.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan nilai justify-content yang paling tepat\nconsole.log("Item pertama mentok kiri dan terakhir mentok kanan:", "???");\nconsole.log("Semua item berkumpul tepat di tengah Main Axis:", "???");\nconsole.log("Jarak antar-item dan tepi kiri-kanan benar-benar sama:", "???");\n',
          expectedOutput: [
            'Item pertama mentok kiri dan terakhir mentok kanan: space-between',
            'Semua item berkumpul tepat di tengah Main Axis: center',
            'Jarak antar-item dan tepi kiri-kanan benar-benar sama: space-evenly',
          ],
          hints: [
            'space-between mendorong item ujung ke ujung tanpa ruang kosong di tepi luar.',
            'space-evenly membagi semua celah (termasuk tepi luar) dengan ukuran identik.',
          ],
          solution:
            'console.log("Item pertama mentok kiri dan terakhir mentok kanan:", "space-between");\nconsole.log("Semua item berkumpul tepat di tengah Main Axis:", "center");\nconsole.log("Jarak antar-item dan tepi kiri-kanan benar-benar sama:", "space-evenly");',
        },
      ],
      pitfalls: [
        {
          title: 'Memasang justify-content atau align-items pada item, bukan container',
          mistake:
            'Menulis .item-menu { justify-content: center; } pada elemen anak, bukan pada induk yang memiliki display: flex;.',
          industryFix:
            'Selalu taruh display: flex, flex-direction, justify-content, dan align-items pada elemen induk (container).',
        },
        {
          title: 'Lupa bahwa sumbu ikut berputar saat memakai flex-direction: column',
          mistake:
            'Tetap menulis justify-content: center; saat ingin memusatkan teks secara mendatar di dalam wadah flex-direction: column;.',
          industryFix:
            'Saat flex-direction bernilai column, gunakan align-items untuk perataan mendatar dan justify-content untuk perataan vertikal.',
        },
      ],
    },
    {
      id: 'f04-m2',
      code: '04.2',
      title: 'Flexbox II: flex-wrap, gap, flex-grow/shrink/basis & Pola Navbar',
      summary:
        'Setelah sub-modul ini kamu bisa membungkus item ke baris berikutnya dengan flex-wrap, memberi jarak seragam lewat gap, membagi ruang memakai flex-grow/shrink/basis atau shorthand flex, serta merakit navbar rapi.',
      estimatedMinutes: 140,
      paragraphs: [
        'Secara bawaan, Flexbox berusaha memaksa semua item tetap duduk di satu baris (flex-wrap: nowrap). Ketika ruang menyempit atau jumlah tautan navigasi bertambah banyak, item-item tersebut akan terjepit atau meluber keluar layar. Dengan menambahkan flex-wrap: wrap;, item yang tidak lagi muat otomatis turun ke baris berikutnya dengan rapi. Padukan dengan properti gap (misalnya gap: 0.75rem 1rem; atau row-gap/column-gap) untuk memberi celah seragam di antara item tanpa perlu mengatur margin kanan-kiri satu per satu.',
        'Berikutnya, tiga properti pada flex item mengatur bagaimana ukuran setiap item ikut bernapas terhadap ruang container: flex-basis menentukan ukuran awal ideal item sebelum sisa ruang dibagikan, flex-grow menentukan seberapa besar porsi ruang sisa yang boleh diambil item (bawaan 0, artinya tidak membesar), dan flex-shrink menentukan apakah item boleh menyusut ketika ruang kurang (bawaan 1, artinya boleh menyusut).',
        'Dalam penulisan harian, ketiga properti itu digabung ke dalam shorthand flex: grow shrink basis;. Contoh paling sering dipakai: flex: 1; (setara flex: 1 1 0%, membagi seluruh ruang container secara sama rata mulai dari basis 0% — berbeda dari flex: 1 1 auto yang mengukur isi konten dulu baru membagi sisa ruang) dan flex: 0 0 240px; (item terkunci tepat 240px, tidak membesar maupun menyusut). Perhatikan juga bahwa saat flex-direction: column, flex-basis mengatur tinggi (bukan lebar). Jika ada satu item saja yang ingin diratakan berbeda dari teman-temannya pada Cross Axis—misal satu tombol menempel di bawah atau kanan—pasang align-self langsung pada item tersebut.',
        'Coba sendiri: buat navbar Toko Karsa berisi logo di kiri dan 4 tautan menu di kanan dengan display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem 1.5rem;. Lalu kecilkan lebar jendela browser untuk melihat tautan otomatis turun baris tanpa bertabrakan.',
      ],
      analogy:
        'Bayangkan rak etalase roti Toko Karsa yang muat 4 kotak per baris. Jika ada 6 kotak dan flex-wrap masih nowrap, kotak ke-5 dan ke-6 akan tergencet keluar rak. Dengan flex-wrap: wrap, kotak ekstra otomatis turun rapi ke rak bawahnya. Sedangkan flex-grow seperti aturan "siapa yang boleh melar mengisi sisa meja kosong", dan flex-shrink seperti "siapa yang boleh sedikit meramping saat meja sempit".',
      bullets: [
        'Tambahkan flex-wrap: wrap agar item otomatis turun baris saat lebar wadah tidak mencukupi.',
        'Gunakan gap (atau row-gap / column-gap) untuk jarak antar-item yang bersih tanpa margin berlebih.',
        'Shorthand flex ditulis berurutan: flex-grow flex-shrink flex-basis.',
        'flex: 0 0 240px mengunci lebar item agar tidak melar ataupun menyusut.',
        'align-self menimpa aturan align-items induk khusus untuk satu flex item saja.',
      ],
      table: {
        caption: 'Tabel 4.2 — Properti Flexbox II untuk Pembungkusan & Proporsi Ruang',
        headers: ['Properti', 'Target', 'Contoh Nilai', 'Arti Praktis'],
        rows: [
          ['flex-wrap', 'Container', 'wrap / nowrap', 'Izinkan item turun baris atau paksa satu baris'],
          ['gap', 'Container', '1rem / 0.75rem 1.5rem', 'Jarak seragam antarbaris dan antarkolom item'],
          ['flex-grow', 'Item', '0 / 1 / 2', 'Porsi penyerapan ruang sisa (0 = tidak melar)'],
          ['flex-shrink', 'Item', '0 / 1', 'Izin menyusut saat sempit (0 = dilarang menyusut)'],
          ['flex-basis', 'Item', '220px / 14rem / auto', 'Ukuran dasar ideal sebelum ruang sisa dibagi'],
          ['flex (shorthand)', 'Item', '1 / 0 0 240px', 'Gabungan ringkas grow, shrink, dan basis'],
          ['align-self', 'Item', 'flex-end / center / stretch', 'Pengecualian posisi Cross Axis untuk satu item'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Navbar Responsif & Baris Kartu Flexbox',
        language: 'css',
        caption:
          'Pola Flexbox II yang menjaga tautan dan deretan kartu tetap rapi saat ruang menyempit.',
        lines: [
          {
            code: '.navbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem 1.5rem; }',
            syntaxFocus: 'Pola navbar aman dengan flex-wrap & gap',
            explanation:
              'Logo dan daftar menu berjajar rapi, tetapi saat layar sempit daftar menu otomatis turun ke baris kedua dengan jarak vertikal 0.75rem.',
            whyUsed:
              'Mencegah teks tautan bertumpuk atau memotong tepi kanan layar ponsel.',
          },
          {
            code: '.nav-logo { flex: 0 0 auto; }',
            syntaxFocus: 'Shorthand flex tanpa grow/shrink',
            explanation:
              'Melarang logo melar mengambil ruang berlebih ataupun menyusut hingga teks mereknya terpotong.',
            whyUsed:
              'Identitas toko selalu terbaca utuh di ukuran layar mana pun.',
          },
          {
            code: '.baris-kartu { display: flex; flex-wrap: wrap; gap: 1rem; }',
            syntaxFocus: 'Deretan kartu fleksibel berjarak gap',
            explanation:
              'Kartu-kartu disusun satu baris selama muat, dan otomatis turun ke baris berikut dengan jarak rata 1rem.',
            whyUsed:
              'Menghindari trik margin-right manual yang menyisakan celah aneh di sisi kanan.',
          },
          {
            code: '.kartu-fleks { flex: 1 1 220px; }',
            syntaxFocus: 'Item adaptif berbasis lebar minimum 220px',
            explanation:
              'Setiap kartu berawal dari 220px, boleh menyusut bila layar sangat sempit, dan membesar mengisi sisa ruang baris secara seimbang.',
            whyUsed:
              'Membuat deretan kartu langsung menyesuaikan lebar wadah secara luwes.',
          },
          {
            code: '.aksi-akhir { align-self: flex-end; }',
            syntaxFocus: 'Pengecualian align-self pada satu item',
            explanation:
              'Menggeser hanya satu item ke ujung Cross Axis tanpa mengubah posisi item saudara lainnya.',
            whyUsed:
              'Praktis saat satu tombol atau catatan perlu disejajarkan berbeda dari item lain.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m2-ex1',
          title: 'Urutan Shorthand Properti flex',
          instruction:
            'Pada aturan flex: 0 1 240px;, ganti tanda ??? dengan nilai masing-masing bagian.',
          difficulty: 1,
          starterCode:
            '// Aturan: flex: 0 1 240px;\nconsole.log("Nilai flex-grow:", "???");\nconsole.log("Nilai flex-shrink:", "???");\nconsole.log("Nilai flex-basis:", "???");\n',
          expectedOutput: [
            'Nilai flex-grow: 0',
            'Nilai flex-shrink: 1',
            'Nilai flex-basis: 240px',
          ],
          hints: [
            'Urutan shorthand flex adalah grow lalu shrink lalu basis.',
            'Angka pertama 0, kedua 1, dan nilai ukuran ketiga 240px.',
          ],
          solution:
            'console.log("Nilai flex-grow:", "0");\nconsole.log("Nilai flex-shrink:", "1");\nconsole.log("Nilai flex-basis:", "240px");',
        },
        {
          id: 'f04-m2-ex2',
          title: 'Cegah Item Meluber & Beri Jarak Seragam',
          instruction:
            'Ganti tanda ??? dengan flex-wrap: wrap, gap, atau align-self.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan properti CSS yang sesuai\nconsole.log("Izinkan item turun ke baris berikutnya:", "???");\nconsole.log("Beri jarak seragam antar-item tanpa margin tepi:", "???");\nconsole.log("Atur perataan Cross Axis khusus satu item saja:", "???");\n',
          expectedOutput: [
            'Izinkan item turun ke baris berikutnya: flex-wrap: wrap',
            'Beri jarak seragam antar-item tanpa margin tepi: gap',
            'Atur perataan Cross Axis khusus satu item saja: align-self',
          ],
          hints: [
            'Bawaan Flexbox adalah nowrap; gunakan flex-wrap: wrap agar item bisa pindah baris.',
            'Untuk satu item pengecualian di Cross Axis, gunakan align-self.',
          ],
          solution:
            'console.log("Izinkan item turun ke baris berikutnya:", "flex-wrap: wrap");\nconsole.log("Beri jarak seragam antar-item tanpa margin tepi:", "gap");\nconsole.log("Atur perataan Cross Axis khusus satu item saja:", "align-self");',
        },
        {
          id: 'f04-m2-ex3',
          title: 'Arti Nilai flex: 0 0 240px',
          instruction:
            'Ganti tanda ??? dengan tidak atau ya untuk perilaku ukuran item yang memakai flex: 0 0 240px;.',
          difficulty: 2,
          starterCode:
            '// Item memiliki flex: 0 0 240px;\nconsole.log("Apakah item membesar mengambil ruang sisa?", "???");\nconsole.log("Apakah item menyusut saat ruang sempit?", "???");\n',
          expectedOutput: [
            'Apakah item membesar mengambil ruang sisa? tidak',
            'Apakah item menyusut saat ruang sempit? tidak',
          ],
          hints: [
            'flex-grow: 0 berarti item tidak boleh membesar.',
            'flex-shrink: 0 berarti item tidak boleh menyusut dari ukuran basis 240px.',
          ],
          solution:
            'console.log("Apakah item membesar mengambil ruang sisa?", "tidak");\nconsole.log("Apakah item menyusut saat ruang sempit?", "tidak");',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menambahkan flex-wrap: wrap pada navbar berisi banyak tautan',
          mistake:
            'Membiarkan navbar default nowrap sehingga ketika layar diperkecil, tautan menu keluar dari tepi kanan dan memunculkan scrollbar mendatar.',
          industryFix:
            'Biasakan menambahkan flex-wrap: wrap; dan gap: 0.75rem 1rem; pada wadah navbar dan baris label tombol filter (chip).',
        },
        {
          title: 'Menulis margin-right di semua item alih-alih memakai gap',
          mistake:
            'Memberi margin-right: 16px pada setiap kartu sehingga item paling kanan menyisakan ruang kosong aneh dan baris baru tidak sejajar rapi.',
          industryFix:
            'Pindahkan pengaturan jarak antar-item ke container memakai properti gap.',
        },
      ],
    },
    {
      id: 'f04-m3',
      code: '04.3',
      title: 'CSS Grid I: Kolom, Baris, fr, repeat, gap & minmax',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan peran 1D Flexbox vs 2D CSS Grid, membuat kisi kolom/baris memakai fr, repeat(), gap, dan minmax(), serta mencegah bug kolom meluber dengan minmax(0, 1fr).',
      estimatedMinutes: 140,
      paragraphs: [
        'Flexbox sangat hebat untuk menata satu sumbu (satu baris atau satu kolom). Namun ketika kita ingin mengatur baris DAN kolom secara bersamaan—seperti kisi katalog produk Toko Karsa atau tata letak halaman utama—CSS Grid (2 dimensi) adalah alat yang tepat. Aktifkan dengan display: grid; pada elemen induk, lalu definisikan jumlah serta lebar kolom memakai grid-template-columns dan tinggi baris memakai grid-template-rows.',
        'CSS Grid memperkenalkan unit fr (fraction / pecahan ruang sisa). Contohnya, grid-template-columns: 1fr 2fr; membagi ruang yang tersisa menjadi 3 bagian: kolom kiri mendapat 1 bagian dan kolom kanan mendapat 2 bagian. Bila ada beberapa kolom berukuran sama, gunakan fungsi ringkas repeat(3, 1fr) alih-alih menulis 1fr 1fr 1fr. Atur jarak antarbaris dan antarkolom sekaligus dengan properti gap (misalnya gap: 1.25rem;).',
        'Untuk memberi batas bawah dan atas ukuran jalur (track) kolom, gunakan fungsi minmax(minimum, maksimum), contohnya minmax(220px, 1fr). Ada satu jebakan produksi paling penting di CSS Grid: menulis 1fr saja sebenarnya berarti minmax(auto, 1fr). Artinya, jika di dalam kolom tersebut ada tabel lebar atau teks panjang tanpa spasi, kolom akan menolak menyusut di bawah ukuran kontennya dan mendorong kolom di sebelahnya keluar layar! Solusi standarnya adalah menulis minmax(0, 1fr) agar kolom diizinkan menyusut hingga 0 dan konten lebar tetap tertahan rapi.',
        'Coba sendiri: buat sebuah div pembungkus 3 kartu dengan display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem;. Lalu buka DevTools tab Elements dan klik lencana "grid" di sebelah elemen tersebut untuk melihat garis kisi berwarna tampil langsung di layar.',
      ],
      analogy:
        'Jika Flexbox seperti satu rak panjang tempat gelas berjajar, CSS Grid adalah lemari laci kotak-kotak di kasir Toko Karsa yang punya jalur vertikal (kolom) dan horizontal (baris) sekaligus. Setiap kotak otomatis lurus ke samping maupun ke bawah mengikuti ukuran petak yang kamu tentukan.',
      bullets: [
        'Flexbox = 1 dimensi (baris ATAU kolom); CSS Grid = 2 dimensi (baris DAN kolom sekaligus).',
        'grid-template-columns mengatur ukuran jalur kolom; grid-template-rows mengatur jalur baris.',
        'Unit fr membagi sisa ruang kosong setelah ukuran tetap (px/rem) dan gap dikurangi.',
        'Fungsi repeat(jumlah, ukuran) menyingkat penulisan kolom yang berulang.',
        'Pakai minmax(0, 1fr) alih-alih 1fr biasa agar tabel atau teks panjang tidak merusak lebar halaman.',
      ],
      table: {
        caption: 'Tabel 4.3 — Properti & Fungsi Dasar CSS Grid I',
        headers: ['Fitur CSS Grid', 'Contoh Penulisan', 'Kegunaan'],
        rows: [
          ['display: grid', 'display: grid;', 'Mengaktifkan mode tata letak 2 dimensi'],
          ['grid-template-columns', 'grid-template-columns: 240px 1fr;', 'Menentukan lebar tiap kolom dari kiri ke kanan'],
          ['grid-template-rows', 'grid-template-rows: auto 1fr auto;', 'Menentukan tinggi tiap baris dari atas ke bawah'],
          ['Unit fr', '1fr 2fr', 'Membagi ruang sisa secara proporsional (1/3 vs 2/3)'],
          ['repeat()', 'repeat(3, minmax(0, 1fr))', 'Membuat 3 kolom identik yang aman dari overflow'],
          ['minmax()', 'minmax(200px, 1fr)', 'Menetapkan batas minimal dan maksimal jalur'],
          ['gap', 'gap: 1rem 1.25rem;', 'Jarak antarbaris (row-gap) dan antarkolom (column-gap)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kisi Produk & Panel Kasir Aman Overflow',
        language: 'css',
        caption:
          'Cara memadukan fr, repeat(), gap, dan minmax(0, 1fr) pada layout CSS Grid pertama.',
        lines: [
          {
            code: '.kisi-tiga { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }',
            syntaxFocus: 'repeat() + minmax(0, 1fr) + gap',
            explanation:
              'Membagi wadah menjadi tepat 3 kolom sama lebar dengan jarak 1.25rem, sambil mengizinkan tiap kolom menyusut bila isinya terlalu lebar.',
            whyUsed:
              'Lebih ringkas dari menulis tiga kali dan aman dari horizontal scrollbar tak terduga.',
          },
          {
            code: '.kisi-proporsi { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 1rem; }',
            syntaxFocus: 'Proporsi unit fr (2fr vs 1fr)',
            explanation:
              'Kolom pertama mengambil dua pertiga sisa ruang dan kolom kedua mengambil sepertiga sisa ruang.',
            whyUsed:
              'Cocok untuk membedakan porsi konten utama yang lebih luas dan ringkasan di sebelahnya.',
          },
          {
            code: '.kisi-tetap { display: grid; grid-template-columns: minmax(0, 1fr) 320px; grid-template-rows: auto 1fr; min-height: 100dvh; }',
            syntaxFocus: 'Kolom campuran fleksibel + tetap & baris',
            explanation:
              'Kolom kanan dikunci tepat 320px, kolom kiri mengisi sisa ruang dengan batas bawah 0; dengan min-height: 100dvh, baris pertama mengikuti isi (auto) dan baris kedua benar-benar punya sisa tinggi untuk diisi.',
            whyUsed:
              'Pondasi klasik panel utama berdampingan dengan panel samping berukuran stabil.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m3-ex1',
          title: 'Bedakan Peran 1D Flexbox vs 2D CSS Grid',
          instruction:
            'Ganti tanda ??? dengan Flexbox atau CSS Grid.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Flexbox atau CSS Grid\nconsole.log("Tata letak 1 dimensi (baris ATAU kolom):", "???");\nconsole.log("Tata letak 2 dimensi (baris DAN kolom sekaligus):", "???");\n',
          expectedOutput: [
            'Tata letak 1 dimensi (baris ATAU kolom): Flexbox',
            'Tata letak 2 dimensi (baris DAN kolom sekaligus): CSS Grid',
          ],
          hints: [
            'Barisan satu arah dikerjakan Flexbox; kisi baris dan kolom sekaligus dikerjakan CSS Grid.',
          ],
          solution:
            'console.log("Tata letak 1 dimensi (baris ATAU kolom):", "Flexbox");\nconsole.log("Tata letak 2 dimensi (baris DAN kolom sekaligus):", "CSS Grid");',
        },
        {
          id: 'f04-m3-ex2',
          title: 'Ringkas Kolom Sama Lebar dengan repeat()',
          instruction:
            'Ganti tanda ??? dengan sintaks repeat(...) yang ringkas serta arti pembagian 1fr 2fr.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan jawaban singkat yang tepat\nconsole.log("Bentuk ringkas dari 1fr 1fr 1fr:", "???");\nconsole.log("Pada 1fr 2fr, total pecahan fr adalah:", "???");\n',
          expectedOutput: [
            'Bentuk ringkas dari 1fr 1fr 1fr: repeat(3, 1fr)',
            'Pada 1fr 2fr, total pecahan fr adalah: 3fr',
          ],
          hints: [
            'repeat(jumlah, ukuran) untuk 3 kolom 1fr ditulis repeat(3, 1fr).',
            'Jumlahkan 1fr + 2fr untuk mengetahui total pembagian ruang sisa.',
          ],
          solution:
            'console.log("Bentuk ringkas dari 1fr 1fr 1fr:", "repeat(3, 1fr)");\nconsole.log("Pada 1fr 2fr, total pecahan fr adalah:", "3fr");',
        },
        {
          id: 'f04-m3-ex3',
          title: 'Pahami Keamanan minmax(0, 1fr)',
          instruction:
            'Ganti tanda ??? dengan auto atau minmax(0, 1fr).',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai sifat default track 1fr di CSS Grid\nconsole.log("Secara bawaan, 1fr setara minmax(___, 1fr):", "???");\nconsole.log("Penulisan aman anti-overflow kolom lebar:", "???");\n',
          expectedOutput: [
            'Secara bawaan, 1fr setara minmax(___, 1fr): auto',
            'Penulisan aman anti-overflow kolom lebar: minmax(0, 1fr)',
          ],
          hints: [
            'Tanpa batas bawah 0, Grid memakai ukuran alami isi konten (auto) sebagai batas minimum.',
            'Ganti auto dengan 0 agar tabel lebar bisa digeser di dalam kolomnya sendiri.',
          ],
          solution:
            'console.log("Secara bawaan, 1fr setara minmax(___, 1fr):", "auto");\nconsole.log("Penulisan aman anti-overflow kolom lebar:", "minmax(0, 1fr)");',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis 1fr tanpa minmax(0, 1fr) saat isi kolom berisi tabel lebar',
          mistake:
            'Menulis grid-template-columns: 1fr 320px; sehingga ketika tabel katalog memiliki teks lebar, kolom kiri membesar mendorong panel kanan keluar layar.',
          industryFix:
            'Gunakan minmax(0, 1fr) pada jalur fleksibel agar kolom tetap menghormati lebar layar.',
        },
        {
          title: 'Menganggap fr selalu sama dengan persen (%)',
          mistake:
            'Menulis grid-template-columns: 240px 100%; sambil berharap kolom kedua mengisi sisa layar, padahal 100% mengambil seluruh lebar induk lalu meluber 240px ke kanan.',
          industryFix:
            'Gunakan 1fr (atau minmax(0, 1fr)) untuk meminta CSS Grid menghitung sisa ruang secara otomatis.',
        },
      ],
    },
    {
      id: 'f04-m4',
      code: '04.4',
      title: 'CSS Grid II: grid-template-areas, auto-fit vs auto-fill & Layout Halaman Utuh',
      summary:
        'Setelah sub-modul ini kamu bisa menggambar peta tata letak halaman secara visual lewat grid-template-areas, membentangkan elemen dengan grid-column, serta membuat grid kartu adaptif dengan auto-fit dan auto-fill.',
      estimatedMinutes: 140,
      paragraphs: [
        'Salah satu fitur CSS Grid yang paling ramah dibaca manusia adalah grid-template-areas. Alih-alih menghitung nomor garis kolom dan baris di kepala, kamu bisa "menggambar" peta tata letak halaman langsung menggunakan nama area di dalam tanda kutip. Setiap anak halaman cukup diberi label grid-area: header;, grid-area: sidebar;, grid-area: konten;, atau grid-area: footer; agar langsung duduk di kotak peta yang sesuai.',
        'Jika suatu elemen hanya perlu melebar melintasi beberapa kolom tanpa membuat peta penuh, gunakan grid-column. Misalnya grid-column: span 2; membuat kartu promo memakan dua kolom sekaligus, sedangkan grid-column: 1 / -1; membentangkan sebuah elemen dari garis kolom paling awal (1) sampai garis paling akhir (-1) berapa pun jumlah kolomnya.',
        'Untuk katalog produk yang jumlah kartunya bisa bertambah atau berkurang, padukan repeat() dengan auto-fit atau auto-fill dan minmax(220px, 1fr). Keduanya otomatis menghitung berapa banyak kolom selebar minimal 220px yang muat dalam wadah saat ini. Perbedaan keduanya baru terlihat ketika jumlah kartu LEBIH SEDIKIT daripada kapasitas satu baris: auto-fit melipat kolom kosong menjadi nol sehingga kartu yang ada ikut melar memenuhi sisa lebar wadah; sebaliknya, auto-fill tetap mempertahankan kolom kosong tak terlihat sehingga kartu bertahan dekat ukuran minimalnya (220px).',
        'Coba sendiri: buat 2 kartu produk saja di dalam wadah lebar 960px. Bandingkan grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); dengan repeat(auto-fill, minmax(220px, 1fr));. Amati di DevTools garis kisi mana yang melipat dan mana yang dibiarkan kosong.',
      ],
      analogy:
        'Peta grid-template-areas itu seperti denah ruang Toko Karsa di papan tulis: baris atas tertulis "header header", baris tengah "sidebar konten", dan baris bawah "footer footer". Sedangkan auto-fit vs auto-fill seperti aturan menaruh 2 meja kopi di aula lebar: auto-fit memperlebar kedua meja hingga memenuhi aula, sedangkan auto-fill tetap menyisakan kavling kosong seukuran meja tambahan di sebelahnya.',
      bullets: [
        'grid-template-areas menggambarkan peta tata letak secara visual; hubungkan anak lewat grid-area.',
        'Setiap baris tanda kutip pada grid-template-areas wajib punya jumlah nama kolom yang sama.',
        'grid-column: 1 / -1 membentangkan elemen penuh dari ujung kiri ke ujung kanan grid.',
        'repeat(auto-fit, minmax(220px, 1fr)) melar mengisi ruang saat kartu lebih sedikit dari kolom tersedia.',
        'repeat(auto-fill, minmax(220px, 1fr)) menjaga jalur kolom kosong agar ukuran kartu tetap seragam.',
      ],
      table: {
        caption: 'Tabel 4.4 — Fitur Penataan Area & Kolom Adaptif CSS Grid II',
        headers: ['Fitur CSS', 'Contoh', 'Perilaku Utama'],
        rows: [
          ['grid-template-areas', '"header header" "sidebar konten"', 'Menyusun peta visual halaman memakai nama area'],
          ['grid-area', 'grid-area: sidebar;', 'Menempatkan elemen ke nama area yang sudah digambar'],
          ['grid-column: span 2', 'grid-column: span 2;', 'Membuat item melintasi 2 jalur kolom sekaligus'],
          ['grid-column: 1 / -1', 'grid-column: 1 / -1;', 'Membentangkan item penuh di seluruh kolom grid'],
          ['auto-fit', 'repeat(auto-fit, minmax(220px, 1fr))', 'Melipat kolom kosong; item yang ada melar memenuhi baris'],
          ['auto-fill', 'repeat(auto-fill, minmax(220px, 1fr))', 'Mempertahankan kolom kosong; item tetap dekat ukuran minimum'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Peta Halaman Utuh & Grid Kartu Adaptif',
        language: 'css',
        caption:
          'Contoh lengkap grid-template-areas, grid-column, dan auto-fit pada halaman Toko Karsa.',
        lines: [
          {
            code: '.halaman-toko { display: grid; grid-template-columns: 220px minmax(0, 1fr); grid-template-areas: "header header" "sidebar konten" "footer footer"; gap: 1.25rem; }',
            syntaxFocus: 'Peta grid-template-areas 2 kolom 3 baris',
            explanation:
              'Header dan footer membentang di dua kolom penuh, sedangkan baris tengah dibagi menjadi sidebar 220px dan area konten yang fleksibel.',
            whyUsed:
              'Struktur halaman sangat mudah dibaca langsung dari CSS tanpa menghitung angka garis.',
          },
          {
            code: '.area-header { grid-area: header; } .area-sidebar { grid-area: sidebar; }',
            syntaxFocus: 'Menempelkan elemen lewat grid-area',
            explanation:
              'Setiap bagian halaman mendaftarkan dirinya ke nama area yang sesuai di dalam peta induk.',
            whyUsed:
              'Memudahkan penataan ulang urutan visual halaman di tahap selanjutnya.',
          },
          {
            code: '.grid-produk { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }',
            syntaxFocus: 'Grid kartu adaptif auto-fit',
            explanation:
              'Jumlah kolom otomatis menyesuaikan ruang wadah: semakin lebar semakin banyak kolom kartu selebar minimal 220px.',
            whyUsed:
              'Mengurangi jumlah aturan manual karena grid sudah menyesuaikan dirinya secara alami.',
          },
          {
            code: '.spanduk-penuh { grid-column: 1 / -1; }',
            syntaxFocus: 'Rentang garis 1 / -1',
            explanation:
              'Membentangkan spanduk promo atau judul bagian dari garis kolom pertama sampai garis kolom terakhir.',
            whyUsed:
              'Tetap penuh di seluruh baris meski jumlah kolom berubah otomatis oleh auto-fit.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m4-ex2',
          title: 'Gunakan Nama Area dan Bentang Penuh Grid',
          instruction:
            'Ganti tanda ??? dengan grid-template-areas, grid-area, atau 1 / -1.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan properti atau nilai CSS Grid yang tepat\nconsole.log("Menggambar peta tata letak di container:", "???");\nconsole.log("Mendaftarkan elemen anak ke nama area peta:", "???");\nconsole.log("Nilai grid-column untuk membentang dari awal ke akhir:", "???");\n',
          expectedOutput: [
            'Menggambar peta tata letak di container: grid-template-areas',
            'Mendaftarkan elemen anak ke nama area peta: grid-area',
            'Nilai grid-column untuk membentang dari awal ke akhir: 1 / -1',
          ],
          hints: [
            'Induk memakai grid-template-areas; anak memakai grid-area tanpa tanda kutip.',
            'Angka -1 pada Grid selalu menunjuk garis terakhir.',
          ],
          solution:
            'console.log("Menggambar peta tata letak di container:", "grid-template-areas");\nconsole.log("Mendaftarkan elemen anak ke nama area peta:", "grid-area");\nconsole.log("Nilai grid-column untuk membentang dari awal ke akhir:", "1 / -1");',
        },
        {
          id: 'f04-m4-ex1',
          title: 'Bedakan auto-fit vs auto-fill Saat Kartu Sedikit',
          instruction:
            'Ganti tanda ??? dengan auto-fit atau auto-fill.',
          difficulty: 2,
          starterCode:
            '// Hanya ada 2 kartu di dalam wadah lebar 1000px dengan minmax(220px, 1fr)\nconsole.log("Melipat kolom kosong agar 2 kartu melar memenuhi baris:", "???");\nconsole.log("Mempertahankan kavling kolom kosong tak terlihat:", "???");\n',
          expectedOutput: [
            'Melipat kolom kosong agar 2 kartu melar memenuhi baris: auto-fit',
            'Mempertahankan kavling kolom kosong tak terlihat: auto-fill',
          ],
          hints: [
            'Ingat kata fit = menyesuaikan penuh; fill = mengisi kavling tetap meski kosong.',
          ],
          solution:
            'console.log("Melipat kolom kosong agar 2 kartu melar memenuhi baris:", "auto-fit");\nconsole.log("Mempertahankan kavling kolom kosong tak terlihat:", "auto-fill");',
        },
        {
          id: 'f04-m4-ex3',
          title: 'Cek Validitas Baris grid-template-areas',
          instruction:
            'Pada grid 2 kolom, tulis ya atau tidak apakah definisi baris area tersebut valid (setiap nama area berbentuk persegi panjang utuh dengan jumlah kolom sama).',
          difficulty: 2,
          starterCode:
            '// Grid 2 kolom\nconsole.log("Baris \\"header header\\" dan \\"sidebar konten\\" valid?", "???");\nconsole.log("Baris \\"header header\\" dan \\"konten\\" (1 kolom saja) valid?", "???");\n',
          expectedOutput: [
            'Baris "header header" dan "sidebar konten" valid? ya',
            'Baris "header header" dan "konten" (1 kolom saja) valid? tidak',
          ],
          hints: [
            'Setiap baris tanda kutip wajib berisi jumlah nama kolom yang persis sama.',
          ],
          solution:
            'console.log("Baris \\"header header\\" dan \\"sidebar konten\\" valid?", "ya");\nconsole.log("Baris \\"header header\\" dan \\"konten\\" (1 kolom saja) valid?", "tidak");',
        },
      ],
      pitfalls: [
        {
          title: 'Jumlah nama area tidak sama antarbaris atau membentuk huruf L',
          mistake:
            'Menulis grid-template-areas dengan 2 kolom di baris pertama tetapi hanya 1 nama di baris kedua sehingga browser mengabaikan seluruh peta.',
          industryFix:
            'Pastikan setiap baris tanda kutip memiliki jumlah sel identik, dan setiap nama area membentuk kotak persegi panjang (gunakan tanda titik . untuk sel kosong).',
        },
        {
          title: 'Lupa memberi tanda kutip pada nama area di grid-template-areas (atau malah memberi kutip di grid-area)',
          mistake:
            'Menulis grid-area: "header"; dengan tanda kutip sehingga elemen tidak mau masuk ke area header.',
          industryFix:
            'Gunakan tanda kutip hanya di grid-template-areas, dan tulis nama polos tanpa kutip pada grid-area: header;.',
        },
      ],
    },
    {
      id: 'f04-m5',
      code: '04.5',
      title: 'Responsive Design: Mobile-First, Media Query, Breakpoint & Gambar Responsif',
      summary:
        'Setelah sub-modul ini kamu bisa menerapkan pendekatan Mobile-First memakai @media (min-width: ...), memilih breakpoint standar, memahami peran meta viewport, serta menyajikan gambar responsif yang tajam dan bebas gepeng.',
      estimatedMinutes: 140,
      paragraphs: [
        'Pengunjung Toko Karsa bisa membuka website dari layar ponsel 390px, tablet 768px, maupun laptop 1280px. Responsive Design memastikan satu kode HTML dan CSS yang sama beradaptasi nyaman di semua ukuran layar tersebut. Syarat wajib pertamanya sudah kamu pasang di Fase 02: tag <meta name="viewport" content="width=device-width, initial-scale=1.0" /> di dalam <head>. Tanpa baris itu, browser ponsel berpura-pura memiliki layar selebar 980px dan mengecilkan tulisan hingga sulit dibaca.',
        'Pendekatan standar industri hari ini adalah Mobile-First. Tulis dulu gaya dasar untuk layar kecil (biasanya 1 kolom bertumpuk rapi) di luar media query. Setelah itu, tambahkan perubahan secara bertahap hanya ketika layar makin lebar memakai @media (min-width: ...). Contoh breakpoint yang mudah diingat: ponsel/layar kecil di bawah 768px (gaya dasar), tablet mulai 768px (@media (min-width: 768px)), dan laptop/desktop mulai 1024px (@media (min-width: 1024px)). Mengapa min-width lebih disukai dibanding max-width? Karena kode dasar ponsel tetap ramping dan aturan layar besar cukup menambahkan perubahan seperlunya.',
        'Selain tata letak kolom, gambar juga harus responsif agar tidak memotong layar atau tampak gepeng. Aturan wajib dasar adalah img { max-width: 100%; height: auto; display: block; }. Untuk foto kartu produk yang harus seragam ukurannya tanpa terdistorsi, kombinasikan aspect-ratio: 4 / 3; dengan object-fit: cover; sehingga gambar dipotong rapi proporsional mengisi bingkai. Untuk performa nyata di perangkat berbeda, HTML modern juga menyediakan atribut srcset dan sizes pada <img> — contohnya: <img src="./gambar/kopi-400.jpg" srcset="./gambar/kopi-400.jpg 400w, ./gambar/kopi-800.jpg 800w" sizes="(min-width: 768px) 50vw, 100vw" alt="Kopi Arabika" /> — agar ponsel mengunduh foto berukuran kecil sementara layar besar mengunduh foto resolusi tinggi. Jika ingin mengganti file gambar yang berbeda potongan antara ponsel dan desktop, gunakan elemen <picture> berisi <source media="(min-width: 768px)" srcset="..." /> dan <img> cadangan di dalamnya.',
        'Coba sendiri: buka DevTools di browser dan klik ikon ponsel/tablet di pojok kiri atas (Device Toolbar, pintasan Ctrl + Shift + M). Geser lebar layar dari 390px perlahan menuju 1280px untuk melihat kapan aturan @media (min-width: 768px) dan @media (min-width: 1024px) mulai aktif.',
      ],
      analogy:
        'Mobile-First itu seperti menata stan Toko Karsa mulai dari gerobak kecil dulu: semua barang disusun vertikal satu jalur agar mudah dijangkau. Saat pindah ke kios sedang (768px), barulah kita melebar menjadi 2 kolom; dan saat menyewa ruko besar (1024px), kita tambah menjadi 3 kolom atau panel kasir lengkap. Lebih mudah menambah ruang saat tempat membesar daripada memotong perabot besar agar muat di gerobak kecil.',
      bullets: [
        'Pastikan <meta name="viewport" content="width=device-width, initial-scale=1.0" /> ada di setiap HTML.',
        'Mobile-First: tulis gaya 1 kolom di luar @media, lalu lebarkan lewat @media (min-width: ...).',
        'Breakpoint praktis: dasar ponsel & layar kecil (< 768px), tablet (>= 768px), laptop/desktop (>= 1024px).',
        'Gambar anti-gepeng di kartu: width: 100%; aspect-ratio: 4 / 3; object-fit: cover;.',
        'srcset/sizes dan <picture> memungkinkan browser memilih file gambar sesuai ukuran layar.',
      ],
      table: {
        caption: 'Tabel 4.5 — Breakpoint Mobile-First & Teknik Gambar Responsif',
        headers: ['Aturan / Teknik', 'Rentang / Nilai', 'Peran di Halaman Toko Karsa'],
        rows: [
          ['Gaya dasar (tanpa @media)', 'Layar ponsel & kecil (< 768px)', 'Susunan 1 kolom bersih dan mudah digulir ibu jari'],
          ['@media (min-width: 768px)', 'Tablet ke atas', 'Mulai melebar ke 2 kolom atau sidebar tipis'],
          ['@media (min-width: 1024px)', 'Laptop / desktop ke atas', 'Layout penuh 2–3 kolom atau layar kasir 2 kolom'],
          ['max-width: 100%; height: auto;', 'Semua <img>', 'Mencegah gambar lebih lebar dari wadahnya'],
          ['aspect-ratio + object-fit: cover', 'Foto kartu produk', 'Bingkai foto seragam tanpa gambar gepeng/tertarik'],
          ['srcset / sizes & <picture>', 'Optimasi file gambar', 'Menyajikan ukuran atau potongan gambar sesuai perangkat'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Media Query Mobile-First & Gambar Responsif',
        language: 'css',
        caption:
          'Pola bertahap dari layar ponsel ke tablet hingga desktop beserta bingkai foto seragam.',
        lines: [
          {
            code: '.foto-produk { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }',
            syntaxFocus: 'aspect-ratio + object-fit: cover',
            explanation:
              'Mengunci perbandingan bingkai foto selalu 4:3 dan memotong kelebihan sisi secara halus agar foto tidak tertarik atau gepeng.',
            whyUsed:
              'Semua kartu produk terlihat seragam meski ukuran asli foto berbeda-beda.',
          },
          {
            code: '.tata-kolom { display: grid; grid-template-columns: 1fr; gap: 1rem; }',
            syntaxFocus: 'Gaya dasar Mobile-First (1 kolom)',
            explanation:
              'Di luar media query, seluruh bagian otomatis bertumpuk rapi dalam satu kolom untuk layar ponsel.',
            whyUsed:
              'Menjamin layar sempit tetap nyaman dibaca tanpa media query tambahan.',
          },
          {
            code: '@media (min-width: 768px) { .tata-kolom { grid-template-columns: repeat(2, minmax(0, 1fr)); } }',
            syntaxFocus: 'Breakpoint tablet (@media min-width: 768px)',
            explanation:
              'Aturan di dalam blok ini baru aktif saat lebar layar minimal 768px, mengubah kisi menjadi 2 kolom seimbang.',
            whyUsed:
              'Memanfaatkan ruang ekstra pada layar tablet secara alami.',
          },
          {
            code: '@media (min-width: 1024px) { .tata-kolom { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; } }',
            syntaxFocus: 'Breakpoint desktop (@media min-width: 1024px)',
            explanation:
              'Saat layar mencapai 1024px atau lebih, kisi berkembang menjadi 3 kolom dengan jarak lega 1.5rem.',
            whyUsed:
              'Satu CSS melayani ponsel, tablet, dan laptop secara berjenjang dan mudah dipelihara.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m5-ex1',
          title: 'Pilih Media Query Mobile-First yang Benar',
          instruction:
            'Ganti tanda ??? dengan min-width atau max-width.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan min-width atau max-width\nconsole.log("Pendekatan Mobile-First menulis gaya ponsel dulu lalu menambah:", "???");\nconsole.log("Contoh breakpoint tablet ke atas adalah @media (___: 768px):", "???");\nconsole.log("Pendekatan Desktop-First (dari layar lebar mengecil) memakai:", "???");\n',
          expectedOutput: [
            'Pendekatan Mobile-First menulis gaya ponsel dulu lalu menambah: min-width',
            'Contoh breakpoint tablet ke atas adalah @media (___: 768px): min-width',
            'Pendekatan Desktop-First (dari layar lebar mengecil) memakai: max-width',
          ],
          hints: [
            'min-width berarti "aktif mulai lebar minimal X piksel ke atas" (Mobile-First).',
            'max-width berarti "aktif sampai lebar maksimal X piksel" (Desktop-First).',
          ],
          solution:
            'console.log("Pendekatan Mobile-First menulis gaya ponsel dulu lalu menambah:", "min-width");\nconsole.log("Contoh breakpoint tablet ke atas adalah @media (___: 768px):", "min-width");\nconsole.log("Pendekatan Desktop-First (dari layar lebar mengecil) memakai:", "max-width");',
        },
        {
          id: 'f04-m5-ex2',
          title: 'Jaga Proporsi Gambar Kartu Produk',
          instruction:
            'Ganti tanda ??? dengan aspect-ratio, object-fit: cover, atau srcset.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan fitur gambar responsif yang tepat\nconsole.log("Mengunci perbandingan lebar dan tinggi bingkai:", "???");\nconsole.log("Mengisi bingkai penuh tanpa membuat foto gepeng:", "???");\nconsole.log("Memberi beberapa ukuran file gambar sesuai layar:", "???");\n',
          expectedOutput: [
            'Mengunci perbandingan lebar dan tinggi bingkai: aspect-ratio',
            'Mengisi bingkai penuh tanpa membuat foto gepeng: object-fit: cover',
            'Memberi beberapa ukuran file gambar sesuai layar: srcset',
          ],
          hints: [
            'Pasangan klasik foto kartu adalah aspect-ratio bersama object-fit: cover.',
            'Atribut HTML pada <img> untuk memilih resolusi file gambar adalah srcset.',
          ],
          solution:
            'console.log("Mengunci perbandingan lebar dan tinggi bingkai:", "aspect-ratio");\nconsole.log("Mengisi bingkai penuh tanpa membuat foto gepeng:", "object-fit: cover");\nconsole.log("Memberi beberapa ukuran file gambar sesuai layar:", "srcset");',
        },
        {
          id: 'f04-m5-ex3',
          title: 'Tentukan Jumlah Kolom Berdasarkan Lebar Layar',
          instruction:
            'Dengan gaya dasar 1 kolom, 768px -> 2 kolom, dan 1024px -> 3 kolom, ganti tanda ??? dengan angka kolom yang aktif.',
          difficulty: 2,
          starterCode:
            '// Breakpoint: dasar 1 kolom | min-width 768px: 2 | min-width 1024px: 3\nconsole.log("Jumlah kolom di ponsel 390px:", "???");\nconsole.log("Jumlah kolom di tablet 800px:", "???");\nconsole.log("Jumlah kolom di laptop 1280px:", "???");\n',
          expectedOutput: [
            'Jumlah kolom di ponsel 390px: 1',
            'Jumlah kolom di tablet 800px: 2',
            'Jumlah kolom di laptop 1280px: 3',
          ],
          hints: [
            '390px belum mencapai 768px; 800px lolos 768px tapi belum 1024px; 1280px lolos keduanya sehingga aturan paling bawah menang.',
          ],
          solution:
            'console.log("Jumlah kolom di ponsel 390px:", "1");\nconsole.log("Jumlah kolom di tablet 800px:", "2");\nconsole.log("Jumlah kolom di laptop 1280px:", "3");',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memasang <meta name="viewport"> di file HTML',
          mistake:
            'Sudah menulis @media (min-width: 768px) dengan benar, tetapi saat dibuka di ponsel seluruh halaman tetap mengecil seperti versi desktop.',
          industryFix:
            'Selalu pastikan <meta name="viewport" content="width=device-width, initial-scale=1.0" /> ada di dalam <head>.',
        },
        {
          title: 'Membalik urutan @media (min-width) sehingga aturan tablet menimpa desktop',
          mistake:
            'Menaruh @media (min-width: 1024px) di atas @media (min-width: 768px). Pada layar 1280px kedua aturan aktif, dan karena kalah urutan Cascade, layar laptop malah memakai 2 kolom milik tablet.',
          industryFix:
            'Urutkan breakpoint Mobile-First selalu naik dari kecil ke besar: dasar ponsel -> 768px -> 1024px.',
        },
      ],
    },
    {
      id: 'f04-m6',
      code: '04.6',
      title: 'Pola Layout Umum: Header–Sidebar–Konten, Grid Kartu & Layar Kasir 2 Kolom',
      summary:
        'Setelah sub-modul ini kamu bisa menggabungkan Flexbox, CSS Grid, dan Mobile-First untuk membangun 3 pola nyata Toko Karsa: header–sidebar–konten, grid kartu produk sejajar tinggi, dan layar kasir 2 kolom responsif.',
      estimatedMinutes: 140,
      paragraphs: [
        'Pada praktik web sehari-hari, kita hampir tidak pernah memilih "Flexbox saja" atau "CSS Grid saja"—keduanya selalu bekerja sama. Gunakan CSS Grid untuk kerangka besar 2 dimensi halaman, lalu gunakan Flexbox di dalam setiap bagian untuk menata baris menu, isi kartu, atau baris nama barang dan harga pada struk belanja.',
        'Pola pertama adalah Header–Sidebar–Konten untuk halaman profil atau informasi toko. Di layar ponsel, seluruh area ditumpuk satu kolom lewat grid-template-areas: "header" "sidebar" "konten" "footer";. Saat lebar mencapai 768px, peta area berubah menjadi 2 kolom sehingga sidebar 220px berada rapi di sisi kiri dan konten memenuhi sisa ruang minmax(0, 1fr).',
        'Pola kedua adalah Grid Kartu Produk sejajar tinggi. Meski judul satu produk terdiri dari satu baris dan produk lain dua baris, kita ingin seluruh tombol di bagian bawah kartu tetap berada di garis horizontal yang sama. Trik standarnya sangat rapi: jadikan .kartu-produk sebagai flex-direction: column; (tinggi otomatis seragam di dalam baris CSS Grid), lalu pasang margin-top: auto; pada tombol atau baris harga paling bawah sehingga otomatis terdorong rapat ke dasar kartu. Pola ketiga adalah Layar Kasir 2 Kolom Toko Karsa: satu kolom di ponsel, lalu di @media (min-width: 1024px) menjadi minmax(0, 1fr) 360px dengan panel struk position: sticky; top: 1rem; dan setiap baris item struk ditata memakai Flexbox space-between.',
        'Coba sendiri: gulir ke bawah ke Studio Tata Letak Responsif di halaman ini. Ganti ukuran layar dari Desktop ke Tablet lalu Mobile, dan centang/hapus centang box-sizing: border-box untuk melihat sendiri dampak overflow padding pada panel struk.',
      ],
      analogy:
        'Anggap CSS Grid sebagai denah lantai ruko Toko Karsa yang memisahkan ruang katalog dan meja kasir. Setelah ruangan terbentuk, Flexbox bekerja seperti penata etalase yang merapikan posisi judul di atas, teks di tengah, dan tombol selalu rata di rak paling bawah setiap kartu produk.',
      bullets: [
        'Gabungkan Grid (kerangka besar 2D) dengan Flexbox (komponen kecil 1D di dalamnya).',
        'Trik kartu sejajar tinggi: .kartu-produk { display: flex; flex-direction: column; } + margin-top: auto pada bagian bawah.',
        'Layar kasir 2 kolom: 1fr di ponsel, berubah menjadi minmax(0, 1fr) 360px di @media (min-width: 1024px).',
        'Padukan position: sticky; top: 1rem; dengan align-self: start; pada panel struk agar tidak meregang penuh (di CSS Grid cukup tulis start/end, berbeda dari Flexbox yang memakai flex-start/flex-end).',
        'Saat menaruh tabel lebar di dalam kolom Grid, gabungkan minmax(0, 1fr) dan min-width: 0 pada kolom konten plus pembungkus overflow-x: auto agar tabel bisa digulir mendatar sendiri.',
        'Gunakan Studio Tata Letak di bawah untuk menguji viewport Desktop/Tablet/Mobile dan border-box.',
      ],
      table: {
        caption: 'Tabel 4.6 — Tiga Pola Layout Umum Toko Karsa & Kombinasi Alat CSS',
        headers: ['Pola Layout', 'Kerangka Utama (Grid)', 'Susunan Dalam (Flexbox)', 'Catatan Penting'],
        rows: [
          ['Header–Sidebar–Konten', 'grid-template-areas 1 kolom -> 220px minmax(0, 1fr)', 'Navbar header flex-wrap + gap', 'Ubah urutan area rapi per breakpoint'],
          ['Grid Kartu Produk', 'repeat(auto-fit, minmax(220px, 1fr))', 'Kartu flex-direction: column + margin-top: auto', 'Tombol bawah seluruh kartu rata sejajar'],
          ['Layar Kasir 2 Kolom', '1fr -> @media (min-width: 1024px) minmax(0, 1fr) 360px', 'Baris item struk justify-content: space-between', 'Panel struk sticky + align-self: start'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kartu Sejajar Tinggi & Layar Kasir 2 Kolom',
        language: 'css',
        caption:
          'Pola gabungan CSS Grid, Flexbox, sticky, dan Mobile-First untuk layar kasir Toko Karsa.',
        lines: [
          {
            code: '.layar-kasir { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }',
            syntaxFocus: 'Mobile-First layar kasir 1 kolom',
            explanation:
              'Pada layar ponsel, katalog produk tampil lebih dulu di atas dan panel struk menumpuk rapi di bawahnya.',
            whyUsed:
              'Kasir di tablet kecil atau ponsel tetap mudah membaca daftar tanpa menyempitkan kolom.',
          },
          {
            code: '@media (min-width: 1024px) { .layar-kasir { grid-template-columns: minmax(0, 1fr) 360px; } }',
            syntaxFocus: 'Breakpoint laptop 2 kolom anti-overflow',
            explanation:
              'Panel struk terkunci 360px di sisi kanan, sementara katalog mengambil sisa layar namun tetap aman menyusut hingga 0.',
            whyUsed:
              'Struk tidak pernah terdorong keluar layar oleh katalog yang lebar.',
          },
          {
            code: '.kartu-produk { display: flex; flex-direction: column; gap: 0.75rem; }',
            syntaxFocus: 'Flexbox vertikal di dalam item Grid',
            explanation:
              'Mengubah isi setiap kartu menjadi tumpukan vertikal (tinggi kartu di dalam CSS Grid sudah otomatis merentang seragam mengikuti baris).',
            whyUsed:
              'Menyiapkan ruang agar baris harga/tombol dapat didorong rata ke dasar kartu.',
          },
          {
            code: '.kartu-bawah { margin-top: auto; display: flex; justify-content: space-between; align-items: center; }',
            syntaxFocus: 'margin-top: auto + baris aksi Flexbox',
            explanation:
              'margin-top: auto menyerap seluruh sisa tinggi di atasnya sehingga harga dan tombol selalu duduk di dasar kartu secara sejajar.',
            whyUsed:
              'Seluruh kartu produk tampak rapi sebaris meski panjang deskripsinya berbeda-beda.',
          },
          {
            code: '.baris-struk { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; }',
            syntaxFocus: 'Baris struk Flexbox space-between',
            explanation:
              'Nama barang rapat di kiri, harga subtotal rapat di kanan, dan jarak aman 0.75rem mencegah teks bertabrakan.',
            whyUsed:
              'Pola paling bersih untuk menampilkan daftar nominal di panel struk.',
          },
        ],
      },
      exercises: [
        {
          id: 'f04-m6-ex1',
          title: 'Trik Membuat Tombol Kartu Selalu Rata Bawah',
          instruction:
            'Ganti tanda ??? dengan column atau margin-top: auto.',
          difficulty: 1,
          starterCode:
            '// Pola kartu produk di dalam CSS Grid\nconsole.log("Arah flex pada .kartu-produk:", "???");\nconsole.log("Properti untuk mendorong tombol ke dasar kartu:", "???");\n',
          expectedOutput: [
            'Arah flex pada .kartu-produk: column',
            'Properti untuk mendorong tombol ke dasar kartu: margin-top: auto',
          ],
          hints: [
            'Isi kartu ditumpuk ke bawah (column), lalu bagian bawahnya diberi margin atas otomatis.',
          ],
          solution:
            'console.log("Arah flex pada .kartu-produk:", "column");\nconsole.log("Properti untuk mendorong tombol ke dasar kartu:", "margin-top: auto");',
        },
        {
          id: 'f04-m6-ex2',
          title: 'Padukan Grid & Flexbox Sesuai Tugasnya',
          instruction:
            'Ganti tanda ??? dengan CSS Grid atau Flexbox.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan alat tata letak yang paling cocok\nconsole.log("Membagi katalog kiri dan panel struk kanan:", "???");\nconsole.log("Menjejerkan nama barang kiri dan harga kanan di struk:", "???");\n',
          expectedOutput: [
            'Membagi katalog kiri dan panel struk kanan: CSS Grid',
            'Menjejerkan nama barang kiri dan harga kanan di struk: Flexbox',
          ],
          hints: [
            'Kerangka besar 2 kolom halaman memakai CSS Grid; satu baris sederhana di dalam struk memakai Flexbox.',
          ],
          solution:
            'console.log("Membagi katalog kiri dan panel struk kanan:", "CSS Grid");\nconsole.log("Menjejerkan nama barang kiri dan harga kanan di struk:", "Flexbox");',
        },
        {
          id: 'f04-m6-ex3',
          title: 'Cegah Panel Sticky Gagal Menempel di Grid',
          instruction:
            'Ganti tanda ??? dengan align-self: start atau 360px.',
          difficulty: 2,
          starterCode:
            '// Panel struk sticky di kolom kanan Grid 2 kolom\nconsole.log("Agar panel struk tidak meregang setinggi katalog:", "???");\nconsole.log("Lebar kolom kanan pada minmax(0, 1fr) 360px:", "???");\n',
          expectedOutput: [
            'Agar panel struk tidak meregang setinggi katalog: align-self: start',
            'Lebar kolom kanan pada minmax(0, 1fr) 360px: 360px',
          ],
          hints: [
            'Secara bawaan item Grid meregang (stretch) setinggi baris; pasang align-self: start agar panel struk setinggi isinya saja sehingga bisa ikut sticky.',
          ],
          solution:
            'console.log("Agar panel struk tidak meregang setinggi katalog:", "align-self: start");\nconsole.log("Lebar kolom kanan pada minmax(0, 1fr) 360px:", "360px");',
        },
      ],
      pitfalls: [
        {
          title: 'Panel struk position: sticky tidak mau bergerak di dalam CSS Grid',
          mistake:
            'Menulis .panel-struk { position: sticky; top: 1rem; } di kolom kanan Grid tanpa align-self: start;, sehingga tinggi panel ikut meregang setinggi katalog dan tidak punya ruang untuk bergeser.',
          industryFix:
            'Tambahkan align-self: start; pada .panel-struk agar tingginya mengikuti isi dan bisa menempel mulus saat katalog digulir.',
        },
        {
          title: 'Memakai border-box belum aktif saat merakit kolom tetap 360px',
          mistake:
            'Memberi panel struk lebar eksplisit seperti width: 100% atau width: 360px ditambah padding: 24px dalam mode content-box sehingga panel meluber keluar garis kolom (berbeda dari width: auto bawaan yang masih muat).',
          industryFix:
            'Pastikan reset *, *::before, *::after { box-sizing: border-box; } dari Fase 03 selalu terpasang di bagian atas file CSS.',
        },
      ],
      includeSimulator: true,
    },
  ],
  challenge: {
    title: 'Lengkapi Tata Letak Responsif Toko Karsa',
    fileName: 'layout-tokokarsa.css',
    language: 'css',
    context:
      'Isi 6 bagian kosong pada potongan file layout-tokokarsa.css berikut: mode Flexbox navbar, mode CSS Grid katalog, kolom adaptif auto-fit, pemotongan gambar proporsional cover, pendekatan Mobile-First min-width, dan jalur anti-overflow minmax(0, 1fr).',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: '.navbar { display: ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '; flex-wrap: wrap; justify-content: space-between; gap: 1rem; }' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '.grid-produk { display: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '; grid-template-columns: repeat(' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ', minmax(220px, 1fr)); gap: 1rem; }' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '.foto-produk { width: 100%; aspect-ratio: 4 / 3; object-fit: ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '; }' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '.layar-kasir { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '@media (' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ': 1024px) {' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '  .layar-kasir { grid-template-columns: ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' 360px; }' },
        ],
      },
      {
        lineNumber: 7,
        parts: [{ type: 'text', value: '}' }],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'layout 1D',
        acceptedAnswers: ['flex'],
        hint: 'Nilai display untuk menata logo dan tautan menu dalam satu baris yang rapi.',
        widthCh: 11,
      },
      b2: {
        id: 'b2',
        placeholder: 'layout 2D',
        acceptedAnswers: ['grid'],
        hint: 'Nilai display untuk mengaktifkan grid-template-columns.',
        widthCh: 11,
      },
      b3: {
        id: 'b3',
        placeholder: 'kata kunci',
        acceptedAnswers: ['auto-fit'],
        hint: 'Kata kunci repeat() yang melipat kolom kosong agar kartu yang ada ikut melar penuh.',
        widthCh: 12,
      },
      b4: {
        id: 'b4',
        placeholder: 'object-fit',
        acceptedAnswers: ['cover'],
        hint: 'Nilai object-fit agar foto mengisi penuh bingkai 4:3 tanpa gepeng.',
        widthCh: 12,
      },
      b5: {
        id: 'b5',
        placeholder: 'aturan',
        acceptedAnswers: ['min-width'],
        hint: 'Syarat media query Mobile-First agar aturan aktif mulai layar 1024px ke atas.',
        widthCh: 12,
      },
      b6: {
        id: 'b6',
        placeholder: 'jalur aman',
        acceptedAnswers: ['minmax(0, 1fr)'],
        hint: 'Pengganti 1fr yang aman agar konten lebar tidak mendorong kolom kanan 360px keluar layar.',
        widthCh: 16,
      },
    },
    expectedOutput: [
      'Navbar memakai Flexbox dengan pembungkusan baris aman (flex-wrap: wrap).',
      'Grid produk adaptif memakai repeat(auto-fit, minmax(220px, 1fr)) dan foto object-fit: cover.',
      'Layar kasir Mobile-First beralih ke minmax(0, 1fr) 360px pada @media (min-width: 1024px).',
    ],
  },
  scratchMission: {
    title: 'Susun CSS Responsif Toko Karsa & Layar Kasir dari Nol',
    milestoneName: 'Milestone 04 · Tata Letak Responsif Toko Karsa',
    scenario:
      'Tulis file layout-responsif.css yang menggabungkan navbar Flexbox adaptif, peta halaman grid-template-areas, grid kartu produk auto-fit, serta transisi Mobile-First menuju layar kasir 2 kolom anti-overflow.',
    fileName: 'layout-responsif.css',
    requirements: [
      'Buat navbar Flexbox dengan justify-content, gap, dan flex-wrap: wrap.',
      'Buat grid kartu produk adaptif memakai display: grid dan repeat(auto-fit, minmax(...)).',
      'Susun peta halaman menggunakan grid-template-areas.',
      'Tambahkan aturan Mobile-First @media (min-width: ...) yang membentuk layar kasir 2 kolom dengan minmax(0, 1fr).',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Bangun Navbar Flexbox yang Aman Turun Baris',
        instruction:
          'Atur wadah navbar memakai Flexbox, pisahkan logo dan menu dengan justify-content: space-between, beri jarak gap, dan izinkan turun baris lewat flex-wrap: wrap.',
        whyItMatters:
          'Tautan navigasi tetap rapi di monitor lebar dan tidak bertabrakan atau meluber di layar ponsel.',
        syntaxTip:
          '.navbar {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem 1.25rem;\n}',
        ruleIds: ['r1', 'r2', 'r3', 'r9'],
      },
      {
        stepNumber: 2,
        title: 'Buat Grid Kartu Produk Adaptif',
        instruction:
          'Susun wadah katalog memakai display: grid dan repeat(auto-fit, minmax(220px, 1fr)) agar jumlah kolom menyesuaikan ruang yang tersedia.',
        whyItMatters:
          'Katalog produk otomatis tampak rapi di berbagai ukuran layar tanpa harus menulis banyak media query tambahan.',
        syntaxTip:
          '.grid-produk {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}',
        ruleIds: ['r4', 'r5'],
      },
      {
        stepNumber: 3,
        title: 'Gambar Peta Halaman dengan grid-template-areas',
        instruction:
          'Gunakan grid-template-areas untuk memetakan area header, sidebar, konten, dan footer secara mudah dibaca.',
        whyItMatters:
          'Peta area membuat susunan struktur halaman terlihat jelas langsung dari stylesheet.',
        syntaxTip:
          '.halaman-toko {\n  display: grid;\n  grid-template-areas:\n    "header"\n    "sidebar"\n    "konten"\n    "footer";\n}',
        ruleIds: ['r6'],
      },
      {
        stepNumber: 4,
        title: 'Aktifkan Breakpoint Mobile-First Layar Kasir',
        instruction:
          'Tambahkan blok @media (min-width: 1024px) yang mengubah layar kasir dari 1 kolom menjadi minmax(0, 1fr) 360px.',
        whyItMatters:
          'Menjamin katalog dan panel struk nyaman berdampingan di layar laptop sekaligus bebas bug horizontal scrollbar.',
        syntaxTip:
          '@media (min-width: 1024px) {\n  .layar-kasir {\n    grid-template-columns: minmax(0, 1fr) 360px;\n  }\n}',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode:
      '/* Proyek Mini Tata Letak Responsif Toko Karsa */\n/* Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri. */\n/* Tulis seluruh aturan CSS Anda di bawah baris ini. */\n',
    solutionCode:
      '.navbar {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.75rem 1.25rem;\n}\n\n.halaman-toko {\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-template-areas:\n    "header"\n    "sidebar"\n    "konten"\n    "footer";\n  gap: 1.25rem;\n}\n\n.grid-produk {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}\n\n.layar-kasir {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n\n@media (min-width: 768px) {\n  .halaman-toko {\n    grid-template-columns: 220px minmax(0, 1fr);\n    grid-template-areas:\n      "header header"\n      "sidebar konten"\n      "footer footer";\n  }\n}\n\n@media (min-width: 1024px) {\n  .layar-kasir {\n    grid-template-columns: minmax(0, 1fr) 360px;\n  }\n}',
    rules: [
      {
        id: 'r1',
        label: 'Menggunakan Flexbox (display: flex)',
        anyPatterns: ['display: flex', 'display:flex'],
      },
      {
        id: 'r2',
        label: 'Mengatur perataan sumbu utama dengan justify-content',
        anyPatterns: ['justify-content:'],
      },
      {
        id: 'r3',
        label: 'Membungkus baris otomatis dengan flex-wrap: wrap',
        anyPatterns: ['flex-wrap: wrap', 'flex-wrap:wrap'],
      },
      {
        id: 'r4',
        label: 'Menggunakan CSS Grid (display: grid)',
        anyPatterns: ['display: grid', 'display:grid'],
      },
      {
        id: 'r5',
        label: 'Membuat kolom adaptif memakai auto-fit',
        anyPatterns: ['auto-fit'],
      },
      {
        id: 'r6',
        label: 'Menyusun peta halaman dengan grid-template-areas',
        anyPatterns: ['grid-template-areas:'],
      },
      {
        id: 'r7',
        label: 'Menulis breakpoint Mobile-First @media (... min-width: ...)',
        anyPatterns: ['@media'],
        allPatterns: ['@media', 'min-width:'],
      },
      {
        id: 'r8',
        label: 'Memakai jalur aman anti-overflow minmax(0, 1fr)',
        anyPatterns: ['minmax(0, 1fr)', 'minmax(0,1fr)'],
      },
      {
        id: 'r9',
        label: 'Memberi jarak antar-item memakai properti gap',
        anyPatterns: ['gap:'],
      },
    ],
    expectedOutput: [
      'Tata letak responsif Toko Karsa (layout-responsif.css) lengkap:',
      '  - Navbar Flexbox dengan justify-content dan flex-wrap: wrap',
      '  - Grid produk adaptif repeat(auto-fit, minmax(220px, 1fr))',
      '  - Peta halaman grid-template-areas',
      '  - Breakpoint Mobile-First @media (min-width: ...) dengan minmax(0, 1fr)',
    ],
  },
  quiz: [
    {
      id: 'f04-q1',
      question:
        'Saat sebuah flex container memakai flex-direction: column;, properti manakah yang mengatur perataan item secara mendatar (kiri/tengah/kanan)?',
      options: [
        'align-items',
        'justify-content',
        'flex-wrap',
        'grid-column',
      ],
      correctIndex: 0,
      explanation:
        'Pada flex-direction: column, Main Axis berubah menjadi vertikal dan Cross Axis berubah menjadi mendatar. Karena itu perataan mendatar dikendalikan oleh align-items.',
    },
    {
      id: 'f04-q2',
      question:
        'Kamu ingin menaruh logo Toko Karsa rapat di sisi kiri dan grup tautan menu rapat di sisi kanan dalam satu baris header. Kombinasi nilai Flexbox manakah yang paling tepat?',
      options: [
        'justify-content: flex-start; align-items: stretch;',
        'justify-content: space-between; align-items: center;',
        'flex-direction: column; justify-content: center;',
        'flex-wrap: nowrap; align-items: baseline;',
      ],
      correctIndex: 1,
      explanation:
        'space-between mendorong item pertama ke kiri dan item terakhir ke kanan, sedangkan align-items: center menyejajarkan keduanya di tengah tinggi baris.',
    },
    {
      id: 'f04-q3',
      question:
        'Pada layar sempit, tautan di dalam navbar Flexbox meluber keluar tepi kanan layar. Properti manakah yang harus ditambahkan ke container agar tautan otomatis turun baris dengan jarak rapi?',
      options: [
        'flex-shrink: 0; dan overflow: visible;',
        'justify-content: flex-end; saja',
        'flex-wrap: wrap; dan gap: 0.75rem 1rem;',
        'position: sticky; top: 0;',
      ],
      correctIndex: 2,
      explanation:
        'flex-wrap: wrap mengizinkan item berpindah ke baris berikutnya saat ruang habis, dan gap memberi celah seragam di antara baris maupun kolom.',
    },
    {
      id: 'f04-q4',
      question:
        'Apa arti aturan CSS flex: 0 0 260px; pada sebuah flex item?',
      options: [
        'Item bebas membesar hingga 260px lalu menyusut ke 0px',
        'Item diberi padding 260px dan margin 0',
        'Item otomatis berubah menjadi CSS Grid 2 kolom',
        'Item memiliki lebar awal 260px, tidak boleh membesar (grow 0), dan tidak boleh menyusut (shrink 0)',
      ],
      correctIndex: 3,
      explanation:
        'Urutan shorthand flex selalu flex-grow, flex-shrink, flex-basis. Nilai 0 0 260px mengunci item pada ukuran dasar 260px.',
    },
    {
      id: 'f04-q5',
      question:
        'Manakah pernyataan yang paling tepat mengenai perbedaan utama Flexbox dan CSS Grid?',
      options: [
        'Flexbox dirancang untuk tata letak 1 dimensi (baris ATAU kolom), sedangkan CSS Grid untuk 2 dimensi (baris DAN kolom sekaligus)',
        'Flexbox hanya bekerja di Chrome, sedangkan CSS Grid hanya bekerja di ponsel',
        'Flexbox menggantikan tag HTML semantik, sedangkan CSS Grid menggantikan warna CSS',
        'Keduanya sama sekali tidak boleh digabung di dalam satu halaman',
      ],
      correctIndex: 0,
      explanation:
        'Pada proyek nyata, CSS Grid dipakai untuk kerangka 2D halaman besar, sedangkan Flexbox dipakai untuk menyusun baris menu, isi kartu, atau baris struk di dalamnya.',
    },
    {
      id: 'f04-q6',
      question:
        'Mengapa grid-template-columns: minmax(0, 1fr) 360px; jauh lebih aman dibanding 1fr 360px; untuk layar kasir?',
      options: [
        'Karena angka 1fr tidak lagi didukung browser modern',
        'Karena default 1fr sebenarnya adalah minmax(auto, 1fr), sehingga konten lebar seperti tabel bisa mendorong kolom kanan keluar layar',
        'Karena minmax otomatis mengubah 360px menjadi 50%',
        'Karena minmax menghapus kebutuhan box-sizing: border-box',
      ],
      correctIndex: 1,
      explanation:
        'Menetapkan batas bawah 0 pada minmax(0, 1fr) mengizinkan kolom fleksibel menyusut mengikuti lebar viewport sehingga panel 360px tetap stabil.',
    },
    {
      id: 'f04-q7',
      question:
        'Manakah aturan penulisan yang WAJIB dipenuhi saat memakai grid-template-areas?',
      options: [
        'Nilai grid-area pada elemen anak harus selalu dibungkus tanda kutip',
        'Hanya boleh memiliki maksimal dua nama area berbeda',
        'Setiap baris tanda kutip harus memiliki jumlah nama kolom yang sama dan setiap nama area membentuk persegi panjang utuh',
        'Tidak boleh digunakan bersama properti gap',
      ],
      correctIndex: 2,
      explanation:
        'Jika jumlah sel tidak konsisten antarbaris atau sebuah area membentuk pola non-persegi (misal huruf L), browser menganggap aturan peta tidak valid.',
    },
    {
      id: 'f04-q8',
      question:
        'Di dalam wadah lebar 1000px hanya terdapat 2 kartu produk dengan ukuran minmax(220px, 1fr). Apa perbedaan tampilan repeat(auto-fit, ...) dibandingkan repeat(auto-fill, ...)?',
      options: [
        'auto-fill selalu menumpuk kartu menjadi 1 kolom vertikal',
        'auto-fit menyembunyikan kartu kedua di layar desktop',
        'Keduanya selalu menghasilkan ukuran kartu yang persis sama dalam segala kondisi',
        'auto-fit melipat kolom kosong sehingga kedua kartu ikut melar memenuhi baris, sedangkan auto-fill tetap menyisakan kavling kolom kosong',
      ],
      correctIndex: 3,
      explanation:
        'auto-fit dan auto-fill hanya berbeda ketika jumlah item lebih sedikit dari kapasitas satu baris: auto-fit melipat jalur kosong, auto-fill mempertahankannya.',
    },
    {
      id: 'f04-q9',
      question:
        'Dalam pendekatan Mobile-First, bagaimana urutan penulisan aturan CSS yang benar?',
      options: [
        'Tulis tata letak 3 kolom desktop dulu, lalu tambahkan @media (min-width: 1024px) di atas @media (min-width: 768px)',
        'Tulis tata letak dasar 1 kolom untuk ponsel di luar media query, lalu tambahkan @media (min-width: 768px) diikuti @media (min-width: 1024px)',
        'Hapus tag <meta name="viewport"> agar ponsel memakai ukuran desktop',
        'Tulis semua ukuran elemen menggunakan width: 1200px tetap',
      ],
      correctIndex: 1,
      explanation:
        'Mobile-First memulai dari layar kecil lalu melebar bertahap dari breakpoint kecil ke besar (768px -> 1024px) agar urutan Cascade tidak saling menimpa.',
    },
    {
      id: 'f04-q10',
      question:
        'Kombinasi properti CSS manakah yang membuat semua foto kartu produk memiliki tinggi bingkai seragam tanpa tampak gepeng atau tertarik?',
      options: [
        'width: 100%; height: 200px; tanpa object-fit',
        'display: inline; max-width: 50px;',
        'width: 100%; aspect-ratio: 4 / 3; object-fit: cover;',
        'position: absolute; z-index: 10;',
      ],
      correctIndex: 2,
      explanation:
        'aspect-ratio menjaga perbandingan bingkai selalu konsisten, sementara object-fit: cover memotong kelebihan sisi secara proporsional tanpa merusak rasio asli foto.',
    },
  ],
};
