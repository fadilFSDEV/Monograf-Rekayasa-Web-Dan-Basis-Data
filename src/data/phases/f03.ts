import type { RawPhaseModule } from '../../types';

export const PHASE_F03: RawPhaseModule = {
  id: 3,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'CSS Dasar',
  shortTitle: 'CSS Dasar',
  subtitle:
    'Memahami dasar penataan tampilan web dengan CSS: cara memasang CSS & selector, warna/teks/font, unit ukuran, Box Model, cascade/specificity/inheritance, display & position, serta interaksi visual dan CSS Variables.',
  estimatedMinutes: 840,
  posMilestone: 'Halaman Toko Karsa dari F02 diberi gaya CSS yang rapi',
  objectives: [
    'Memasang file CSS eksternal lewat <link rel="stylesheet"> dan menarget elemen HTML menggunakan selector tag, class, ID, serta kombinator.',
    'Mengatur warna (hex, RGB, HSL), kontras keterbacaan, font stack, Google Fonts, ukuran huruf, bobot huruf, dan jarak antarbaris (line-height).',
    'Memilih unit ukuran CSS yang tepat (px, %, rem, em, vw, vh, dan dvh) sesuai kebutuhan tata letak dan kenyamanan zoom pengguna.',
    'Memahami empat lapisan Box Model (content, padding, border, margin), menerapkan box-sizing: border-box, dan memusatkan wadah dengan margin: 0 auto.',
    'Menjelaskan cara browser memutuskan aturan yang menang lewat hukum Cascade, Specificity, dan Inheritance tanpa mengandalkan !important.',
    'Mengatur sifat tampilan elemen (block, inline, inline-block), penempatan (static, relative, absolute, fixed, sticky), serta urutan tumpukan z-index.',
    'Menambahkan umpan balik interaksi visual (:hover, :focus-visible, :active), transition yang terarah, dan token desain terpusat memakai CSS Variables (:root).',
  ],
  submodules: [
    {
      id: 'f03-m1',
      code: '03.1',
      title: 'Cara Memasang CSS & Selector (Tag, Class, ID & Kombinator)',
      summary:
        'Setelah sub-modul ini kamu bisa memasang file CSS eksternal ke dokumen HTML, membedakan inline/internal/eksternal, serta menarget elemen memakai selector tag, class, ID, dan kombinator.',
      estimatedMinutes: 115,
      paragraphs: [
        'CSS (Cascading Style Sheets) adalah bahasa aturan untuk mengatur tampilan halaman HTML—seperti warna, ukuran huruf, jarak antarbagian, garis tepi, dan posisi elemen. Jika HTML di Fase 02 adalah kerangka bangunan dan label ruangan, CSS adalah cat tembok, jenis lantai, pencahayaan, dan penataan perabotannya. Satu aturan CSS selalu terdiri dari selector (elemen mana yang ditarget), lalu pasangan properti dan nilai di dalam kurung kurawal { properti: nilai; }.',
        'Ada tiga cara memasang CSS ke HTML. Pertama, inline CSS memakai atribut style="..." langsung pada satu tag (cepat untuk uji coba sesaat, tetapi sulit dirawat). Kedua, internal CSS diletakkan di dalam tag <style> pada bagian <head> (praktis untuk satu file latihan kecil, tetapi tidak bisa dipakai ulang lintas halaman). Ketiga, eksternal CSS—standar proyek nyata—ditulis di file terpisah berekstensi .css lalu dihubungkan dari <head> memakai <link rel="stylesheet" href="./styles.css" /> sehingga index.html dan tentang.html bisa memakai desain yang seragam.',
        'Untuk memilih elemen dengan rapi, CSS menyediakan beberapa jenis selector. Selector tag (misal p atau h1) menarget semua elemen sejenis. Selector class (diawali titik, misal .kartu-produk) paling sering dipakai karena bisa dipasang ulang pada banyak elemen sekaligus. Selector ID (diawali pagar, misal #katalog) ditujukan untuk satu elemen unik—biasanya tetap dipakai sebagai jangkar tautan HTML, sedangkan untuk styling sehari-hari lebih baik memakai class. Kita juga dapat menggabungkan selector memakai kombinator: nav a (semua <a> di dalam <nav>), header > h1 (anak langsung), h2 + p (paragraf tepat sesudah <h2>), serta pengelompokan h1, h2 untuk berbagi aturan.',
        'Coba sendiri: buat file styles.css di sebelah file index.html latihan Toko Karsa, sambungkan dengan <link rel="stylesheet" href="./styles.css" /> di dalam <head>, lalu ubah warna tulisan h1 menjadi biru tua. Simpan kedua file dengan Ctrl + S dan perhatikan perubahan langsung di Live Server.',
      ],
      analogy:
        'Bayangkan papan aturan seragam di kedai Toko Karsa. Inline CSS seperti menempel catatan warna di satu cangkir saja; internal CSS seperti aturan yang hanya ditempel di satu ruangan; sedangkan eksternal CSS adalah buku panduan seragam resmi yang dibaca oleh seluruh cabang toko (halaman index.html, tentang.html, dan lainnya) sekaligus.',
      bullets: [
        'Anatomi aturan CSS: selector { properti: nilai; } — jangan lupa titik dua (:) dan titik koma (;).',
        'Utamakan eksternal CSS dengan <link rel="stylesheet" href="./styles.css" /> di dalam <head>.',
        'Gunakan class (.nama-class) sebagai pilihan utama styling karena mudah dipakai ulang.',
        'Pisahkan selector koma (h1, h2) untuk memberi gaya yang sama ke beberapa target sekaligus.',
        'Kombinator utama: spasi (descendant/turunan), > (anak langsung), dan + (saudara tepat sesudahnya).',
      ],
      table: {
        caption: 'Tabel 3.1 — Jenis Selector & Kombinator Dasar CSS',
        headers: ['Selector', 'Contoh Penulisan', 'Elemen yang Ditarget'],
        rows: [
          ['Tag (elemen)', 'p { color: #1f2937; }', 'Seluruh elemen <p> di halaman'],
          ['Class', '.kartu-promo { padding: 16px; }', 'Semua elemen yang punya class="kartu-promo"'],
          ['ID', '#katalog { margin-top: 24px; }', 'Satu elemen unik yang punya id="katalog"'],
          ['Grouping (,)', 'h1, h2 { color: #0f2942; }', 'Semua <h1> dan <h2> sekaligus'],
          ['Descendant (spasi)', 'nav a { color: #0f2942; }', 'Semua <a> di mana pun di dalam <nav>'],
          ['Child (>)', 'header > h1 { margin: 0; }', 'Hanya <h1> yang menjadi anak langsung <header>'],
          ['Adjacent sibling (+)', 'h2 + p { margin-top: 8px; }', 'Satu <p> yang muncul tepat sesudah <h2>'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Aturan CSS Eksternal Pertama Toko Karsa',
        language: 'css',
        caption:
          'Pahami anatomi selector, kurung kurawal, titik dua, dan titik koma pada file styles.css (rincian warna hex, satuan px, dan jarak border akan dibahas di sub-modul 03.2–03.4).',
        lines: [
          {
            code: '/* File styles.css — dihubungkan lewat <link rel="stylesheet" href="./styles.css" /> */',
            syntaxFocus: 'Komentar CSS (/* ... */)',
            explanation:
              'Teks di antara /* dan */ diabaikan browser dan berfungsi sebagai catatan manusia di dalam file CSS.',
            whyUsed:
              'Membantu merapikan kelompok aturan per bagian halaman agar mudah dicari kembali.',
          },
          {
            code: 'h1, h2 { color: #0F2942; }',
            syntaxFocus: 'Grouping selector (koma)',
            explanation:
              'Menarget seluruh <h1> dan <h2> sekaligus untuk memakai warna teks biru dongker yang sama.',
            whyUsed:
              'Menghindari pengulangan aturan warna yang identik pada beberapa tag judul.',
          },
          {
            code: '.kartu-promo { border: 1px solid #D1D5DB; }',
            syntaxFocus: 'Class selector (.nama-class)',
            explanation:
              'Menerapkan garis tepi tipis ke setiap elemen HTML yang memiliki atribut class="kartu-promo".',
            whyUsed:
              'Satu class bisa dipasang berulang kali pada banyak kartu produk tanpa menulis ulang CSS.',
          },
          {
            code: 'nav a { text-decoration: none; }',
            syntaxFocus: 'Descendant combinator (spasi)',
            explanation:
              'Menghapus garis bawah bawaan hanya pada tautan <a> yang berada di dalam <nav>.',
            whyUsed:
              'Tautan di tengah paragraf tetap bergaris bawah sehingga tetap jelas sebagai link.',
          },
          {
            code: 'header > h1 { font-size: 28px; }',
            syntaxFocus: 'Child combinator (>)',
            explanation:
              'Menarget <h1> yang menjadi anak langsung di dalam <header>, bukan yang terkubur di elemen dalam lain.',
            whyUsed:
              'Menjaga cakupan aturan tetap rapi dan tidak merembet ke bagian lain.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m1-ex1',
          title: 'Pilih Cara Memasang CSS yang Tepat',
          instruction:
            'Ganti tanda ??? dengan inline, internal, atau eksternal sesuai deskripsi pemasangan CSS.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan inline, internal, atau eksternal\nconsole.log("CSS di file styles.css terpisah via <link>:", "???");\nconsole.log("CSS di dalam tag <style> pada <head>:", "???");\nconsole.log("CSS langsung di atribut style=\\"...\\" pada tag:", "???");\n',
          expectedOutput: [
            'CSS di file styles.css terpisah via <link>: eksternal',
            'CSS di dalam tag <style> pada <head>: internal',
            'CSS langsung di atribut style="..." pada tag: inline',
          ],
          hints: [
            'Standar proyek nyata menaruh CSS di file terpisah bernama .css (eksternal).',
            'Tag <style> di dalam <head> disebut internal, sedangkan atribut style="..." langsung pada elemen disebut inline.',
          ],
          solution:
            'console.log("CSS di file styles.css terpisah via <link>:", "eksternal");\nconsole.log("CSS di dalam tag <style> pada <head>:", "internal");\nconsole.log("CSS langsung di atribut style=\\"...\\" pada tag:", "inline");',
        },
        {
          id: 'f03-m1-ex2',
          title: 'Cocokkan Awalan Selector CSS',
          instruction:
            'Ganti tanda ??? dengan selector CSS yang tepat untuk elemen yang diminta: .btn-utama, #katalog, atau p.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan selector CSS yang sesuai\nconsole.log("Semua elemen paragraf:", "???");\nconsole.log("Semua elemen dengan class btn-utama:", "???");\nconsole.log("Satu elemen unik dengan id katalog:", "???");\n',
          expectedOutput: [
            'Semua elemen paragraf: p',
            'Semua elemen dengan class btn-utama: .btn-utama',
            'Satu elemen unik dengan id katalog: #katalog',
          ],
          hints: [
            'Selector class selalu diawali tanda titik (.), dan selector ID diawali tanda pagar (#).',
            'Selector tag ditulis langsung nama tag-nya tanpa tanda titik atau pagar.',
          ],
          solution:
            'console.log("Semua elemen paragraf:", "p");\nconsole.log("Semua elemen dengan class btn-utama:", ".btn-utama");\nconsole.log("Satu elemen unik dengan id katalog:", "#katalog");',
        },
        {
          id: 'f03-m1-ex3',
          title: 'Tulis Kombinator CSS yang Benar',
          instruction:
            'Ganti tanda ??? dengan selector gabungan yang benar: nav a, header > h1, atau h2 + p.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan kombinator yang tepat\nconsole.log("Semua <a> di dalam <nav>:", "???");\nconsole.log("Hanya <h1> anak langsung dari <header>:", "???");\nconsole.log("Satu <p> tepat sesudah <h2>:", "???");\n',
          expectedOutput: [
            'Semua <a> di dalam <nav>: nav a',
            'Hanya <h1> anak langsung dari <header>: header > h1',
            'Satu <p> tepat sesudah <h2>: h2 + p',
          ],
          hints: [
            'Spasi menarget semua turunan di dalam elemen induk; tanda > membatasi hanya anak langsung.',
            'Tanda + memilih satu elemen saudara yang muncul tepat setelah elemen pertama.',
          ],
          solution:
            'console.log("Semua <a> di dalam <nav>:", "nav a");\nconsole.log("Hanya <h1> anak langsung dari <header>:", "header > h1");\nconsole.log("Satu <p> tepat sesudah <h2>:", "h2 + p");',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa tanda titik (.) pada class atau salah path <link>',
          mistake:
            'Menulis kartu-promo { ... } tanpa tanda titik di awal, atau menulis href="style.css" padahal nama file aslinya styles.css (dengan huruf s).',
          industryFix:
            'Selalu awali class dengan titik (.kartu-promo), lalu periksa tab Network di DevTools untuk memastikan file styles.css dimuat dengan status 200 (bukan 404).',
        },
        {
          title: 'Lupa titik koma (;) di akhir deklarasi CSS',
          mistake:
            'Menulis color: #0F2942 background-color: #FFFFFF; tanpa titik koma pemisah sehingga browser membuang kedua aturan tersebut.',
          industryFix:
            'Akhiri setiap baris properti: nilai dengan titik koma (;) dan aktifkan Prettier (Format on Save) agar struktur kurung kurawal selalu terlihat rapi.',
        },
      ],
    },
    {
      id: 'f03-m2',
      code: '03.2',
      title: 'Warna, Teks & Font (Hex, RGB, HSL, Font Stack & Google Fonts)',
      summary:
        'Setelah sub-modul ini kamu bisa mengatur warna teks dan latar (hex, RGB, HSL), memilih font stack aman dan Google Fonts, serta merapikan keterbacaan teks dengan line-height dan properti tipografi dasar.',
      estimatedMinutes: 120,
      paragraphs: [
        'Tampilan website yang tenang dan enak dibaca sebagian besar ditentukan oleh dua hal: warna yang kontras dan tipografi yang nyaman. Di CSS, properti color mengubah warna teks, sedangkan background-color mengubah warna latar elemen. Hindari hanya mengandalkan nama warna umum seperti blue atau gray karena pilihannya terlalu terbatas; gunakan format terukur seperti Hex (#0F2942 — kode angka berbasis 16 atau heksadesimal memakai 0–9 dan A–F), RGB/RGBA (rgb(15, 41, 66) atau rgba(15, 41, 66, 0.1) untuk transparansi), atau HSL (hsl(209, 63%, 16%) yang mengatur rona warna, kejenuhan, dan kecerahan).',
        'Untuk huruf, properti font-family menerima daftar cadangan yang disebut font stack, contohnya font-family: "Plus Jakarta Sans", system-ui, Arial, sans-serif; (system-ui memakai huruf bawaan sistem operasi seperti Windows/macOS). Browser akan mencoba font pertama; bila tidak tersedia di laptop pengunjung atau gagal dimuat dari internet, browser otomatis jatuh ke font berikutnya sampai berakhir di kategori umum: sans-serif (huruf tanpa kait/ujung runcing, seperti Arial), serif (huruf berkait di ujungnya, seperti Times New Roman), atau monospace (semua huruf selebar sama, cocok untuk kode). Jika ingin memakai huruf khas dari Google Fonts, cukup tempel tag <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" /> di dalam <head> tepat sebelum baris <link rel="stylesheet" href="./styles.css" />.',
        'Agar paragraf tidak terasa sesak, perhatikan empat properti teks utama: font-size (ukuran huruf), font-weight (ketebalan, misal 400 normal, 600 semi-bold, 700 bold), line-height (jarak antarbaris—biasakan angka tanpa satuan seperti 1.6 agar otomatis mengikuti ukuran huruf), dan text-align (rata kiri/tengah/kanan). Untuk tautan atau judul, text-decoration: none; menghapus garis bawah bawaan, namun pastikan tautan di dalam paragraf tetap mudah dibedakan dengan warna dan kontras yang jelas.',
        'Coba sendiri: atur warna latar body Toko Karsa menjadi putih hangat (#F8FAFC), warna teks #1E293B, dan line-height: 1.6. Bandingkan keterbacaannya dengan saat line-height diubah menjadi 1.0.',
      ],
      analogy:
        'Font stack bekerja seperti daftar kurir cadangan di Toko Karsa: jika kurir pilihan pertama tidak tersedia di komputer pelanggan, browser langsung memakai kurir kedua sampai terakhir sehingga teks tetap tampil rapi alih-alih berubah menjadi font darurat yang kaku.',
      bullets: [
        'Format warna utama: Hex (#0F2942), RGB/RGBA (bisa transparan), dan HSL (mudah mengatur terang-gelap).',
        'Pastikan kontras warna teks dan latar cukup tinggi agar nyaman dibaca semua pengguna.',
        'Selalu akhiri font-family dengan font cadangan umum (sans-serif, serif, atau monospace).',
        'Gunakan line-height tanpa satuan (misal 1.5 atau 1.6) untuk paragraf agar skalanya selalu proporsional.',
        'Jika memakai Google Fonts, letakkan <link> font di dalam <head> sebelum styles.css.',
      ],
      table: {
        caption: 'Tabel 3.2 — Format Warna CSS & Properti Tipografi Dasar',
        headers: ['Properti / Format', 'Contoh', 'Kegunaan'],
        rows: [
          ['Hex', '#0F2942', 'Format paling ringkas dan umum untuk kode warna merek'],
          ['rgb() / rgba()', 'rgba(15, 41, 66, 0.12)', 'Mengatur warna merah-hijau-biru serta transparansi (alpha 0–1)'],
          ['hsl()', 'hsl(209, 63%, 16%)', 'Mengatur warna lewat Hue, Saturation, dan Lightness (mudah cari gradasi)'],
          ['color / background-color', 'color: #1E293B;', 'Warna huruf dan warna latar belakang elemen'],
          ['font-family', '"Inter", system-ui, sans-serif', 'Urutan prioritas huruf beserta cadangan (font stack)'],
          ['font-weight', '400 / 600 / 700', 'Ketebalan huruf dari normal hingga tebal'],
          ['line-height', '1.6', 'Tinggi baris tanpa satuan (1.6× ukuran huruf)'],
          ['text-align', 'left / center / right', 'Perataan teks di dalam kotak'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Aturan Warna & Tipografi Nyaman Dibaca',
        language: 'css',
        caption:
          'Paduan warna berkontras baik, font stack aman, dan tinggi baris proporsional untuk Toko Karsa.',
        lines: [
          {
            code: 'body {',
            syntaxFocus: 'Selector elemen <body>',
            explanation:
              'Mengatur warna dasar, jenis huruf, dan jarak baris yang nantinya diwarisi oleh teks di seluruh halaman.',
            whyUsed:
              'Menghemat penulisan aturan yang sama di setiap paragraf atau daftar.',
          },
          {
            code: '  font-family: "Inter", "Segoe UI", Arial, sans-serif;',
            syntaxFocus: 'Font stack dengan fallback umum',
            explanation:
              'Mencoba Inter terlebih dahulu, lalu Segoe UI atau Arial, dan berakhir pada sans-serif bawaan perangkat.',
            whyUsed:
              'Nama font yang mengandung spasi dibungkus tanda kutip agar browser tidak salah membacanya.',
          },
          {
            code: '  color: #1E293B;',
            syntaxFocus: 'Warna teks format Hex',
            explanation:
              'Memakai abu-abu gelap kebiruan alih-alih hitam pekat di atas latar terang.',
            whyUsed:
              'Memberi kontras kuat namun tetap lembut di mata untuk dibaca lama.',
          },
          {
            code: '  background-color: #F8FAFC;',
            syntaxFocus: 'Warna latar halaman',
            explanation:
              'Memberi latar putih lembut yang membedakan area kanvas dari kartu putih murni (#FFFFFF).',
            whyUsed:
              'Membantu batas setiap bagian halaman terlihat jelas tanpa perlu garis tebal.',
          },
          {
            code: '  line-height: 1.6;',
            syntaxFocus: 'line-height tanpa satuan',
            explanation:
              'Tinggi setiap baris teks menjadi 1,6 kali ukuran hurufnya saat ini.',
            whyUsed:
              'Bila ukuran huruf diperbesar, jarak antarbaris otomatis ikut membesar sehingga tidak saling bertumpuk.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok aturan',
            explanation:
              'Menutup seluruh deklarasi CSS milik selector body.',
            whyUsed:
              'Kurung kurawal pembuka dan penutup wajib selalu berpasangan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m2-ex1',
          title: 'Bedakan Properti Warna Teks dan Latar',
          instruction:
            'Ganti tanda ??? dengan nama properti CSS yang benar: color, background-color, font-weight, atau line-height.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan nama properti CSS yang tepat\nconsole.log("Mengubah warna tulisan:", "???");\nconsole.log("Mengubah warna latar kotak:", "???");\nconsole.log("Mengatur ketebalan huruf:", "???");\nconsole.log("Mengatur jarak tinggi antarbaris:", "???");\n',
          expectedOutput: [
            'Mengubah warna tulisan: color',
            'Mengubah warna latar kotak: background-color',
            'Mengatur ketebalan huruf: font-weight',
            'Mengatur jarak tinggi antarbaris: line-height',
          ],
          hints: [
            'Warna teks cukup color, sedangkan warna latar adalah background-color.',
            'Ketebalan huruf memakai font-weight, dan jarak antarbaris memakai line-height.',
          ],
          solution:
            'console.log("Mengubah warna tulisan:", "color");\nconsole.log("Mengubah warna latar kotak:", "background-color");\nconsole.log("Mengatur ketebalan huruf:", "font-weight");\nconsole.log("Mengatur jarak tinggi antarbaris:", "line-height");',
        },
        {
          id: 'f03-m2-ex2',
          title: 'Kenali Format Warna CSS',
          instruction:
            'Ganti tanda ??? dengan hex, rgba, atau hsl.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? sesuai format penulisan warna CSS\nconsole.log("#0F2942:", "???");\nconsole.log("rgba(15, 41, 66, 0.2):", "???");\nconsole.log("hsl(209, 63%, 16%):", "???");\n',
          expectedOutput: [
            '#0F2942: hex',
            'rgba(15, 41, 66, 0.2): rgba',
            'hsl(209, 63%, 16%): hsl',
          ],
          hints: [
            'Kode diawali tanda pagar (#) dengan 6 digit heksadesimal adalah format hex.',
            'Format dengan empat angka (termasuk transparansi alpha) adalah rgba.',
          ],
          solution:
            'console.log("#0F2942:", "hex");\nconsole.log("rgba(15, 41, 66, 0.2):", "rgba");\nconsole.log("hsl(209, 63%, 16%):", "hsl");',
        },
        {
          id: 'f03-m2-ex3',
          title: 'Tentukan Aturan Font Stack & Line-Height Terbaik',
          instruction:
            'Ganti tanda ??? dengan jawaban yang tepat: tanpa satuan atau sans-serif.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan praktik terbaik tipografi CSS\nconsole.log("Kategori cadangan umum untuk huruf tanpa kait:", "???");\nconsole.log("Nilai line-height 1.6 sebaiknya ditulis:", "???");\n',
          expectedOutput: [
            'Kategori cadangan umum untuk huruf tanpa kait: sans-serif',
            'Nilai line-height 1.6 sebaiknya ditulis: tanpa satuan',
          ],
          hints: [
            'Huruf bersih modern tanpa kaki kecil di ujungnya disebut sans-serif.',
            'Menulis line-height: 1.6 (tanpa px) membuat jarak baris selalu menyesuaikan ukuran font.',
          ],
          solution:
            'console.log("Kategori cadangan umum untuk huruf tanpa kait:", "sans-serif");\nconsole.log("Nilai line-height 1.6 sebaiknya ditulis:", "tanpa satuan");',
        },
      ],
      pitfalls: [
        {
          title: 'Kontras warna terlalu tipis (abu-abu muda di atas putih)',
          mistake:
            'Memakai color: #CBD5E1 pada latar #FFFFFF sehingga tulisan tampak samar di layar laptop yang terkena cahaya terang.',
          industryFix:
            'Pilih warna teks gelap (misal #1E293B atau #334155) pada latar terang dan periksa rasio kontrasnya lewat tab Elements/Styles di DevTools.',
        },
        {
          title: 'Lupa memberi font fallback di akhir font-family',
          mistake:
            'Hanya menulis font-family: "Plus Jakarta Sans"; tanpa cadangan sehingga bila Google Fonts gagal dimuat, tampilan berubah tak terduga.',
          industryFix:
            'Selalu sertakan font cadangan sistem lalu tutup dengan kategori umum seperti system-ui, Arial, sans-serif.',
        },
      ],
    },
    {
      id: 'f03-m3',
      code: '03.3',
      title: 'Unit Ukuran CSS (px, %, rem, em, vw, vh & dvh)',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan unit absolut dan relatif di CSS serta memilih px, %, rem, em, vw, vh, atau dvh sesuai konteks layar dan pengaturan zoom pengguna.',
      estimatedMinutes: 115,
      paragraphs: [
        'Hampir setiap properti ukuran di CSS—seperti font-size, width, atau jarak ruang padding/margin (dibahas lengkap di 03.4)—membutuhkan satuan angka. Secara garis besar, satuan CSS dibagi menjadi dua kelompok: unit absolut yang nilainya tetap (contoh paling umum adalah px), dan unit relatif yang menyesuaikan ukuran elemen induk, elemen akar, atau ukuran layar pengunjung (%, rem, em, vw, vh, dan dvh).',
        'Unit px (piksel CSS) paling cocok untuk detail kecil yang tidak perlu ikut membesar saat ukuran huruf dasar diubah, misalnya garis border: 1px solid, sudut melengkung border-radius: 6px, atau ukuran ikon kecil. Sebaliknya, untuk ukuran huruf, padding tombol, dan lebar wadah konten, utamakan rem (root em). Satu rem mengacu pada font-size elemen akar <html> (secara bawaan browser = 16px), sehingga 1.5rem = 24px dan 0.875rem = 14px. Keunggulan nyata rem dibanding px terlihat saat pengguna mengubah pengaturan ukuran huruf bawaan browser (Settings -> Appearance / Font Size): seluruh teks berbasis rem otomatis ikut membesar secara proporsional, sedangkan px tetap kaku.',
        'Hati-hati membedakan rem dengan em: unit em mengacu pada font-size elemen induk (atau elemen itu sendiri bila dipakai pada padding/margin). Akibatnya, jika sebuah daftar bersarang 3 lapis masing-masing memakai font-size: 1.2em, ukurannya terus mengalikan diri (1.2 × 1.2 × 1.2 = 1.728 kali lebih besar!). Sementara itu, % dihitung relatif terhadap ukuran elemen induknya (sangat berguna untuk gambar responsif max-width: 100%). Terakhir, vw (viewport width) dan vh (viewport height) mengacu pada lebar/tinggi jendela browser—dan untuk halaman penuh di ponsel, gunakan dvh (dynamic viewport height) agar tingginya aman dari bilah alamat browser yang muncul-hilang.',
        'Coba sendiri: di file styles.css Toko Karsa, beri h1 ukuran 2rem dan paragraf ukuran 1rem (lalu uji juga satu teks pembanding ber-font-size: 16px). Catatan penting: Page Zoom (Ctrl + Plus) di browser modern ikut memperbesar px juga, jadi untuk melihat perbedaan nyata rem vs px, ubah pengaturan ukuran huruf bawaan di Settings -> Font Size browsermu dan amati teks rem ikut membesar sementara px tidak berubah.',
      ],
      analogy:
        'Bayangkan resep kopi di Toko Karsa: px itu seperti takaran tetap "1 sendok kecil gula" untuk semua ukuran gelas. Sementara % dan rem seperti takaran proporsional "mengikuti ukuran cangkir dasar"—kalau ukuran huruf utama dinaikkan untuk pelanggan yang butuh huruf besar, seluruh jarak dan judul ikut menyesuaikan rapi.',
      bullets: [
        'px: tetap dan presisi untuk border (1px), radius sudut (6px–8px), dan garis pemisah tipis.',
        'rem: relatif terhadap font-size elemen <html> (bawaan 16px); pilihan utama untuk font-size, padding, dan margin.',
        'em: relatif terhadap font-size induk/elemen sendiri; rawan efek berlipat jika dipakai bersarang untuk font-size.',
        '%: relatif terhadap ukuran elemen induk (misal width: 100% atau max-width: 100% untuk gambar).',
        'vw / vh / dvh: relatif terhadap ukuran layar browser; pilih min-height: 100dvh untuk layar penuh ponsel.',
      ],
      table: {
        caption: 'Tabel 3.3 — Panduan Pemilihan Unit CSS Dasar',
        headers: ['Unit', 'Acuan Perhitungan', 'Kapan Dipakai di Proyek Nyata'],
        rows: [
          ['px', 'Absolut (piksel CSS)', 'Garis border tipis (1px), radius sudut (6px), ikon tetap.'],
          ['rem', 'Ukuran font root (<html> = 16px)', 'Ukuran font (0.875rem = 14px), padding, margin, dan lebar container agar menghormati zoom pengguna.'],
          ['em', 'Ukuran font induk / elemen sendiri', 'Padding lokal pada tombol atau badge yang ingin ikut membesar mengikuti ukuran hurufnya sendiri.'],
          ['%', 'Ukuran elemen induk', 'Lebar fleksibel, gambar agar tidak meluber (max-width: 100%).'],
          ['vw / vh', 'Lebar / tinggi layar viewport', 'Elemen latar atau lebar bagian tertentu mengikuti ukuran jendela browser.'],
          ['dvh', 'Tinggi viewport dinamis ponsel', 'min-height: 100dvh agar tinggi halaman aman dari bilah alamat browser ponsel.'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kombinasi Unit px, rem, %, dan dvh',
        language: 'css',
        caption:
          'Setiap unit dipakai sesuai peran terbaiknya, bukan sekadar asal menulis px di semua baris.',
        lines: [
          {
            code: 'body { min-height: 100dvh; font-size: 1rem; }',
            syntaxFocus: 'Unit dvh dan rem',
            explanation:
              'Tinggi minimal halaman setara 100% tinggi viewport dinamis layar; ukuran font dasar 1rem (bawaan 16px).',
            whyUsed:
              'Menjaga tampilan layar penuh tetap aman di ponsel dan menghormati pengaturan ukuran huruf browser.',
          },
          {
            code: '.wadah { width: 100%; max-width: 52rem; }',
            syntaxFocus: 'Gabungan % dan rem',
            explanation:
              'Lebar wadah mengikuti 100% layar yang tersedia, namun berhenti melebar pada batas 52rem (832px).',
            whyUsed:
              'Pada layar kecil tidak terpotong ke samping, pada layar lebar baris teks tidak terlalu panjang.',
          },
          {
            code: 'img { max-width: 100%; height: auto; }',
            syntaxFocus: 'max-width: 100% untuk gambar',
            explanation:
              'Membatasi gambar agar tidak pernah lebih lebar dari kotak induknya sambil menjaga perbandingan tinggi asli.',
            whyUsed:
              'Mencegah gambar merusak lebar halaman di layar sempit.',
          },
          {
            code: '.kartu-promo { padding: 1.25rem; border: 1px solid #CBD5E1; border-radius: 8px; }',
            syntaxFocus: 'padding rem + border/radius px',
            explanation:
              'Ruang dalam memakai 1.25rem (20px) agar proporsional dengan teks; garis tepi dan lengkung sudut memakai px tetap.',
            whyUsed:
              'Garis 1px tetap tajam tanpa ikut menebal berlebihan saat ukuran teks berubah.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m3-ex1',
          title: 'Hitung Nilai rem ke Piksel (Default 16px)',
          instruction:
            'Jika ukuran huruf bawaan <html> adalah 16px, ganti tanda ??? dengan hasil pikselnya (contoh: 16px).',
          difficulty: 1,
          starterCode:
            '// Acuan bawaan <html> = 16px\nconsole.log("0.875rem setara:", "???");\nconsole.log("1.5rem setara:", "???");\nconsole.log("2rem setara:", "???");\n',
          expectedOutput: [
            '0.875rem setara: 14px',
            '1.5rem setara: 24px',
            '2rem setara: 32px',
          ],
          hints: [
            'Kalikan nilai rem dengan 16: contohnya 1.5 x 16 = 24.',
            'Jangan lupa tambahkan akhiran px tanpa spasi.',
          ],
          solution:
            'console.log("0.875rem setara:", "14px");\nconsole.log("1.5rem setara:", "24px");\nconsole.log("2rem setara:", "32px");',
        },
        {
          id: 'f03-m3-ex2',
          title: 'Pilih Unit CSS yang Paling Sesuai',
          instruction:
            'Ganti tanda ??? dengan px, %, rem, atau dvh sesuai kebutuhan desain.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan unit CSS yang paling tepat\nconsole.log("Garis border tipis 1 satuan tetap:", "???");\nconsole.log("Gambar agar tidak melebihi lebar induk:", "???");\nconsole.log("Ukuran huruf yang menghormati zoom browser:", "???");\nconsole.log("Tinggi layar penuh aman dari bar browser ponsel:", "???");\n',
          expectedOutput: [
            'Garis border tipis 1 satuan tetap: px',
            'Gambar agar tidak melebihi lebar induk: %',
            'Ukuran huruf yang menghormati zoom browser: rem',
            'Tinggi layar penuh aman dari bar browser ponsel: dvh',
          ],
          hints: [
            'Detail tetap seperti garis 1px memakai px, dan lebar relatif terhadap induk memakai %.',
            'Ukuran huruf standar memakai rem, sedangkan layar penuh ponsel memakai dvh.',
          ],
          solution:
            'console.log("Garis border tipis 1 satuan tetap:", "px");\nconsole.log("Gambar agar tidak melebihi lebar induk:", "%");\nconsole.log("Ukuran huruf yang menghormati zoom browser:", "rem");\nconsole.log("Tinggi layar penuh aman dari bar browser ponsel:", "dvh");',
        },
        {
          id: 'f03-m3-ex3',
          title: 'Bedakan Acuan rem dan em',
          instruction:
            'Ganti tanda ??? dengan root atau induk.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan acuan perhitungan masing-masing unit\nconsole.log("Unit rem mengacu pada font-size elemen:", "???");\nconsole.log("Unit em untuk font-size mengacu pada font-size elemen:", "???");\n',
          expectedOutput: [
            'Unit rem mengacu pada font-size elemen: root',
            'Unit em untuk font-size mengacu pada font-size elemen: induk',
          ],
          hints: [
            'Huruf r pada rem berarti root (elemen <html> paling atas).',
            'Unit em pada font-size membaca ukuran huruf dari elemen induk langsungnya.',
          ],
          solution:
            'console.log("Unit rem mengacu pada font-size elemen:", "root");\nconsole.log("Unit em untuk font-size mengacu pada font-size elemen:", "induk");',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai em bersarang sehingga teks membengkak tak terkendali',
          mistake:
            'Memberi ul { font-size: 1.25em; } pada daftar bersarang tiga tingkat sehingga huruf paling dalam membesar hampir dua kali lipat tanpa disadari.',
          industryFix:
            'Gunakan rem untuk mengatur font-size secara konsisten dari satu titik acuan <html>, dan simpan em untuk kebutuhan lokal seperti padding tombol.',
        },
        {
          title: 'Memaksa width: 900px pada elemen tanpa max-width',
          mistake:
            'Menulis .wadah { width: 900px; } sehingga di layar laptop kecil atau ponsel muncul geseran mendatar yang memotong teks.',
          industryFix:
            'Tulis width: 100%; max-width: 52rem; agar wadah mengecil rapi mengikuti layar sempit namun tetap terkendali di layar lebar.',
        },
      ],
    },
    {
      id: 'f03-m4',
      code: '03.4',
      title: 'Box Model: Content, Padding, Border, Margin & box-sizing',
      summary:
        'Setelah sub-modul ini kamu bisa membedah empat lapisan Box Model, memakai shorthand padding/margin, menerapkan box-sizing: border-box, memusatkan wadah dengan margin: 0 auto, serta membaca diagram Box Model di DevTools.',
      estimatedMinutes: 130,
      paragraphs: [
        'Di mata CSS, setiap elemen di halaman web adalah sebuah kotak persegi panjang yang tersusun atas empat lapisan dari dalam ke luar: Content (isi teks atau gambar), Padding (ruang bernapas di dalam garis tepi), Border (garis tepi kotak), dan Margin (jarak luar menuju elemen tetangga). Untuk mengisi jarak, CSS menyediakan penulisan ringkas (shorthand) mengikuti arah jarum jam: 1 nilai (semua sisi), 2 nilai (atas-bawah kiri-kanan), atau 4 nilai (atas kanan bawah kiri).',
        'Secara bawaan warisan tahun 1990-an, CSS memakai box-sizing: content-box. Artinya, jika kamu mengatur width: 320px, padding: 24px, dan border: 1px solid, lebar total kotak membengkak menjadi 320 + 24 + 24 + 1 + 1 = 370px! Satu baris aturan reset modern *, *::before, *::after { box-sizing: border-box; } membalik aturan ini: tanda bintang (*) adalah universal selector (memilih semua elemen di halaman), sedangkan ::before dan ::after adalah pseudo-element (bagian hiasan tambahan yang bisa dibuat CSS sebelum/sesudah isi elemen). Dengan border-box, width: 320px berarti lebar TOTAL kotak sudah termasuk padding dan border sehingga tidak lagi meluber keluar wadah. Catatan penting: margin TETAP berada di luar perhitungan width pada border-box, jadi width: 100% ditambah margin kiri-kanan masih bisa meluber jika tidak dihitung.',
        'Dua perilaku Box Model lain yang sering ditemui pemula adalah pemusatan kotak dan margin collapsing. Untuk menempatkan kotak berlebar terbatas (misal .wadah { max-width: 52rem; }) tepat di tengah layar, gunakan margin: 0 auto; (atas-bawah 0, kiri-kanan dibagi rata otomatis oleh browser). Selain itu, pada elemen blok yang bertumpuk vertikal, margin bawah kotak atas (20px) dan margin atas kotak bawah (16px) tidak dijumlahkan menjadi 36px, melainkan melebur mengambil nilai terbesarnya saja yaitu 20px (margin collapsing).',
        'Coba sendiri: buka halaman Toko Karsa di browser, tekan F12 (DevTools), pilih satu elemen <section> di tab Elements, lalu buka panel Computed di sampingnya. Di sana kamu akan melihat diagram kotak empat lapis berwarna yang menampilkan angka pasti margin, border, padding, dan content.',
      ],
      analogy:
        'Bayangkan sebuah bingkai foto di dinding Toko Karsa. Foto di dalamnya adalah Content; kertas tepi putih di dalam kayu bingkai adalah Padding; kayu bingkainya adalah Border; dan jarak dinding kosong menuju bingkai foto di sebelahnya adalah Margin.',
      bullets: [
        '4 lapisan dari dalam ke luar: Content -> Padding -> Border -> Margin.',
        'Urutan shorthand 4 nilai mengikuti arah jarum jam: Atas, Kanan, Bawah, Kiri.',
        'Selalu pasang *, *::before, *::after { box-sizing: border-box; } di bagian atas styles.css (ingat: margin tetap berada di luar perhitungan width).',
        'Pusatkan kotak blok berlebar tertentu secara mendatar memakai margin: 0 auto;.',
        'Margin vertikal antar-blok bersebelahan melebur mengambil nilai terbesar (margin collapsing).',
      ],
      table: {
        caption: 'Tabel 3.4 — Perbandingan Empat Lapisan Box Model & Shorthand',
        headers: ['Lapisan / Sifat', 'Posisi', 'Ikut Berwarna Latar?', 'Contoh Shorthand'],
        rows: [
          ['Content', 'Paling dalam (teks/gambar)', 'Ya', 'width: 320px; max-width: 100%;'],
          ['Padding', 'Antara content & border', 'Ya', 'padding: 1rem 1.5rem; (atas-bawah, kiri-kanan)'],
          ['Border', 'Garis tepi kotak', 'Sesuai warna border', 'border: 1px solid #CBD5E1;'],
          ['Margin', 'Di luar border (jarak tetangga)', 'Tidak (transparan)', 'margin: 0 auto 1.5rem; (atas, kiri-kanan, bawah)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Reset border-box & Wadah Kartu Toko Karsa',
        language: 'css',
        caption:
          'Pola fondasi Box Model yang dipakai di hampir semua proyek web modern.',
        lines: [
          {
            code: '*, *::before, *::after { box-sizing: border-box; }',
            syntaxFocus: 'Universal selector (*) & border-box',
            explanation:
              'Menerapkan perhitungan lebar border-box ke universal selector * (semua elemen HTML) serta pseudo-element ::before dan ::after (elemen hiasan tambahan yang dibuat CSS sebelum/sesudah isi elemen).',
            whyUsed:
              'Membuat width selalu sama dengan lebar total kotak termasuk padding dan border (namun ingat, margin tetap berada di luar perhitungan width).',
          },
          {
            code: '.wadah { max-width: 52rem; margin: 0 auto; padding: 0 1rem; }',
            syntaxFocus: 'Pemusatan kotak dengan margin: 0 auto',
            explanation:
              'Membatasi lebar isi maksimal 52rem, membaginya tepat di tengah layar, dan memberi napas 1rem di kiri-kanan.',
            whyUsed:
              'Teks tidak menempel langsung ke tepi layar ponsel maupun terlalu memanjang di monitor lebar.',
          },
          {
            code: '.kartu-toko { width: 320px; padding: 24px; border: 1px solid #D1D5DB; margin-bottom: 16px; }',
            syntaxFocus: '4 komponen Box Model sekaligus',
            explanation:
              'Karena border-box aktif, lebar total .kartu-toko tetap terkunci tepat 320px meski ditambah padding 24px dan border 1px.',
            whyUsed:
              'Menghilangkan kejutan kotak membengkak saat mengubah padding atau ketebalan garis.',
          },
          {
            code: '.btn-bayar { padding: 0.625rem 1.25rem; }',
            syntaxFocus: 'Shorthand padding 2 nilai',
            explanation:
              'Nilai pertama (0.625rem = 10px) untuk atas-bawah; nilai kedua (1.25rem = 20px) untuk kiri-kanan.',
            whyUsed:
              'Rasio lebar horizontal sekitar 2x vertikal membuat tombol terasa lega dan nyaman diklik.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m4-ex1',
          title: 'Hitung Lebar Total content-box vs border-box',
          instruction:
            'Sebuah kotak memiliki width: 320px dan padding: 24px di semua sisi (tanpa border). Ganti tanda ??? dengan lebar totalnya lengkap dengan satuan px (contoh format: 320px).',
          difficulty: 2,
          starterCode:
            '// Kotak punya width: 320px dan padding: 24px (kiri 24 + kanan 24)\nconsole.log("Lebar total pada box-sizing: content-box:", "???");\nconsole.log("Lebar total pada box-sizing: border-box:", "???");\n',
          expectedOutput: [
            'Lebar total pada box-sizing: content-box: 368px',
            'Lebar total pada box-sizing: border-box: 320px',
          ],
          hints: [
            'Pada content-box, padding kiri (24px) dan kanan (24px) ditambahkan ke 320px.',
            'Pada border-box, padding sudah termasuk di dalam 320px sehingga lebar total tidak berubah.',
          ],
          solution:
            'console.log("Lebar total pada box-sizing: content-box:", "368px");\nconsole.log("Lebar total pada box-sizing: border-box:", "320px");',
        },
        {
          id: 'f03-m4-ex2',
          title: 'Urutan Shorthand 4 Nilai Padding/Margin',
          instruction:
            'Pada aturan padding: 10px 20px 30px 40px;, sisi mana yang mendapat nilai tersebut? Ganti tanda ??? dengan angka piksel lengkap dengan satuan px (contoh format: 10px).',
          difficulty: 1,
          starterCode:
            '// Aturan: padding: 10px 20px 30px 40px;\nconsole.log("Sisi atas:", "???");\nconsole.log("Sisi kanan:", "???");\nconsole.log("Sisi bawah:", "???");\nconsole.log("Sisi kiri:", "???");\n',
          expectedOutput: [
            'Sisi atas: 10px',
            'Sisi kanan: 20px',
            'Sisi bawah: 30px',
            'Sisi kiri: 40px',
          ],
          hints: [
            'Urutan 4 nilai CSS berputar searah jarum jam dimulai dari atas.',
            'Atas -> Kanan -> Bawah -> Kiri.',
          ],
          solution:
            'console.log("Sisi atas:", "10px");\nconsole.log("Sisi kanan:", "20px");\nconsole.log("Sisi bawah:", "30px");\nconsole.log("Sisi kiri:", "40px");',
        },
        {
          id: 'f03-m4-ex3',
          title: 'Pahami Margin Collapsing Vertikal',
          instruction:
            'Kartu A memiliki margin-bottom: 24px dan Kartu B tepat di bawahnya memiliki margin-top: 16px. Ganti tanda ??? dengan jarak nyata (satuan px) dan properti pemusat kotak (dengan atau tanpa titik koma ; sama-sama diterima).',
          difficulty: 2,
          starterCode:
            '// Dua blok bertumpuk secara vertikal\nconsole.log("Jarak vertikal akibat margin collapsing:", "???");\nconsole.log("Cara memusatkan kotak max-width ke tengah layar:", "???");\n',
          expectedOutput: [
            'Jarak vertikal akibat margin collapsing: 24px',
            'Cara memusatkan kotak max-width ke tengah layar: margin: 0 auto',
          ],
          alternativeExpectedOutputs: [
            [
              'Jarak vertikal akibat margin collapsing: 24px',
              'Cara memusatkan kotak max-width ke tengah layar: margin: 0 auto;',
            ],
          ],
          hints: [
            'Margin vertikal yang bersentuhan mengambil nilai terbesar di antara keduanya (bukan dijumlahkan).',
            'Pemusatan mendatar memakai margin atas-bawah 0 dan kiri-kanan auto.',
          ],
          solution:
            'console.log("Jarak vertikal akibat margin collapsing:", "24px");\nconsole.log("Cara memusatkan kotak max-width ke tengah layar:", "margin: 0 auto");',
        },
      ],
      pitfalls: [
        {
          title: 'Menukar fungsi Padding dengan Margin',
          mistake:
            'Memberi margin: 16px pada tombol saat ingin memperbesar ruang klik di dalam warna latar tombol, padahal margin berada di luar garis tepi dan tidak ikut berwarna.',
          industryFix:
            'Gunakan padding untuk ruang di dalam latar/border kotak, dan margin untuk jarak antar-kotak di luar border.',
        },
        {
          title: 'Lupa memasang box-sizing: border-box di awal stylesheet',
          mistake:
            'Menulis kotak selebar 100% dengan padding: 16px di mode content-box sehingga sisi kanannya menonjol keluar layar dan memunculkan scrollbar mendatar.',
          industryFix:
            'Tambahkan *, *::before, *::after { box-sizing: border-box; } tepat di bagian paling atas file CSS.',
        },
      ],
    },
    {
      id: 'f03-m5',
      code: '03.5',
      title: 'Cascade, Specificity & Inheritance (Kenapa Style Tidak Berubah)',
      summary:
        'Setelah sub-modul ini kamu bisa melacak alasan sebuah aturan CSS tidak terlihat berubah di layar dengan membaca hukum Cascade, menghitung skor Specificity, dan membedakan properti yang diwariskan (Inheritance).',
      estimatedMinutes: 125,
      paragraphs: [
        'Hampir semua pemula pernah mengedit warna tombol di CSS, menekan simpan, lalu bingung karena warnanya tetap tidak berubah. Browser sebenarnya tidak pernah menebak secara acak—ia mengikuti mekanisme payung bernama Cascade (disertai perhitungan Specificity dan pewarisan Inheritance). Memahami cara kerjanya membuatmu bisa memperbaiki konflik gaya dalam hitungan detik langsung dari panel Styles DevTools.',
        'Cascade adalah algoritma penentu pemenang ketika beberapa aturan CSS menarget elemen yang sama. Urutan penentuannya berjenjang dari paling kuat ke paling lemah: (1) Origin dan !important, (2) Inline style, (3) Specificity (bobot kejelasan selector), lalu bila masih seri barulah (4) Urutan penulisan (Source Order — baris paling bawah di file CSS menang). Untuk memudahkan pemula, skor Specificity sering digambarkan empat angka (Inline, ID, Class/Pseudo-class/Atribut, Tag): inline style (1,0,0,0), ID #btn (0,1,0,0), class .btn atau pseudo-class seperti :hover (dibahas di 03.7) bernilai (0,0,1,0), dan tag button (0,0,0,1). Contoh gabungan nav a.aktif (artinya tag <a> yang memiliki class aktif di dalam <nav>) bernilai (0,0,1,2).',
        'Selain Cascade, pahami juga Inheritance (pewarisan). Beberapa properti teks seperti color, font-family, font-size, dan line-height otomatis diturunkan dari elemen induk (misal <body>) ke elemen di dalamnya. Sebaliknya, properti tata letak kotak seperti padding, border, margin, width, dan background-color TIDAK diwariskan agar setiap kotak di dalam kartu tidak mendadak ikut memiliki garis tepi dan jarak berlipat. Catatan kecil: elemen form seperti <button> dan <input> sering memiliki gaya bawaan browser sehingga terkadang perlu diberi font-family: inherit; agar seragam.',
        'Coba sendiri: di styles.css Toko Karsa, buat dua aturan warna untuk tombol yang sama—pertama .btn-utama { color: white; }, lalu di bawahnya .btn-utama { color: yellow; }. Buka DevTools tab Elements -> panel Styles untuk melihat aturan pertama tercoret karena kalah pada tahap urutan penulisan di dalam Cascade.',
      ],
      analogy:
        'Bayangkan lomba instruksi warna di Toko Karsa. Selector tag itu seperti pengumuman umum ("semua baju hijau"), class seperti aturan tim ("staf kasir baju biru"), ID seperti perintah khusus untuk satu nama ("Budi pakai putih"), dan inline style seperti stiker yang langsung ditempel di bajunya. Jika dua instruksi berasal dari tingkat yang sama, perintah yang diumumkan paling akhir (Cascade) yang berlaku.',
      bullets: [
        'Cascade adalah aturan payung penentu pemenang gaya: Origin/!important -> Inline -> Specificity -> Urutan penulisan (paling bawah menang).',
        'Urutan kekuatan Specificity: Inline (1,0,0,0) > ID (0,1,0,0) > Class/Pseudo-class (0,0,1,0) > Tag (0,0,0,1).',
        'Inheritance: properti teks (color, font-family, line-height) diwariskan; properti kotak (margin, padding, border) tidak.',
        'Hindari ID selector untuk styling dan hindari !important kecuali benar-benar darurat.',
        'Gunakan panel Styles DevTools untuk melihat aturan mana yang tercoret (kalah skor atau kalah urutan).',
      ],
      table: {
        caption: 'Tabel 3.5 — Cara Menghitung Skor Specificity CSS',
        headers: ['Contoh Selector', 'Inline', 'ID', 'Class / Pseudo', 'Tag', 'Skor Total'],
        rows: [
          ['p', '0', '0', '0', '1', '(0,0,0,1)'],
          ['.btn-utama', '0', '0', '1', '0', '(0,0,1,0)'],
          ['nav a.aktif', '0', '0', '1', '2', '(0,0,1,2)'],
          ['#katalog', '0', '1', '0', '0', '(0,1,0,0)'],
          ['style="color: red"', '1', '0', '0', '0', '(1,0,0,0)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Konflik Cascade, Specificity & Inheritance',
        language: 'css',
        caption:
          'Amati aturan mana yang menang dan properti mana yang diwariskan ke elemen anak.',
        lines: [
          {
            code: 'body { color: #1E293B; font-family: Arial, sans-serif; }',
            syntaxFocus: 'Inheritance properti teks',
            explanation:
              'Seluruh paragraf dan judul di dalam body otomatis mewarisi warna teks dan jenis huruf ini.',
            whyUsed:
              'Tidak perlu menuliskan ulang color dan font-family pada setiap elemen teks.',
          },
          {
            code: 'button { font-family: inherit; }',
            syntaxFocus: 'Kata kunci inherit',
            explanation:
              'Meminta tombol ikut mewarisi font-family dari elemen induknya alih-alih memakai font bawaan sistem.',
            whyUsed:
              'Menjaga tampilan huruf di tombol dan formulir tetap seragam dengan paragraf.',
          },
          {
            code: 'a { color: #0F2942; }',
            syntaxFocus: 'Specificity (0,0,0,1)',
            explanation:
              'Aturan dasar untuk semua tautan dengan bobot satu tag.',
            whyUsed:
              'Menjadi gaya bawaan yang mudah ditimpa oleh class khusus saat diperlukan.',
          },
          {
            code: '.nav-utama a { color: #FFFFFF; }',
            syntaxFocus: 'Specificity (0,0,1,1) menang atas (0,0,0,1)',
            explanation:
              'Memiliki satu class dan satu tag sehingga otomatis menang atas selector tag a saja.',
            whyUsed:
              'Teks tautan di header gelap tampil putih terang tanpa memerlukan !important.',
          },
          {
            code: '.btn-aksi { background-color: #0F2942; }',
            syntaxFocus: 'Aturan pertama (skor 0,0,1,0)',
            explanation:
              'Memberi warna biru tua awal pada tombol aksi.',
            whyUsed:
              'Bila ada aturan lain dengan skor sama di bawahnya, baris ini akan tertimpa.',
          },
          {
            code: '.btn-aksi { background-color: #1D4ED8; }',
            syntaxFocus: 'Cascade (baris lebih bawah menang)',
            explanation:
              'Karena skor Specificity-nya identik (0,0,1,0), browser memilih warna biru cerah yang ditulis lebih akhir.',
            whyUsed:
              'Urutan penulisan CSS yang terstruktur membantu perubahan gaya tetap bisa diprediksi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m5-ex1',
          title: 'Bandingkan Skor Specificity',
          instruction:
            'Ganti tanda ??? dengan selector yang memiliki skor Specificity lebih tinggi pada tiap pasangan.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan selector pemenang di tiap baris\nconsole.log("button vs .btn-utama:", "???");\nconsole.log(".kartu vs #katalog:", "???");\nconsole.log(".nav a vs nav .nav-item a:", "???");\n',
          expectedOutput: [
            'button vs .btn-utama: .btn-utama',
            '.kartu vs #katalog: #katalog',
            '.nav a vs nav .nav-item a: nav .nav-item a',
          ],
          hints: [
            'Skor: ID (0,1,0,0) > Class (0,0,1,0) > Tag (0,0,0,1).',
            'Pada pasangan ketiga, .nav a bernilai (0,0,1,1) sedangkan nav .nav-item a bernilai (0,0,1,2).',
          ],
          solution:
            'console.log("button vs .btn-utama:", ".btn-utama");\nconsole.log(".kartu vs #katalog:", "#katalog");\nconsole.log(".nav a vs nav .nav-item a:", "nav .nav-item a");',
        },
        {
          id: 'f03-m5-ex2',
          title: 'Bedakan Properti yang Diwariskan vs Tidak',
          instruction:
            'Ganti tanda ??? dengan ya atau tidak (apakah properti tersebut otomatis diwariskan oleh elemen anak?).',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan ya atau tidak\nconsole.log("color diwariskan:", "???");\nconsole.log("font-family diwariskan:", "???");\nconsole.log("padding diwariskan:", "???");\nconsole.log("border diwariskan:", "???");\n',
          expectedOutput: [
            'color diwariskan: ya',
            'font-family diwariskan: ya',
            'padding diwariskan: tidak',
            'border diwariskan: tidak',
          ],
          hints: [
            'Properti terkait tipografi teks biasanya diwariskan ke elemen di dalamnya.',
            'Properti ukuran dan batas kotak (padding, border, margin) tidak diwariskan.',
          ],
          solution:
            'console.log("color diwariskan:", "ya");\nconsole.log("font-family diwariskan:", "ya");\nconsole.log("padding diwariskan:", "tidak");\nconsole.log("border diwariskan:", "tidak");',
        },
        {
          id: 'f03-m5-ex3',
          title: 'Terapkan Hukum Cascade & Praktik Aman',
          instruction:
            'Ganti tanda ??? dengan bawah atau hindari.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan jawaban paling tepat\nconsole.log("Jika dua aturan berskor sama, yang menang berada di baris paling:", "???");\nconsole.log("Kebiasaan menumpuk !important sebaiknya:", "???");\n',
          expectedOutput: [
            'Jika dua aturan berskor sama, yang menang berada di baris paling: bawah',
            'Kebiasaan menumpuk !important sebaiknya: hindari',
          ],
          hints: [
            'Prinsip Cascade membuat aturan yang ditulis belakangan (lebih bawah) menimpa aturan di atasnya.',
            '!important merusak alur prediksi CSS sehingga sebaiknya dihindari.',
          ],
          solution:
            'console.log("Jika dua aturan berskor sama, yang menang berada di baris paling:", "bawah");\nconsole.log("Kebiasaan menumpuk !important sebaiknya:", "hindari");',
        },
      ],
      pitfalls: [
        {
          title: 'Menambahkan !important saat style tidak berubah',
          mistake:
            'Langsung menulis color: red !important; setiap kali gaya tidak berubah, hingga akhirnya seluruh file CSS penuh !important dan saling mengunci.',
          industryFix:
            'Cek panel Styles di DevTools untuk melihat aturan mana yang menang, lalu rapikan urutan Cascade atau samakan skor selector berbasis class.',
        },
        {
          title: 'Memakai selector ID untuk menata gaya kartu',
          mistake:
            'Menulis #katalog .judul { color: navy; } sehingga saat ingin menimpa warna satu kartu memakai .judul-promo, warnanya menolak berubah karena kalah bobot ID.',
          industryFix:
            'Gunakan class tunggal yang konsisten (seperti .judul-katalog dan .judul-promo) agar skor Specificity tetap datar dan mudah dikelola.',
        },
      ],
    },
    {
      id: 'f03-m6',
      code: '03.6',
      title: 'Display & Position (block, inline, inline-block, position & z-index)',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan sifat display (block, inline, inline-block, none) serta menempatkan elemen secara presisi dengan position (static, relative, absolute, fixed, sticky) dan z-index.',
      estimatedMinutes: 120,
      paragraphs: [
        'Setiap elemen HTML memiliki sifat bawaan tentang cara menempati baris halaman. Elemen block (seperti <div>, <p>, <section>, <h1>) selalu memulai baris baru dan membentang memenuhi lebar wadahnya, serta bebas diberi width, height, padding, dan margin. Elemen inline (seperti <span>, <a>, <strong>) mengalir menyamping mengikuti teks, namun mengabaikan width, height, serta margin atas-bawah. Jika kamu butuh elemen yang tetap berjajar menyamping tetapi tetap mau diatur lebar, tinggi, dan padding atas-bawahnya—seperti tautan tombol navigasi—gunakan display: inline-block;.',
        'Untuk menyembunyikan elemen, ada dua cara yang berbeda: display: none; mencabut elemen sepenuhnya sehingga ruangnya hilang dan tidak lagi terbaca di tata letak, sedangkan visibility: hidden; hanya membuat elemen tak terlihat namun ruang kosongnya tetap dipertahankan.',
        'Berikutnya adalah properti position untuk mengatur posisi khusus di luar alur biasa. Nilai bawaan semua elemen adalah static. Nilai relative membiarkan elemen tetap berada di alur normal tetapi bisa digeser sedikit dan—yang paling penting—menjadi patokan jangkar bagi elemen anak ber-position: absolute. Nilai absolute melepas elemen dari alur normal dan menempelkannya relatif terhadap leluhur non-static terdekat (contohnya menaruh lencana "Promo" di pojok kanan atas kartu produk). Nilai fixed menempel permanen pada layar browser meski halaman digulir. Nilai sticky berjalan normal dulu lalu ikut menempel saat digulir menyentuh batas (misal top: 0) hingga kotak induknya habis—dan hati-hati, sticky akan gagal menempel jika ada elemen induk/leluhur yang memakai overflow: hidden (atau auto/scroll). Jika beberapa elemen saling bertumpuk, properti z-index menentukan siapa yang tampil paling depan (angka lebih besar di atas); pada tata letak dasar saat ini, z-index aktif pada elemen ber-position non-static (nanti di Fase 04, item Flexbox dan Grid juga bisa memakai z-index walau position-nya static). Perlu diingat juga bahwa tiap lapisan ber-z-index tertentu membentuk kelompok tumpukan (stacking context) sehingga elemen anak tidak bisa menembus tumpukan di luar induknya.',
        'Coba sendiri: pada halaman Toko Karsa, pasang position: sticky; top: 0; z-index: 10; pada <header> dan gulir halaman ke bawah untuk melihat header tetap menempel di atas. Coba juga buat label kecil .badge-promo dengan position: absolute di dalam kartu ber-position: relative.',
      ],
      analogy:
        'Bayangkan papan pengumuman Toko Karsa. Elemen block itu seperti poster lebar yang selalu minta satu baris sendiri; elemen inline seperti spidol sorot di tengah kalimat; inline-block seperti stiker kartu harga yang berjejer rapi tetapi tetap punya tinggi dan bantalan. Sedangkan position: sticky mirip tab pembatas buku yang ikut menempel di tepi atas saat kamu menggulir halaman.',
      bullets: [
        'block: mulai baris baru, width/height/padding/margin penuh (contoh: p, section, h1).',
        'inline: mengalir dalam baris teks, mengabaikan width/height dan margin vertikal (contoh: span, a).',
        'inline-block: tetap berjajar mendatar namun mendukung width, height, padding, dan margin penuh.',
        'position: relative pada induk menjadi jangkar koordinat bagi position: absolute pada anak.',
        'position: sticky butuh offset (seperti top: 0) dan gagal bila leluhurnya memakai overflow: hidden; pada tata letak dasar, z-index aktif pada elemen ber-position non-static (di Fase 04, item Flexbox dan Grid juga mendukungnya).',
      ],
      table: {
        caption: 'Tabel 3.6 — Nilai Dasar Properti position di CSS',
        headers: ['Nilai position', 'Tetap di Alur Normal?', 'Acuan Koordinat (top/right/left)', 'Contoh Penggunaan'],
        rows: [
          ['static', 'Ya (bawaan)', 'Tidak merespons top/left/z-index', 'Paragraf dan kartu biasa'],
          ['relative', 'Ya', 'Posisi normalnya sendiri', 'Jangkar wadah kartu untuk badge absolute'],
          ['absolute', 'Tidak (lepas alur)', 'Leluhur non-static terdekat', 'Lencana "Promo" di pojok kartu produk'],
          ['fixed', 'Tidak (lepas alur)', 'Layar browser (viewport)', 'Tombol bantuan melayang di pojok layar'],
          ['sticky', 'Ya hingga batas scroll', 'Area scroll saat mencapai top/bottom', 'Header navigasi menempel saat digulir'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Header Sticky, Nav inline-block & Badge Promo',
        language: 'css',
        caption:
          'Pola display dan position klasik yang sering dipakai sebelum mempelajari tata letak lanjutan.',
        lines: [
          {
            code: '.header-toko { position: sticky; top: 0; z-index: 10; background-color: #0F2942; }',
            syntaxFocus: 'position: sticky + top + z-index',
            explanation:
              'Header tetap berada di bagian atas layar ketika halaman digulir melewati batas top: 0 dan tampil di depan elemen ber-z-index lebih rendah.',
            whyUsed:
              'Navigasi tetap mudah dijangkau tanpa menutup bagian awal konten.',
          },
          {
            code: '.nav-utama a { display: inline-block; padding: 0.4rem 0.75rem; }',
            syntaxFocus: 'display: inline-block',
            explanation:
              'Membuat tautan menu tetap berjajar satu baris sekaligus menghormati padding atas-bawah secara utuh.',
            whyUsed:
              'Area klik tautan menjadi lebih besar dan nyaman di layar sentuh maupun mouse.',
          },
          {
            code: '.kartu-promo { position: relative; padding: 1.25rem; }',
            syntaxFocus: 'position: relative sebagai jangkar',
            explanation:
              'Kartu tetap berada rapi di urutan dokumen namun menjadi titik acuan koordinat bagi anak ber-position: absolute.',
            whyUsed:
              'Mencegah lencana promo melayang keluar ke pojok layar browser.',
          },
          {
            code: '.badge-promo { position: absolute; top: 0.75rem; right: 0.75rem; z-index: 2; }',
            syntaxFocus: 'position: absolute + offset top/right',
            explanation:
              'Menempatkan label kecil tepat 0.75rem dari tepi atas dan kanan .kartu-promo.',
            whyUsed:
              'Membuat penanda visual "Promo" menempel presisi di sudut kartu.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m6-ex1',
          title: 'Bedakan block, inline, dan inline-block',
          instruction:
            'Ganti tanda ??? dengan block, inline, atau inline-block.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? sesuai perilaku display CSS\nconsole.log("Mulai baris baru dan selebar wadah:", "???");\nconsole.log("Mengalir dalam teks, abaikan width/height:", "???");\nconsole.log("Tetap sebaris tetapi terima padding & width penuh:", "???");\n',
          expectedOutput: [
            'Mulai baris baru dan selebar wadah: block',
            'Mengalir dalam teks, abaikan width/height: inline',
            'Tetap sebaris tetapi terima padding & width penuh: inline-block',
          ],
          hints: [
            'Paragraf dan section bersifat block, sedangkan span dan a secara bawaan bersifat inline.',
            'Gabungan keduanya untuk tombol navigasi berjajar adalah inline-block.',
          ],
          solution:
            'console.log("Mulai baris baru dan selebar wadah:", "block");\nconsole.log("Mengalir dalam teks, abaikan width/height:", "inline");\nconsole.log("Tetap sebaris tetapi terima padding & width penuh:", "inline-block");',
        },
        {
          id: 'f03-m6-ex2',
          title: 'Pilih Nilai position yang Tepat',
          instruction:
            'Ganti tanda ??? dengan relative, absolute, fixed, atau sticky.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai peran posisi\nconsole.log("Jangkar kartu bagi anak yang menempel di pojok:", "???");\nconsole.log("Badge di pojok atas mengikuti kartu induknya:", "???");\nconsole.log("Header yang normal dulu lalu menempel saat scroll:", "???");\nconsole.log("Tombol melayang tetap di layar browser:", "???");\n',
          expectedOutput: [
            'Jangkar kartu bagi anak yang menempel di pojok: relative',
            'Badge di pojok atas mengikuti kartu induknya: absolute',
            'Header yang normal dulu lalu menempel saat scroll: sticky',
            'Tombol melayang tetap di layar browser: fixed',
          ],
          hints: [
            'Induk memakai relative agar anak ber-position absolute tidak lari ke tepi browser.',
            'Header menempel saat digulir memakai sticky; elemen yang menempel permanen ke layar memakai fixed.',
          ],
          solution:
            'console.log("Jangkar kartu bagi anak yang menempel di pojok:", "relative");\nconsole.log("Badge di pojok atas mengikuti kartu induknya:", "absolute");\nconsole.log("Header yang normal dulu lalu menempel saat scroll:", "sticky");\nconsole.log("Tombol melayang tetap di layar browser:", "fixed");',
        },
        {
          id: 'f03-m6-ex3',
          title: 'Pahami z-index & display: none',
          instruction:
            'Ganti tanda ??? dengan depan atau hilang.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai perilaku CSS\nconsole.log("z-index: 20 dibanding z-index: 5 tampil lebih di:", "???");\nconsole.log("Ruang elemen yang memakai display: none menjadi:", "???");\n',
          expectedOutput: [
            'z-index: 20 dibanding z-index: 5 tampil lebih di: depan',
            'Ruang elemen yang memakai display: none menjadi: hilang',
          ],
          hints: [
            'Semakin besar angka z-index, semakin dekat elemen ke arah mata pengunjung (di depan).',
            'Berbeda dengan visibility: hidden, display: none ikut menghapus ruang kosongnya.',
          ],
          solution:
            'console.log("z-index: 20 dibanding z-index: 5 tampil lebih di:", "depan");\nconsole.log("Ruang elemen yang memakai display: none menjadi:", "hilang");',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai position: absolute tanpa position: relative di induk',
          mistake:
            'Memberi .badge-promo { position: absolute; top: 0; right: 0; } tetapi lupa memberi position: relative pada .kartu-promo sehingga badge meloncat ke pojok kanan atas seluruh halaman.',
          industryFix:
            'Selalu jadikan kartu pembungkus sebagai jangkar dengan menambahkan position: relative;.',
        },
        {
          title: 'Memakai position: sticky tanpa menulis offset top',
          mistake:
            'Hanya menulis .header-toko { position: sticky; } tanpa top: 0; sehingga header sama sekali tidak mau menempel saat halaman digulir.',
          industryFix:
            'Selalu sertakan minimal satu batas posisi seperti top: 0; dan pastikan ada ruang tinggi untuk scroll di halaman.',
        },
      ],
    },
    {
      id: 'f03-m7',
      code: '03.7',
      title: 'Interaksi Visual: Pseudo-class, Transition & CSS Variables',
      summary:
        'Setelah sub-modul ini kamu bisa menghidupkan tombol dan tautan dengan pseudo-class (:hover, :focus-visible, :active), menambahkan transition yang halus, serta menyimpan token warna di CSS Variables (:root).',
      estimatedMinutes: 115,
      paragraphs: [
        'Halaman web terasa responsif dan hidup ketika tombol memberi umpan balik saat disentuh mouse atau keyboard. CSS menyediakan pseudo-class untuk kondisi tersebut: :hover (saat kursor melayang di atas elemen), :active (saat tombol sedang ditekan), :focus (saat elemen menerima fokus), dan :focus-visible (menampilkan cincin fokus jelas saat pengguna bernavigasi memakai tombol Tab di keyboard—serta saat mengklik kolom input—tanpa memunculkan kotak fokus mengganggu saat mengklik tombol dengan mouse). Untuk cincin fokus ini kita memakai outline (garis luar yang tidak menambah atau menggeser ukuran Box Model).',
        'Perubahan warna saat :hover akan terasa lebih halus dengan properti transition. Tuliskan secara spesifik properti apa yang bertransisi, durasi (dalam ms = milidetik, contoh 180ms = 0,18 detik), dan pola kecepatannya—misalnya transition: background-color 180ms ease, border-color 180ms ease; pada selector dasar tombol (bukan di :hover, agar animasi halus saat kursor masuk maupun keluar). Hindari kebiasaan menulis transition: all 0.3s; karena dapat memicu perubahan tak diinginkan dan lebih berat bagi browser (selain itu, transition juga tidak dapat menganimasikan properti diskrit seperti display: none ke block). Lengkapi juga estetika kartu memakai border-radius (sudut membulat) dan box-shadow tipis (format: geser-x geser-y kabur warna).',
        'Terakhir, kelola warna dan radius yang sering dipakai menggunakan CSS Custom Properties (CSS Variables). Definisikan variabel di dalam selector :root (yang menarget elemen <html> paling atas; nilainya otomatis diwariskan ke seluruh elemen turunan) memakai awalan dua tanda hubung (--warna-utama: #0F2942;), lalu panggil nilainya di mana saja dengan fungsi var(--warna-utama) — kamu juga bisa memberi nilai cadangan seperti var(--warna-utama, #0F2942). Saat suatu hari warna identitas Toko Karsa ingin diganti, kamu cukup mengubah satu baris di :root dan seluruh tombol, header, serta cincin fokus ikut berubah serentak.',
        'Coba sendiri: pindahkan semua kode warna Toko Karsa ke blok :root di bagian atas styles.css, tambahkan transition pada selector dasar .btn-utama (BUKAN di .btn-utama:hover agar animasi tetap halus saat kursor keluar), lalu uji navigasi memakai tombol Tab di keyboard untuk melihat garis fokus :focus-visible bekerja.',
      ],
      analogy:
        'CSS Variables di :root itu seperti gudang cat pusat Toko Karsa. Setiap tombol dan papan nama mengambil warna dari kaleng berlabel "Cat Utama" (var(--warna-utama)). Kalau pemilik toko memutuskan mengganti tema warna, cukup mengganti isi kaleng di gudang sekali saja tanpa mengecat ulang catatan di ratusan baris kode.',
      bullets: [
        'Pseudo-class utama: :hover (sorot mouse), :active (saat ditekan), dan :focus-visible (fokus keyboard yang rapi).',
        'Selalu sebutkan properti spesifik pada transition (misal background-color 180ms ease), hindari transition: all.',
        'Tambahkan border-radius dan box-shadow ringan secukupnya untuk memberi kedalaman yang tenang.',
        'Simpan token desain global di :root dengan awalan --nama dan panggil memakai var(--nama).',
        'Jangan menghapus outline fokus begitu saja tanpa menggantinya dengan :focus-visible yang jelas.',
      ],
      table: {
        caption: 'Tabel 3.7 — Pseudo-class, Interaksi Visual & CSS Variables',
        headers: ['Fitur CSS', 'Contoh Kode', 'Manfaat Utama'],
        rows: [
          [':hover', '.btn-utama:hover { background-color: #1A3F63; }', 'Umpan balik warna saat mouse berada di atas tombol'],
          [':active', '.btn-utama:active { background-color: #0B1F33; }', 'Umpan balik visual sesaat tombol ditekan'],
          [':focus-visible', '.btn-utama:focus-visible { outline: 2px solid #0F2942; }', 'Penanda fokus jelas bagi pengguna keyboard (Tab)'],
          ['transition', 'transition: background-color 180ms ease;', 'Perubahan warna halus dan terkendali tanpa transition: all'],
          ['border-radius & box-shadow', 'border-radius: 8px; box-shadow: 0 2px 6px rgba(15,41,66,0.06);', 'Sudut lembut dan bayangan kartu yang tenang'],
          [':root & var()', ':root { --warna-utama: #0F2942; }', 'Satu sumber kebenaran warna/ukuran di seluruh stylesheet'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Token :root, Hover, Focus-Visible & Transition',
        language: 'css',
        caption:
          'Pola tombol aksesibel Toko Karsa yang rapi, halus, dan mudah diubah temanya.',
        lines: [
          {
            code: ':root { --navy: #0F2942; --navy-hover: #1B4268; --hairline: #E2E8F0; }',
            syntaxFocus: 'Pseudo-class :root & CSS Custom Properties (--nama)',
            explanation:
              'Menyimpan tiga token warna global di elemen akar <html> sehingga bisa dipakai oleh seluruh halaman.',
            whyUsed:
              'Perubahan warna merek cukup dilakukan satu kali di blok :root.',
          },
          {
            code: '.btn-utama { padding: 0.625rem 1.25rem; background-color: var(--navy); color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }',
            syntaxFocus: 'Fungsi var() & transition spesifik',
            explanation:
              'Memakai var(--navy) untuk latar tombol, membulatkan sudut 6px, dan menganimasikan perubahan background-color selama 180ms.',
            whyUsed:
              'Hanya menganimasikan properti yang memang berubah agar halus dan ringan.',
          },
          {
            code: '.btn-utama:hover { background-color: var(--navy-hover); }',
            syntaxFocus: 'Pseudo-class :hover',
            explanation:
              'Mengubah warna latar tombol menjadi lebih terang saat kursor diarahkan ke atasnya.',
            whyUsed:
              'Memberi isyarat jelas kepada pengunjung bahwa elemen tersebut dapat diklik.',
          },
          {
            code: '.btn-utama:focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }',
            syntaxFocus: 'Pseudo-class :focus-visible & outline-offset',
            explanation:
              'Menampilkan cincin fokus berjarak 2px di luar tombol khusus ketika pengguna berpindah dengan keyboard (Tab).',
            whyUsed:
              'Menjaga standar aksesibilitas tanpa mengganggu tampilan klik mouse.',
          },
        ],
      },
      exercises: [
        {
          id: 'f03-m7-ex1',
          title: 'Tulis Deklarasi & Pemanggilan CSS Variable',
          instruction:
            'Ganti tanda ??? dengan penulisan selector akar, definisi variabel, dan pemanggilan variabel CSS yang benar.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan sintaks CSS Variables yang tepat\nconsole.log("Selector akar untuk menyimpan variabel global:", "???");\nconsole.log("Awalan wajib nama variabel CSS:", "???");\nconsole.log("Cara memanggil variabel --navy:", "???");\n',
          expectedOutput: [
            'Selector akar untuk menyimpan variabel global: :root',
            'Awalan wajib nama variabel CSS: --',
            'Cara memanggil variabel --navy: var(--navy)',
          ],
          hints: [
            'Variabel global biasanya ditaruh di pseudo-class :root.',
            'Nama variabel wajib diawali dua tanda hubung (--), dan dipanggil memakai fungsi var(...).',
          ],
          solution:
            'console.log("Selector akar untuk menyimpan variabel global:", ":root");\nconsole.log("Awalan wajib nama variabel CSS:", "--");\nconsole.log("Cara memanggil variabel --navy:", "var(--navy)");',
        },
        {
          id: 'f03-m7-ex2',
          title: 'Pilih Pseudo-class Interaksi yang Tepat',
          instruction:
            'Ganti tanda ??? dengan :hover, :active, atau :focus-visible.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? sesuai kondisi interaksi tombol\nconsole.log("Saat kursor mouse melayang di atas tombol:", "???");\nconsole.log("Saat tombol sedang ditekan:", "???");\nconsole.log("Cincin fokus rapi khusus navigasi keyboard Tab:", "???");\n',
          expectedOutput: [
            'Saat kursor mouse melayang di atas tombol: :hover',
            'Saat tombol sedang ditekan: :active',
            'Cincin fokus rapi khusus navigasi keyboard Tab: :focus-visible',
          ],
          hints: [
            'Sorot mouse memakai :hover, sedang ditekan memakai :active.',
            'Fokus keyboard yang tidak mengganggu klik mouse memakai :focus-visible.',
          ],
          solution:
            'console.log("Saat kursor mouse melayang di atas tombol:", ":hover");\nconsole.log("Saat tombol sedang ditekan:", ":active");\nconsole.log("Cincin fokus rapi khusus navigasi keyboard Tab:", ":focus-visible");',
        },
        {
          id: 'f03-m7-ex3',
          title: 'Hindari transition: all',
          instruction:
            'Ganti tanda ??? dengan spesifik atau hindari.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan prinsip penulisan transition yang baik\nconsole.log("Nilai transition: all 0.3s sebaiknya:", "???");\nconsole.log("Lebih baik sebutkan properti yang berubah secara:", "???");\n',
          expectedOutput: [
            'Nilai transition: all 0.3s sebaiknya: hindari',
            'Lebih baik sebutkan properti yang berubah secara: spesifik',
          ],
          hints: [
            'Menulis all membuat seluruh properti ikut beranimasi tanpa kontrol.',
            'Contoh penulisan yang lebih sehat: transition: background-color 180ms ease;.',
          ],
          solution:
            'console.log("Nilai transition: all 0.3s sebaiknya:", "hindari");\nconsole.log("Lebih baik sebutkan properti yang berubah secara:", "spesifik");',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis outline: none; tanpa pengganti :focus-visible',
          mistake:
            'Menghapus garis fokus tombol dengan outline: none; demi alasan estetika sehingga pengguna keyboard kehilangan jejak tombol mana yang sedang aktif.',
          industryFix:
            'Biarkan indikator fokus tetap terlihat jelas dengan :focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }.',
        },
        {
          title: 'Salah ketik nama variabel CSS (peka huruf besar-kecil)',
          mistake:
            'Mendefinisikan --warna-utama di :root namun memanggil var(--Warna-Utama) atau var(warna-utama) tanpa dua tanda hubung.',
          industryFix:
            'Selalu gunakan huruf kecil dan tanda hubung (contoh: --warna-utama), serta sertakan -- di dalam fungsi var(--warna-utama).',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Fondasi CSS Halaman Toko Karsa',
    fileName: 'gaya-tokokarsa.css',
    language: 'css',
    context:
      'Isi 6 bagian kosong pada potongan file gaya-tokokarsa.css berikut: wadah variabel global, perhitungan Box Model modern, header menempel saat scroll, tautan navigasi sebaris ber-padding, pemanggilan variabel warna, dan pseudo-class fokus keyboard.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' { --warna-utama: #0F2942; --teks: #1E293B; }' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '*, *::before, *::after { box-sizing: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '; }' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '.header-toko { position: ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '; top: 0; z-index: 10; }' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '.nav-utama a { display: ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '; padding: 0.4rem 0.75rem; }' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '.btn-utama { background-color: ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '; color: #FFFFFF; }' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '.btn-utama' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' { outline: 2px solid var(--warna-utama); outline-offset: 2px; }' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'selector',
        acceptedAnswers: [':root'],
        hint: 'Pseudo-class pembungkus elemen akar untuk menyimpan CSS Variables global.',
        widthCh: 10,
      },
      b2: {
        id: 'b2',
        placeholder: 'nilai',
        acceptedAnswers: ['border-box'],
        hint: 'Nilai box-sizing agar width sudah menghitung padding dan border.',
        widthCh: 12,
      },
      b3: {
        id: 'b3',
        placeholder: 'posisi',
        acceptedAnswers: ['sticky'],
        hint: 'Nilai position yang normal dulu lalu menempel di top: 0 saat halaman digulir.',
        widthCh: 9,
      },
      b4: {
        id: 'b4',
        placeholder: 'display',
        acceptedAnswers: ['inline-block'],
        hint: 'Nilai display agar tautan tetap sebaris namun menerima padding atas-bawah penuh.',
        widthCh: 14,
      },
      b5: {
        id: 'b5',
        placeholder: 'pemanggilan',
        acceptedAnswers: ['var(--warna-utama)'],
        hint: 'Fungsi CSS untuk memanggil variabel --warna-utama dari :root.',
        widthCh: 20,
      },
      b6: {
        id: 'b6',
        placeholder: ':pseudo-class',
        acceptedAnswers: [':focus-visible', 'focus-visible'],
        hint: 'Pseudo-class diawali titik dua (:) untuk menampilkan cincin fokus khusus pengguna keyboard Tab.',
        widthCh: 16,
      },
    },
    expectedOutput: [
      'Token warna global didefinisikan pada :root dan dipanggil memakai var(--warna-utama).',
      'Reset box-sizing: border-box menjaga perhitungan lebar kotak tetap akurat.',
      'Header sticky, tautan inline-block, dan tombol :focus-visible aktif dengan rapi.',
    ],
  },
  scratchMission: {
    title: 'Tulis Stylesheet CSS Eksternal Toko Karsa dari Nol',
    milestoneName: 'Milestone 03 · Gaya CSS Eksternal Halaman Toko Karsa',
    scenario:
      'Susun file styles.css yang rapi untuk memberi gaya pada halaman HTML statis Toko Karsa dari Fase 02, lengkap dengan variabel warna di :root, reset border-box, tipografi nyaman dibaca, wadah tengah berlebar terbatas, header sticky, transisi halus, dan cincin fokus keyboard.',
    fileName: 'styles.css',
    requirements: [
      'Definisikan variabel warna global di dalam blok :root.',
      'Terapkan reset *, *::before, *::after { box-sizing: border-box; }.',
      'Atur tipografi dasar body memakai line-height tanpa satuan dan panggil variabel via var(--...).',
      'Batasi lebar konten utama dengan max-width dan pusatkan memakai margin: 0 auto.',
      'Gunakan position: sticky pada header agar navigasi tetap terjangkau saat halaman digulir.',
      'Berikan transition terarah pada tombol serta indikator :focus-visible untuk aksesibilitas keyboard.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Token :root & Reset border-box',
        instruction:
          'Mulai stylesheet dengan mendefinisikan variabel warna di blok akar, diikuti aturan reset perhitungan ukuran kotak ke seluruh elemen.',
        whyItMatters:
          'Satu sumber warna terpusat dan perhitungan border-box mencegah kejutan lebar kotak maupun kode warna yang tersebar.',
        syntaxTip:
          ':root {\n  --warna-utama: #0F2942;\n  --latar: #F8FAFC;\n  --teks: #1E293B;\n}\n*, *::before, *::after {\n  box-sizing: border-box;\n}',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Atur Tipografi Dasar & Wadah Utama',
        instruction:
          'Berikan font-family dengan fallback, tinggi baris proporsional pada body, serta gunakan variabel warna yang sudah dibuat. Batasi lebar wadah utama dan pusatkan di tengah layar.',
        whyItMatters:
          'Menjaga teks tetap nyaman dibaca dan tidak membentang terlalu lebar di layar besar.',
        syntaxTip:
          'body {\n  font-family: Arial, sans-serif;\n  line-height: 1.6;\n  color: var(--teks);\n  background-color: var(--latar);\n}\n.wadah {\n  width: 100%;\n  max-width: 52rem;\n  margin: 0 auto;\n}',
        ruleIds: ['r3', 'r4', 'r5', 'r9'],
      },
      {
        stepNumber: 3,
        title: 'Buat Header Sticky yang Rapi',
        instruction:
          'Atur bagian kepala halaman agar tetap menempel di tepi atas layar ketika pengunjung menggulir katalog dan formulir kontak.',
        whyItMatters:
          'Memudahkan navigasi cepat antar-bagian halaman tanpa perlu menggulir kembali ke atas.',
        syntaxTip:
          '.header-toko {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  background-color: var(--warna-utama);\n}',
        ruleIds: ['r6'],
      },
      {
        stepNumber: 4,
        title: 'Tambahkan Transisi Halus & Fokus Keyboard',
        instruction:
          'Tambahkan tombol dengan efek transisi warna yang spesifik saat disorot mouse serta cincin fokus jelas untuk pengguna tombol Tab.',
        whyItMatters:
          'Memberikan umpan balik visual yang responsif sekaligus menjaga aksesibilitas halaman.',
        syntaxTip:
          '.btn-utama {\n  transition: background-color 180ms ease;\n}\n.btn-utama:focus-visible {\n  outline: 2px solid var(--warna-utama);\n  outline-offset: 2px;\n}',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode:
      '/* Proyek Mini Stylesheet CSS Eksternal Toko Karsa */\n/* Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri. */\n/* Tulis seluruh aturan CSS Anda di bawah baris ini. */\n',
    solutionCode:
      ':root {\n  --warna-utama: #0F2942;\n  --warna-utama-hover: #1B4268;\n  --latar: #F8FAFC;\n  --permukaan: #FFFFFF;\n  --teks: #1E293B;\n  --garis: #E2E8F0;\n}\n\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  font-family: "Segoe UI", Arial, sans-serif;\n  line-height: 1.6;\n  color: var(--teks);\n  background-color: var(--latar);\n}\n\n.wadah {\n  width: 100%;\n  max-width: 52rem;\n  margin: 0 auto;\n  padding: 0 1rem;\n}\n\n.header-toko {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  background-color: var(--warna-utama);\n  color: #FFFFFF;\n  padding: 0.75rem 0;\n}\n\n.nav-utama a {\n  display: inline-block;\n  color: #FFFFFF;\n  text-decoration: none;\n  padding: 0.375rem 0.75rem;\n  border-radius: 6px;\n}\n\n.kartu-bagian {\n  background-color: var(--permukaan);\n  border: 1px solid var(--garis);\n  border-radius: 8px;\n  padding: 1.25rem;\n  margin: 1.25rem 0;\n}\n\n.btn-utama {\n  background-color: var(--warna-utama);\n  color: #FFFFFF;\n  border: none;\n  border-radius: 6px;\n  padding: 0.625rem 1.25rem;\n  cursor: pointer;\n  transition: background-color 180ms ease;\n}\n\n.btn-utama:hover {\n  background-color: var(--warna-utama-hover);\n}\n\n.btn-utama:focus-visible {\n  outline: 2px solid var(--warna-utama);\n  outline-offset: 2px;\n}',
    rules: [
      {
        id: 'r1',
        label: 'Mendefinisikan variabel CSS global di dalam :root',
        anyPatterns: [':root'],
      },
      {
        id: 'r2',
        label: 'Menerapkan box-sizing: border-box',
        anyPatterns: ['box-sizing: border-box', 'box-sizing:border-box'],
      },
      {
        id: 'r3',
        label: 'Mengatur tinggi baris memakai line-height',
        anyPatterns: ['line-height:'],
      },
      {
        id: 'r4',
        label: 'Memanggil variabel CSS menggunakan var(--...)',
        anyPatterns: ['var(--'],
      },
      {
        id: 'r5',
        label: 'Membatasi lebar wadah dengan max-width',
        anyPatterns: ['max-width:'],
      },
      {
        id: 'r6',
        label: 'Membuat header menempel dengan position: sticky',
        anyPatterns: ['position: sticky', 'position:sticky'],
      },
      {
        id: 'r7',
        label: 'Menambahkan animasi perubahan halus memakai transition',
        anyPatterns: ['transition:'],
      },
      {
        id: 'r8',
        label: 'Menjaga aksesibilitas fokus keyboard dengan :focus-visible',
        anyPatterns: [':focus-visible'],
      },
      {
        id: 'r9',
        label: 'Memusatkan wadah halaman memakai margin: 0 auto',
        anyPatterns: ['margin: 0 auto', 'margin:0 auto'],
      },
    ],
    expectedOutput: [
      'Stylesheet Toko Karsa (styles.css) lengkap:',
      '  - Token warna global di :root dan dipanggil via var(--...)',
      '  - Reset box-sizing: border-box',
      '  - Tipografi nyaman dengan line-height tanpa satuan',
      '  - Wadah utama berlebar max-width dan terpusat',
      '  - Header position: sticky, transition spesifik, dan :focus-visible',
    ],
  },
  quiz: [
    {
      id: 'f03-q1',
      question:
        'Tag HTML manakah yang menjadi standar proyek nyata untuk memasang file styles.css eksternal ke halaman web?',
      options: [
        '<link rel="stylesheet" href="./styles.css" />',
        '<style src="./styles.css"></style>',
        '<css href="./styles.css" />',
        '<a href="./styles.css">CSS</a>',
      ],
      correctIndex: 0,
      explanation:
        'Tag <link rel="stylesheet" href="./styles.css" /> diletakkan di dalam <head> agar satu file CSS eksternal dapat dipakai ulang di banyak halaman HTML sekaligus.',
    },
    {
      id: 'f03-q2',
      question:
        'Apa perbedaan utama antara selector "nav a" dan "header > h1" di CSS?',
      options: [
        'Keduanya selalu memilih elemen yang persis sama',
        'nav a memilih semua <a> di dalam <nav> (berapa pun kedalaman tingkatnya), sedangkan header > h1 hanya memilih <h1> yang menjadi anak langsung <header>',
        'nav a hanya berlaku untuk link eksternal',
        'header > h1 hanya berlaku untuk tag yang memakai ID',
      ],
      correctIndex: 1,
      explanation:
        'Spasi adalah descendant combinator (semua keturunan di dalam), sedangkan tanda > adalah child combinator (hanya satu tingkat anak langsung).',
    },
    {
      id: 'f03-q3',
      question:
        'Mengapa nilai line-height pada paragraf sebaiknya ditulis tanpa satuan (misalnya line-height: 1.6)?',
      options: [
        'Supaya warna teks otomatis menjadi gelap',
        'Karena browser menolak line-height dengan satuan px',
        'Agar jarak tinggi baris selalu menyesuaikan secara proporsional mengikuti ukuran font elemen',
        'Supaya paragraf otomatis berubah menjadi rata tengah',
      ],
      correctIndex: 2,
      explanation:
        'Nilai tanpa satuan dikalikan langsung dengan font-size elemen saat ini, sehingga teks tidak pernah tampak menumpuk meski ukuran huruf diubah.',
    },
    {
      id: 'f03-q4',
      question:
        'Jika elemen <html> memiliki ukuran font bawaan 16px, berapakah ukuran 1.25rem dan mengapa unit rem lebih disarankan daripada px untuk ukuran huruf?',
      options: [
        '18px; karena tidak berubah saat font browser diperbesar',
        '12.5px; karena selalu mengikuti lebar gambar',
        '32px; karena dihitung dari ukuran layar monitor',
        '20px; karena ikut membesar rapi saat pengguna mengubah pengaturan ukuran huruf bawaan browser (Settings -> Font Size)',
      ],
      correctIndex: 3,
      explanation:
        '1.25 × 16px = 20px. Berbeda dengan Page Zoom (Ctrl + Plus) yang ikut memperbesar px, keunggulan rem terlihat jelas saat pengguna mengubah ukuran huruf bawaan browser karena seluruh elemen berbasis rem ikut menyesuaikan proporsional.',
    },
    {
      id: 'f03-q5',
      question:
        'Sebuah kotak memakai box-sizing: border-box dengan width: 300px, padding: 20px di kiri-kanan, dan border: 2px solid. Berapakah lebar total kotak tersebut?',
      options: ['300px', '344px', '340px', '320px'],
      correctIndex: 0,
      explanation:
        'Pada mode border-box, padding dan border dihitung di dalam width, sehingga lebar total kotak tetap terkunci tepat 300px (namun ingat: margin tetap di luar perhitungan width).',
    },
    {
      id: 'f03-q6',
      question:
        'Tiga aturan CSS menarget elemen tombol yang sama: (1) button { color: black; }, (2) .btn-bayar { color: white; }, dan (3) #tombol-utama { color: yellow; }. Tanpa !important, warna teks mana yang menang?',
      options: [
        'Hitam (button)',
        'Kuning (#tombol-utama)',
        'Putih (.btn-bayar)',
        'Semua warna digabung rata-rata',
      ],
      correctIndex: 1,
      explanation:
        'Sesuai urutan Cascade & skor Specificity, ID selector (#tombol-utama = 0,1,0,0) mengalahkan class selector (.btn-bayar = 0,0,1,0) dan tag selector (button = 0,0,0,1).',
    },
    {
      id: 'f03-q7',
      question:
        'Manakah kelompok properti CSS yang otomatis diwariskan (Inheritance) dari elemen <body> ke elemen paragraf di dalamnya?',
      options: [
        'border, margin, padding',
        'width, height, background-color',
        'color, font-family, line-height',
        'position, top, z-index',
      ],
      correctIndex: 2,
      explanation:
        'Properti tipografi seperti color, font-family, dan line-height otomatis diwariskan ke elemen anak, sedangkan properti kotak (padding, border, margin) tidak diwariskan.',
    },
    {
      id: 'f03-q8',
      question:
        'Kamu ingin menata tautan navigasi <a> agar tetap berjajar satu baris namun dapat diberi padding atas-bawah penuh. Nilai display manakah yang paling tepat?',
      options: [
        'display: inline;',
        'display: block;',
        'display: none;',
        'display: inline-block;',
      ],
      correctIndex: 3,
      explanation:
        'display: inline-block menggabungkan keunggulan inline (tetap berjajar satu baris) dan block (mendukung width, height, padding, serta margin penuh).',
    },
    {
      id: 'f03-q9',
      question:
        'Mengapa .badge-promo dengan position: absolute; top: 8px; right: 8px; terkadang meloncat ke pojok layar browser, bukan di pojok kartu produknya?',
      options: [
        'Karena file CSS belum memakai font-family: Arial',
        'Karena kartu pembungkusnya belum diberi position: relative; sebagai jangkar koordinat',
        'Karena .badge-promo lupa diberi text-align: center',
        'Karena tag <body> tidak boleh memiliki warna latar',
      ],
      correctIndex: 1,
      explanation:
        'Elemen ber-position: absolute mencari leluhur non-static terdekat sebagai patokan posisi. Tanpa position: relative pada kartu, acuannya jatuh ke halaman utama.',
    },
    {
      id: 'f03-q10',
      question:
        'Apa keunggulan utama memakai pseudo-class :focus-visible dibandingkan menghapus outline fokus dengan outline: none;?',
      options: [
        'Membuat gambar otomatis berganti ukuran',
        'Menghilangkan kebutuhan menulis tag <label> pada form',
        'Menampilkan cincin fokus yang jelas bagi pengguna keyboard (Tab) tanpa memunculkan garis fokus mengganggu saat tombol diklik mouse',
        'Menjadikan file HTML tidak perlu memakai <head>',
      ],
      correctIndex: 2,
      explanation:
        ':focus-visible menjaga halaman tetap aksesibel bagi pengguna keyboard sekaligus menjaga tampilan klik mouse tetap bersih dan tenang.',
    },
  ],
};
