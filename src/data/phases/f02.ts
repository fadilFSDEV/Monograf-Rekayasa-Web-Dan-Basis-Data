import type { RawPhaseModule } from '../../types';

export const PHASE_F02: RawPhaseModule = {
  id: 2,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'HTML dari Nol',
  shortTitle: 'HTML dari Nol',
  subtitle:
    'Memahami dasar pembuatan halaman web statis dengan HTML5: dokumen pertama & Live Server, teks/link/gambar dengan path relatif, struktur semantik, tabel katalog produk, form & input lengkap, serta meta, aksesibilitas & SEO dasar.',
  estimatedMinutes: 720,
  posMilestone:
    'Halaman statis Toko Karsa: profil, katalog produk (tabel), dan form kontak',
  objectives: [
    'Menulis kerangka dokumen HTML5 pertama yang sah, membedakan tag/elemen/atribut dan aturan nesting, serta menjalankannya dengan Live Server di VS Code.',
    'Menyusun teks berjenjang (heading, paragraf, daftar), tautan (eksternal, internal, dan jangkar #), serta gambar dengan path relatif yang benar.',
    'Membangun kerangka halaman menggunakan tag semantik (header, nav, main, section, article, aside, footer) dan memahami kapan wadah umum dipakai.',
    'Membuat tabel daftar produk Toko Karsa yang rapi dan aksesibel memakai caption, thead, tbody, tfoot, th (scope), td, serta colspan.',
    'Merangkai formulir kontak dan pemesanan lengkap memakai form, label (for/id), berbagai tipe input, select, textarea, dan button (submit/button/reset).',
    'Melengkapi informasi meta (lang, charset, viewport, title, description), menjaga aksesibilitas dasar (alt, label, urutan heading, fokus keyboard), serta dasar SEO.',
  ],
  submodules: [
    {
      id: 'f02-m1',
      code: '02.1',
      title: 'Dokumen HTML Pertama: Tag, Elemen, Atribut & Live Server',
      summary:
        'Setelah sub-modul ini kamu bisa menulis dokumen HTML5 pertama dari nol, membedakan tag, elemen, dan atribut, menjaga aturan nesting, serta membukanya di browser memakai Live Server.',
      estimatedMinutes: 110,
      paragraphs: [
        'HTML (HyperText Markup Language) adalah bahasa penanda untuk menyusun kerangka dan isi sebuah halaman web—bukan bahasa pemrograman yang menghitung atau mengambil keputusan. Ketika browser menerima file berekstensi .html dari komputer lokal maupun server, browser membaca penanda tersebut untuk mengetahui mana judul utama, mana paragraf, mana tautan, dan mana gambar.',
        'Sebagian besar elemen HTML ditulis memakai tag pembuka, isi, dan tag penutup—misalnya <p>Selamat datang di Toko Karsa</p>. Keseluruhan rangkaian itulah yang disebut elemen. Namun ada beberapa elemen khusus tanpa isi dan tanpa tag penutup (disebut void element atau elemen kosong), seperti <meta>, <br> (pindah baris), <hr> (garis pemisah), <img>, dan <input>. Di HTML5, tanda garis miring penutup (/>) pada void element seperti <meta charset="UTF-8" /> bersifat opsional dan diabaikan browser—baik <meta charset="UTF-8"> maupun <meta charset="UTF-8" /> sama-sama valid. Selain itu, tag pembuka dapat diberi atribut berformat nama="nilai" untuk menyampaikan informasi tambahan, misalnya lang="id" pada tag <html>.',
        'Aturan penting berikutnya adalah nesting (bersarang). Bayangkan menaruh kotak kecil di dalam kotak besar: kotak yang dibuka paling terakhir harus ditutup paling dahulu. Jika sebuah tag ditutup terbalik atau dibiarkan terbuka, tampilan dan susunan halaman bisa berantakan. Selalu mulai dokumen HTML dengan baris <!DOCTYPE html>, lalu satu elemen akar <html lang="id"> berisi dua bagian utama: <head> (informasi di balik layar seperti judul tab dan meta) dan <body> (seluruh isi yang tampil di layar browser).',
        'Coba sendiri: buka folder proyekmu di VS Code, buat file bernama coba.html, ketik kerangka HTML5 dasar di bawah (atau ketik tanda seru ! lalu tekan Tab di VS Code), simpan dengan Ctrl + S, lalu klik kanan file tersebut dan pilih "Open with Live Server". Setiap kali kamu mengubah teks dan menekan Ctrl + S, browser akan otomatis memuat ulang halaman.',
      ],
      analogy:
        'Bayangkan membangun sebuah rumah. HTML adalah kerangka struktur dan label ruangannya—di mana pintu masuk, mana ruang tamu, mana kamar, dan mana papan nama. Tanpa penanda HTML yang jelas, browser tidak tahu bagian mana yang merupakan judul toko dan bagian mana yang hanya catatan kecil.',
      bullets: [
        'HTML adalah bahasa penanda struktur dokumen, bukan bahasa pemrograman.',
        'Elemen normal = tag pembuka + isi + tag penutup; void element (seperti <meta>, <br>, <hr>, <img>, <input>) tidak memiliki tag penutup.',
        'Atribut ditulis di dalam tag pembuka dengan format nama="nilai", misalnya lang="id".',
        'Jaga urutan nesting: tag yang dibuka paling akhir wajib ditutup paling awal.',
        'Bagian <head> menyimpan pengaturan halaman (judul tab, pengkodean karakter/charset, dan pengaturan skala layar ponsel yang dibahas di 02.6); bagian <body> menyimpan seluruh isi yang dilihat pengunjung.',
      ],
      table: {
        caption: 'Tabel 2.1 — Bagian Wajib pada Kerangka Dokumen HTML5',
        headers: ['Bagian Kode', 'Tipe', 'Peran di Browser', 'Tampil di Layar Utama?'],
        rows: [
          ['<!DOCTYPE html>', 'Deklarasi', 'Menyuruh browser memakai mode standar HTML5 modern', 'Tidak'],
          ['<html lang="id">', 'Elemen akar', 'Membungkus seluruh dokumen dan menandai bahasa Indonesia', 'Tidak'],
          ['<head>...</head>', 'Bagian pengaturan', 'Menampung meta, judul tab (<title>), dan informasi dokumen', 'Tidak (judul muncul di tab)'],
          ['<body>...</body>', 'Bagian isi', 'Menampung seluruh teks, gambar, tabel, dan formulir', 'Ya'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Dokumen HTML5 Pertama Toko Karsa',
        language: 'html',
        caption:
          'Klik tiap baris untuk memahami arti setiap tag, elemen, dan atribut dasar.',
        lines: [
          {
            code: '<!DOCTYPE html>',
            syntaxFocus: 'Deklarasi DOCTYPE HTML5',
            explanation:
              'Memberi tahu browser bahwa dokumen ini ditulis mengikuti aturan standar HTML5 modern.',
            whyUsed:
              'Mencegah browser masuk ke mode lama (Quirks Mode) yang dapat mengacaukan tata letak halaman.',
          },
          {
            code: '<html lang="id">',
            syntaxFocus: 'Elemen akar & atribut lang',
            explanation:
              'Pembungkus paling luar dokumen. Atribut lang="id" menyatakan isi halaman berbahasa Indonesia.',
            whyUsed:
              'Membantu pembaca layar (screen reader) dan mesin pencari mengenali bahasa utama situs.',
          },
          {
            code: '  <head>',
            syntaxFocus: 'Pembuka bagian pengaturan dokumen',
            explanation:
              'Awal wadah informasi yang dibaca browser dan mesin pencari, bukan untuk isi artikel.',
            whyUsed:
              'Memisahkan informasi pengaturan halaman dari teks yang dilihat pengunjung.',
          },
          {
            code: '    <meta charset="UTF-8" />',
            syntaxFocus: 'Void element <meta> + atribut charset',
            explanation:
              'Mengatur sistem pengkodean huruf agar karakter umum, tanda baca, dan huruf khusus tampil normal.',
            whyUsed:
              'Menghindari munculnya simbol aneh saat halaman memuat tanda baca, huruf beraksen, simbol Rupiah/hak cipta, atau emoji.',
          },
          {
            code: '    <title>Toko Karsa — Beranda</title>',
            syntaxFocus: 'Elemen <title>',
            explanation:
              'Menentukan teks yang muncul pada tab browser dan judul utama di riwayat penjelajahan.',
            whyUsed:
              'Membantu pengunjung membedakan tab Toko Karsa ketika membuka banyak tab sekaligus.',
          },
          {
            code: '  </head>',
            syntaxFocus: 'Penutup bagian <head>',
            explanation:
              'Menutup wadah pengaturan dokumen sebelum isi halaman dimulai.',
            whyUsed:
              'Menjaga urutan nesting tetap rapi agar browser tidak bingung memisahkan pengaturan dan isi.',
          },
          {
            code: '  <body>',
            syntaxFocus: 'Pembuka isi halaman',
            explanation:
              'Mulai dari baris ini, semua elemen yang ditulis akan tampil di area utama browser.',
            whyUsed:
              'Menjadi rumah bagi profil toko, gambar, tabel katalog, dan formulir kontak.',
          },
          {
            code: '    <h1>Selamat Datang di Toko Karsa</h1>',
            syntaxFocus: 'Elemen heading utama <h1>',
            explanation:
              'Tag pembuka <h1>, isi teks, lalu tag penutup </h1> membentuk satu elemen judul utama.',
            whyUsed:
              'Menyatakan topik utama halaman dengan jelas kepada pengunjung dan pembaca layar.',
          },
          {
            code: '    <p>Kopi pilihan, teh hangat, dan roti segar setiap hari.</p>',
            syntaxFocus: 'Elemen paragraf <p>',
            explanation:
              'Menyatakan satu blok kalimat biasa di bawah judul utama.',
            whyUsed:
              'Memberi struktur paragraf yang rapi dibanding menaruh teks mentah tanpa tag.',
          },
          {
            code: '  </body>',
            syntaxFocus: 'Penutup isi halaman',
            explanation:
              'Menutup bagian <body> tepat sebelum dokumen berakhir.',
            whyUsed:
              'Melengkapi pasangan tag pembuka <body> sesuai aturan nesting.',
          },
          {
            code: '</html>',
            syntaxFocus: 'Penutup elemen akar',
            explanation:
              'Menandai akhir seluruh dokumen HTML.',
            whyUsed:
              'Setiap elemen pembuka normal wajib memiliki pasangan penutup yang sejajar.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m1-ex1',
          title: 'Cocokkan Istilah Dasar HTML',
          instruction:
            'Ganti tanda ??? dengan istilah yang tepat (perhatikan huruf awal): Tag, Elemen, Atribut, atau Void Element.',
          difficulty: 1,
          starterCode:
            '// Di Fase 02 kamu fokus pada konsep HTML.\n// Ganti tanda ??? di dalam tanda kutip dengan jawabanmu.\nconsole.log(\'<p> saja tanpa isi dan penutup:\', \'???\');\nconsole.log(\'<p>Halo</p> secara utuh:\', \'???\');\nconsole.log(\'lang="id" di dalam tag pembuka:\', \'???\');\nconsole.log(\'<meta> dan <br> tanpa tag penutup:\', \'???\');\n',
          expectedOutput: [
            '<p> saja tanpa isi dan penutup: Tag',
            '<p>Halo</p> secara utuh: Elemen',
            'lang="id" di dalam tag pembuka: Atribut',
            '<meta> dan <br> tanpa tag penutup: Void Element',
          ],
          hints: [
            'Bagian penanda tunggal seperti <p> disebut Tag, sedangkan gabungan pembuka + isi + penutup disebut Elemen.',
            'Pasangan nama="nilai" di dalam tag pembuka disebut Atribut, dan tag tanpa penutup disebut Void Element.',
          ],
          solution:
            'console.log(\'<p> saja tanpa isi dan penutup:\', \'Tag\');\nconsole.log(\'<p>Halo</p> secara utuh:\', \'Elemen\');\nconsole.log(\'lang="id" di dalam tag pembuka:\', \'Atribut\');\nconsole.log(\'<meta> dan <br> tanpa tag penutup:\', \'Void Element\');',
        },
        {
          id: 'f02-m1-ex2',
          title: 'Pisahkan Bagian <head> dan <body>',
          instruction:
            'Ganti tanda ??? dengan head atau body sesuai tempat seharusnya elemen tersebut diletakkan.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan head atau body\nconsole.log(\'<meta charset="UTF-8">:\', \'???\');\nconsole.log(\'<title>Toko Karsa</title>:\', \'???\');\nconsole.log(\'<h1>Toko Karsa</h1>:\', \'???\');\nconsole.log(\'<p>Profil singkat toko</p>:\', \'???\');\n',
          expectedOutput: [
            '<meta charset="UTF-8">: head',
            '<title>Toko Karsa</title>: head',
            '<h1>Toko Karsa</h1>: body',
            '<p>Profil singkat toko</p>: body',
          ],
          hints: [
            'Pengaturan dokumen dan judul tab browser diletakkan di dalam head.',
            'Semua teks yang terlihat pengunjung di halaman utama diletakkan di dalam body.',
          ],
          solution:
            'console.log(\'<meta charset="UTF-8">:\', \'head\');\nconsole.log(\'<title>Toko Karsa</title>:\', \'head\');\nconsole.log(\'<h1>Toko Karsa</h1>:\', \'body\');\nconsole.log(\'<p>Profil singkat toko</p>:\', \'body\');',
        },
        {
          id: 'f02-m1-ex3',
          title: 'Tulis Urutan Nesting yang Benar',
          instruction:
            'Jika kita membuka <body> lalu <p> lalu <b> (teks tebal), urutan penutup mana yang benar? Ganti ??? dengan tag penutup yang sesuai (termasuk tanda < dan >).',
          difficulty: 2,
          starterCode:
            '// Aturan nesting: tag terakhir dibuka harus pertama ditutup\nconsole.log("Penutup pertama:", "???");\nconsole.log("Penutup kedua:", "???");\nconsole.log("Penutup ketiga:", "???");\n',
          expectedOutput: [
            'Penutup pertama: </b>',
            'Penutup kedua: </p>',
            'Penutup ketiga: </body>',
          ],
          hints: [
            'Tag yang dibuka paling terakhir adalah <b>, jadi ia wajib ditutup paling dulu.',
            'Setelah </b>, lanjutkan menutup </p> lalu terakhir </body>.',
          ],
          solution:
            'console.log("Penutup pertama:", "</b>");\nconsole.log("Penutup kedua:", "</p>");\nconsole.log("Penutup ketiga:", "</body>");',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menyimpan file atau lupa ekstensi .html',
          mistake:
            'Menulis file bernama index.html.txt (karena Notepad atau ekstensi tersembunyi Windows) atau mengubah kode di VS Code tanpa menekan Ctrl + S sehingga tampilan di browser tidak berubah.',
          industryFix:
            'Buat file HTML langsung dari panel Explorer VS Code dengan ekstensi .html, aktifkan tampilan ekstensi file di Windows, dan biasakan selalu menekan Ctrl + S sebelum melihat hasil di Live Server.',
        },
        {
          title: 'Urutan penutup tag terbalik (nesting rusak)',
          mistake:
            'Menulis <p><b>Kopi Gayo</p></b> di mana tag penutup tidak mengikuti urutan pembukanya.',
          industryFix:
            'Selalu tutup tag yang paling dalam lebih dulu: <p><b>Kopi Gayo</b></p>. Aktifkan Prettier (Format on Save) di VS Code agar susunan menjorok ke dalam (indentasi) mudah diperiksa.',
        },
      ],
    },
    {
      id: 'f02-m2',
      code: '02.2',
      title: 'Teks, Link & Gambar (Plus Path Relatif)',
      summary:
        'Setelah sub-modul ini kamu bisa menyusun teks berjenjang (heading, paragraf, daftar), membuat tautan internal/eksternal/jangkar, serta memasang gambar dengan path relatif yang benar.',
      estimatedMinutes: 120,
      paragraphs: [
        'Halaman informasi yang nyaman dibaca selalu memiliki hierarki teks yang jelas. HTML menyediakan enam tingkat judul dari <h1> (paling utama) hingga <h6> (paling kecil). Pilih heading berdasarkan tingkat pentingnya bagian dokumen, bukan semata karena ukuran hurufnya. Untuk isi kalimat gunakan <p>, untuk penekanan penting gunakan <strong>, untuk penekanan nada baca gunakan <em>, sedangkan untuk daftar gunakan <ul> (daftar tak berurutan/poin) atau <ol> (daftar berurutan/nomor) yang setiap butirnya dibungkus <li>.',
        'Kekuatan utama web adalah tautan (link) yang dibuat dengan elemen <a href="...">teks tautan</a>. Ada tiga jenis tujuan tautan yang paling sering dipakai: tautan ke halaman lain di folder proyek yang sama (misal href="./tentang.html"), tautan jangkar untuk melompat ke bagian tertentu di halaman yang sama (misal href="#katalog" menuju elemen ber-id="katalog"), dan tautan eksternal ke website lain (misal href="https://developer.mozilla.org/id/" dengan target="_blank" rel="noopener noreferrer" agar terbuka di tab baru secara aman).',
        'Untuk menampilkan gambar, gunakan void element <img src="..." alt="..." width="..." height="..." />. Atribut src menunjuk lokasi file gambar, sedangkan alt berisi keterangan singkat gambar bagi pembaca layar maupun saat gambar gagal dimuat. Kesalahan paling umum pemula terjadi pada path relatif (yang sudah kita kenal di Fase 00): gunakan ./gambar/kopi.png jika folder gambar sejajar dengan file HTML saat ini, dan gunakan ../gambar/kopi.png untuk naik satu tingkat folder ke atas.',
        'Coba sendiri: buat satu folder gambar di sebelah file coba.html, simpan satu file gambar di dalamnya, lalu tampilkan dengan tag <img>. Coba sengaja ubah satu huruf nama filenya menjadi salah, simpan, lalu lihat di browser dan tab Network DevTools—kamu akan melihat ikon gambar rusak dan status 404 persis seperti pelajaran Fase 01.',
      ],
      analogy:
        'Susunan teks HTML mirip seperti daftar isi sebuah buku: judul buku adalah <h1>, judul bab adalah <h2>, sub-bab adalah <h3>, paragraf adalah penjelasan, dan daftar poin adalah ringkasan belanja. Sementara path relatif pada <a href> dan <img src> bekerja persis seperti memberi petunjuk arah dari ruang tempatmu berdiri sekarang ("masuk ke folder gambar di sebelahku" atau "keluar satu folder dulu baru masuk ke halaman utama").',
      bullets: [
        'Gunakan heading <h1>–<h6> secara berjenjang sesuai struktur isi; umumnya satu halaman memiliki satu <h1>.',
        'Gunakan <ul> untuk daftar poin tanpa urutan dan <ol> untuk langkah berurutan; setiap butir wajib memakai <li>.',
        'Tiga pola tautan: internal (./tentang.html), jangkar lokal (#katalog), dan eksternal (https://... dengan rel="noopener noreferrer" bila memakai target="_blank").',
        'Setiap <img> wajib punya atribut alt; sertakan width dan height agar browser bisa memesan ruang sejak awal.',
        'Awali path lokal dengan ./ (folder saat ini) atau ../ (naik satu folder); perhatikan kesesuaian huruf besar-kecil nama file.',
      ],
      table: {
        caption: 'Tabel 2.2 — Perbedaan Elemen Teks, Tautan, dan Gambar Utama',
        headers: ['Elemen', 'Fungsi Utama', 'Contoh Singkat', 'Catatan Penting'],
        rows: [
          ['<h1>–<h6>', 'Judul berjenjang', '<h2>Katalog Produk</h2>', 'Pilih menurut peran, bukan ukuran huruf'],
          ['<p>', 'Paragraf kalimat', '<p>Buka setiap hari.</p>', 'Satuan teks standar'],
          ['<strong> / <em>', 'Penekanan penting / intonasi', '<strong>Diskon 10%</strong>', 'Lebih bermakna dari sekadar tebal/miring'],
          ['<ul> / <ol> + <li>', 'Daftar poin / bernomor', '<ul><li>Kopi</li></ul>', 'Anak langsung ul/ol harus <li>'],
          ['<a href="...">', 'Tautan pindah halaman/bagian', '<a href="#katalog">Lihat Menu</a>', 'Pakai rel="noopener noreferrer" bila target="_blank"'],
          ['<img src="..." alt="...">', 'Menampilkan gambar', '<img src="./gambar/kopi.svg" alt="Kopi Gayo" />', 'Void element, alt wajib ada'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Teks, Daftar, Tautan & Gambar Toko Karsa',
        language: 'html',
        caption:
          'Perhatikan perbedaan tautan internal, jangkar lokal, tautan eksternal aman, dan path relatif gambar.',
        lines: [
          {
            code: '<h1>Toko Karsa</h1>',
            syntaxFocus: 'Judul utama halaman (<h1>)',
            explanation:
              'Menandai judul tertinggi pada halaman beranda Toko Karsa.',
            whyUsed:
              'Setiap halaman sebaiknya memiliki satu <h1> yang jelas merangkum isi halaman.',
          },
          {
            code: '<p>Menjual <strong>kopi sangrai segar</strong> setiap pagi di kota Anda.</p>',
            syntaxFocus: 'Paragraf <p> dengan <strong>',
            explanation:
              'Menempatkan penekanan penting pada frasa kopi sangrai segar di dalam kalimat.',
            whyUsed:
              'Pembaca layar dan mesin pencari mengenali bahwa frasa tersebut adalah informasi utama.',
          },
          {
            code: '<ul><li>Kopi Arabika Gayo</li><li>Teh Melati</li></ul>',
            syntaxFocus: 'Daftar tak berurutan <ul> & butir <li>',
            explanation:
              'Mengelompokkan daftar produk unggulan yang urutannya tidak memengaruhi langkah kerja.',
            whyUsed:
              'Struktur daftar lebih rapi daripada menulis teks dipisah koma dalam satu baris panjang.',
          },
          {
            code: '<a href="#katalog">Lompat ke Katalog</a>',
            syntaxFocus: 'Tautan jangkar (fragment #)',
            explanation:
              'Mengarahkan browser menggulir ke elemen yang memiliki atribut id="katalog" di halaman yang sama.',
            whyUsed:
              'Memudahkan pengunjung melompat cepat tanpa mengirim request baru ke server.',
          },
          {
            code: '<a href="./tentang.html">Profil Toko</a>',
            syntaxFocus: 'Tautan internal dengan path relatif ./',
            explanation:
              'Membuka file tentang.html yang berada di folder yang sama dengan file HTML saat ini.',
            whyUsed:
              'Bekerja rapi baik di Live Server laptop maupun saat dipindahkan ke server web nanti.',
          },
          {
            code: '<a href="https://developer.mozilla.org/id/" target="_blank" rel="noopener noreferrer">Panduan MDN</a>',
            syntaxFocus: 'Tautan eksternal aman',
            explanation:
              'target="_blank" membuka halaman di tab baru; rel="noopener noreferrer" menjaga keamanan tab asal.',
            whyUsed:
              'Praktik keamanan yang baik untuk tautan ke situs luar (browser modern otomatis menerapkan noopener pada target="_blank", namun menuliskannya tetap lebih jelas).',
          },
          {
            code: '<img src="./gambar/kopi-arabika.svg" alt="Ilustrasi cangkir kopi arabika hangat" width="160" height="120" />',
            syntaxFocus: 'Gambar path relatif + alt + dimensi',
            explanation:
              'Memuat file kopi-arabika.svg dari subfolder gambar di direktori yang sama lengkap dengan teks pengganti dan ukuran. SVG (Scalable Vector Graphics) adalah file gambar vektor berbasis teks XML yang tajam di semua ukuran dan bisa dibuat langsung di VS Code.',
            whyUsed:
              'Gambar tetap dapat dipahami bila gagal dimuat, dan ruang layar langsung disiapkan sejak awal.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m2-ex1',
          title: 'Pilih Tag Teks dan Daftar yang Tepat',
          instruction:
            'Ganti tanda ??? dengan nama tag pembuka (misal <ul>, <ol>, <strong>, atau <p>).',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan tag HTML yang paling tepat\nconsole.log("Langkah memasak berurutan 1, 2, 3:", "???");\nconsole.log("Daftar produk unggulan tanpa urutan:", "???");\nconsole.log("Penekanan kata sangat penting:", "???");\nconsole.log("Satu blok kalimat biasa:", "???");\n',
          expectedOutput: [
            'Langkah memasak berurutan 1, 2, 3: <ol>',
            'Daftar produk unggulan tanpa urutan: <ul>',
            'Penekanan kata sangat penting: <strong>',
            'Satu blok kalimat biasa: <p>',
          ],
          hints: [
            'Ordered list (berurutan) disingkat <ol>, sedangkan unordered list (poin) disingkat <ul>.',
            'Gunakan <strong> untuk penekanan penting dan <p> untuk paragraf.',
          ],
          solution:
            'console.log("Langkah memasak berurutan 1, 2, 3:", "<ol>");\nconsole.log("Daftar produk unggulan tanpa urutan:", "<ul>");\nconsole.log("Penekanan kata sangat penting:", "<strong>");\nconsole.log("Satu blok kalimat biasa:", "<p>");',
        },
        {
          id: 'f02-m2-ex2',
          title: 'Tentukan Path Relatif yang Benar',
          instruction:
            'Folder proyek memiliki: index.html, folder gambar/kopi.svg, dan folder halaman/kontak.html. Ganti ??? dengan path relatif yang tepat (masuk folder boleh pakai awalan ./ maupun langsung nama folder; naik folder wajib pakai ../).',
          difficulty: 2,
          starterCode:
            '// Dari index.html menuju kopi.svg dan kontak.html,\n// serta dari kontak.html kembali ke index.html\nconsole.log("Dari index.html ke kopi.svg:", "???");\nconsole.log("Dari index.html ke kontak.html:", "???");\nconsole.log("Dari halaman/kontak.html ke index.html:", "???");\n',
          expectedOutput: [
            'Dari index.html ke kopi.svg: ./gambar/kopi.svg',
            'Dari index.html ke kontak.html: ./halaman/kontak.html',
            'Dari halaman/kontak.html ke index.html: ../index.html',
          ],
          alternativeExpectedOutputs: [
            [
              'Dari index.html ke kopi.svg: gambar/kopi.svg',
              'Dari index.html ke kontak.html: halaman/kontak.html',
              'Dari halaman/kontak.html ke index.html: ../index.html',
            ],
          ],
          hints: [
            'Dari posisi saat ini masuk ke subfolder bisa ditulis ./gambar/kopi.svg (atau gambar/kopi.svg).',
            'Untuk naik satu tingkat keluar dari folder halaman/, wajib awali dengan ../',
          ],
          solution:
            'console.log("Dari index.html ke kopi.svg:", "./gambar/kopi.svg");\nconsole.log("Dari index.html ke kontak.html:", "./halaman/kontak.html");\nconsole.log("Dari halaman/kontak.html ke index.html:", "../index.html");',
        },
        {
          id: 'f02-m2-ex3',
          title: 'Lengkapi Atribut Keamanan Link & Aksesibilitas Gambar',
          instruction:
            'Ganti tanda ??? dengan nama atribut atau nilai yang benar agar tautan tab baru aman dan gambar aksesibel.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan nilai atribut yang tepat\nconsole.log("Atribut tujuan pada tag <a>:", "???");\nconsole.log("Nilai rel aman untuk target=\\"_blank\\":", "???");\nconsole.log("Atribut teks pengganti wajib pada <img>:", "???");\n',
          expectedOutput: [
            'Atribut tujuan pada tag <a>: href',
            'Nilai rel aman untuk target="_blank": noopener noreferrer',
            'Atribut teks pengganti wajib pada <img>: alt',
          ],
          hints: [
            'Tautan memakai href untuk alamat tujuan, dan gambar memakai alt untuk teks deskriptif.',
            'Saat memakai target="_blank", nilai rel standar yang aman adalah noopener noreferrer.',
          ],
          solution:
            'console.log("Atribut tujuan pada tag <a>:", "href");\nconsole.log("Nilai rel aman untuk target=\\"_blank\\":", "noopener noreferrer");\nconsole.log("Atribut teks pengganti wajib pada <img>:", "alt");',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis path absolut komputer pribadi (C:\\Users\\...)',
          mistake:
            'Mengisi <img src="C:\\Users\\Budi\\Desktop\\kopi.png" /> sehingga hanya tampil di laptop sendiri dan langsung rusak (404) ketika dibuka di komputer lain atau internet.',
          industryFix:
            'Salin semua gambar ke subfolder proyek (misal ./gambar/) lalu selalu panggil menggunakan path relatif seperti ./gambar/kopi.svg.',
        },
        {
          title: 'Salah huruf besar/kecil pada nama file',
          mistake:
            'Nama file aslinya Kopi.SVG tetapi ditulis ./gambar/kopi.svg. Di Windows kadang tetap tampil, tetapi saat diunggah ke server Linux langsung menjadi error 404.',
          industryFix:
            'Biasakan menamai file dan folder dengan huruf kecil semua serta tanda hubung (contoh: kopi-arabika.svg), lalu samakan persis penulisannya di atribut src maupun href.',
        },
      ],
    },
    {
      id: 'f02-m3',
      code: '02.3',
      title: 'Struktur Semantik (header, nav, main, section, article, aside, footer)',
      summary:
        'Setelah sub-modul ini kamu bisa menyusun kerangka halaman memakai tag semantik HTML5 sehingga struktur dokumen jelas bagi manusia, browser, pembaca layar, dan mesin pencari.',
      estimatedMinutes: 120,
      paragraphs: [
        'HTML5 menyediakan tag khusus yang namanya menjelaskan peran isi di dalamnya—inilah yang disebut HTML semantik. Saat browser membaca file HTML, ia mengubah setiap tag menjadi struktur pohon di memori bernama pohon DOM (Document Object Model), yang sudah pernah kita lihat di tab Elements DevTools pada Fase 01. Jika semua bagian hanya dibungkus tag polos <div>, pohon halaman menjadi seperti kardus tanpa label—kebiasaan buruk ini sering dijuluki "div soup".',
        'Dengan tag semantik, setiap area halaman memiliki papan nama jelas: <header> untuk bagian kepala halaman atau toko, <nav> untuk menu navigasi utama, <main> untuk isi paling inti (aturan wajib: hanya boleh ada satu <main> aktif per halaman), <section> untuk kelompok topik tertentu (biasanya punya heading sendiri), <article> untuk konten yang utuh dan bisa berdiri sendiri (seperti satu kartu artikel/promo produk), <aside> untuk info sampingan (seperti jam buka atau catatan promo), dan <footer> untuk kaki halaman berisi hak cipta dan alamat.',
        'Apakah tag <div> dan <span> dilarang sama sekali? Tidak. Keduanya tetap berguna sebagai pembungkus netral tanpa makna khusus—misalnya saat kamu nanti ingin mengatur tata letak atau warna pada Fase 03. Aturannya sederhana: periksa dulu apakah ada tag semantik yang pas; baru gunakan <div> (pembungkus baris/kotak umum) atau <span> (pembungkus sepotong teks di dalam kalimat) jika memang tidak ada tag semantik yang cocok.',
        'Coba sendiri: buka sebuah situs berita atau dokumentasi MDN di browser, tekan Ctrl + Shift + I untuk membuka DevTools tab Elements, lalu amati apakah kamu menemukan tag <header>, <nav>, <main>, <article>, dan <footer>. Perhatikan betapa mudahnya menebak isi tiap bagian hanya dari nama tag-nya.',
      ],
      analogy:
        'Bayangkan menyimpan barang pindahan di dalam 10 kardus polos tanpa tulisan dibandingkan memberi label "Peralatan Kopi", "Buku", "Dokumen Penting", dan "Dapur". Keduanya sama-sama bisa menampung barang, tetapi kardus berlabel (HTML semantik) membuat siapa pun—termasuk pembaca layar bagi pengguna tunanetra dan rekan tim di masa depan—langsung menemukan bagian yang dicari.',
      bullets: [
        'Hindari "div soup" (membungkus semua bagian dengan <div> tanpa alasan).',
        'Hanya boleh ada satu elemen <main> aktif pada satu halaman untuk menandai konten inti.',
        '<section> mengelompokkan bagian bertema (idealnya memiliki heading); <article> membungkus unit konten yang tetap bermakna bila dipindah sendiri.',
        '<header> dan <footer> boleh dipakai untuk seluruh halaman, maupun khusus di dalam satu <article>.',
        'Gunakan <div> dan <span> sebagai pilihan terakhir saat memang tidak ada tag semantik yang sesuai.',
      ],
      table: {
        caption: 'Tabel 2.3 — Tujuh Tag Semantik Utama & Contoh Perannya di Toko Karsa',
        headers: ['Tag Semantik', 'Arti & Peran', 'Contoh di Halaman Toko Karsa'],
        rows: [
          ['<header>', 'Kepala halaman / pengantar bagian', 'Nama Toko Karsa, tagline & logo'],
          ['<nav>', 'Daftar tautan navigasi utama', 'Link ke Profil, Katalog & Kontak'],
          ['<main>', 'Isi utama halaman (maks. 1 per halaman)', 'Pembungkus profil, katalog & form kontak'],
          ['<section>', 'Kelompok konten bertema', 'Bagian "Profil Toko", "Katalog", "Hubungi Kami"'],
          ['<article>', 'Unit konten mandiri', 'Satu kartu promo Kopi Gayo edisi minggu ini'],
          ['<aside>', 'Informasi pelengkap / sampingan', 'Jam operasional & info pengiriman'],
          ['<footer>', 'Kaki halaman', 'Alamat toko, kontak & hak cipta Toko Karsa'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kerangka Semantik Halaman Toko Karsa',
        language: 'html',
        caption:
          'Lihat bagaimana struktur halaman langsung terbaca jelas tanpa satu pun komentar panjang.',
        lines: [
          {
            code: '<header>',
            syntaxFocus: 'Landmark kepala halaman (<header>)',
            explanation:
              'Menandai bagian atas halaman yang memuat identitas utama Toko Karsa.',
            whyUsed:
              'Pembaca layar langsung mengenali area pembuka situs.',
          },
          {
            code: '  <h1>Toko Karsa</h1>',
            syntaxFocus: 'Judul utama situs',
            explanation:
              'Menyampaikan nama dan identitas inti halaman di dalam <header>.',
            whyUsed:
              'Menjadi titik awal hierarki judul halaman.',
          },
          {
            code: '  <nav aria-label="Navigasi utama"><a href="#profil">Profil</a> <a href="#katalog">Katalog</a></nav>',
            syntaxFocus: 'Landmark navigasi <nav> + aria-label',
            explanation:
              'Membungkus menu perpindahan utama tanpa karakter pemisah pipa "|" agar pembaca layar tidak menyebut "garis tegak", dan memberi label penanda lewat atribut aria-label.',
            whyUsed:
              'Memungkinkan pengguna keyboard dan pembaca layar melompat langsung ke menu utama dengan bersih.',
          },
          {
            code: '</header>',
            syntaxFocus: 'Penutup <header>',
            explanation:
              'Menandai berakhirnya bagian kepala sebelum masuk ke konten inti.',
            whyUsed:
              'Memisahkan navigasi atas dari isi utama halaman.',
          },
          {
            code: '<main>',
            syntaxFocus: 'Landmark konten inti (<main>)',
            explanation:
              'Wadah tunggal yang membungkus seluruh isi unik halaman ini.',
            whyUsed:
              'Hanya boleh ada satu <main> aktif per halaman agar pembaca layar dapat melewati menu berulang.',
          },
          {
            code: '  <section id="profil"><h2>Profil Toko</h2><p>Kedai kopi & roti lokal sejak 2020.</p></section>',
            syntaxFocus: 'Pengelompokan bertema (<section> + id)',
            explanation:
              'Mengelompokkan topik profil dengan heading <h2> serta id="profil" sebagai tujuan tautan jangkar.',
            whyUsed:
              'Membuat struktur konten terpotong rapi per topik.',
          },
          {
            code: '  <article><h2>Promo Minggu Ini: Kopi Arabika Gayo</h2><p>Harga spesial paket 250g.</p></article>',
            syntaxFocus: 'Unit konten mandiri (<article>)',
            explanation:
              'Menyatakan satu pengumuman promo yang tetap masuk akal meski dibaca terpisah dari halaman. Memakai <h2> karena sejajar dengan <section> dan <aside> di dalam <main>.',
            whyUsed:
              'Menjaga hierarki heading tetap rapi dan cocok untuk kartu produk, artikel blog, maupun ulasan pelanggan.',
          },
          {
            code: '  <aside><h2>Jam Buka</h2><p>Senin–Sabtu, 08.00–20.00 WIB.</p></aside>',
            syntaxFocus: 'Konten pelengkap (<aside>)',
            explanation:
              'Menyimpan informasi tambahan yang mendukung halaman namun bukan fokus utamanya.',
            whyUsed:
              'Memisahkan info pendukung seperti jam operasional dari katalog inti.',
          },
          {
            code: '</main>',
            syntaxFocus: 'Penutup <main>',
            explanation:
              'Menutup area isi utama halaman.',
            whyUsed:
              'Memastikan <footer> berada di luar <main>.',
          },
          {
            code: '<footer><p>&copy; 2026 Toko Karsa — Bandung</p></footer>',
            syntaxFocus: 'Landmark kaki halaman (<footer>)',
            explanation:
              'Menempatkan informasi penutup dan hak cipta. Entitas &copy; mencetak simbol ©.',
            whyUsed:
              'Memberi penutup baku yang mudah ditemukan di bagian paling bawah setiap halaman.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m3-ex1',
          title: 'Pilih Tag Semantik yang Tepat untuk 4 Bagian Toko Karsa',
          instruction:
            'Ganti tanda ??? dengan tag pembuka semantik yang sesuai (<header>, <nav>, <main>, atau <footer>).',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan tag semantik yang paling tepat\nconsole.log("Menu tautan Profil, Katalog, Kontak:", "???");\nconsole.log("Area isi inti (maksimal 1 per halaman):", "???");\nconsole.log("Bagian hak cipta di paling bawah:", "???");\nconsole.log("Kepala halaman berisi nama Toko Karsa:", "???");\n',
          expectedOutput: [
            'Menu tautan Profil, Katalog, Kontak: <nav>',
            'Area isi inti (maksimal 1 per halaman): <main>',
            'Bagian hak cipta di paling bawah: <footer>',
            'Kepala halaman berisi nama Toko Karsa: <header>',
          ],
          hints: [
            'Menu navigasi memakai <nav>, dan isi inti tunggal memakai <main>.',
            'Kepala halaman memakai <header>, sedangkan bagian paling bawah memakai <footer>.',
          ],
          solution:
            'console.log("Menu tautan Profil, Katalog, Kontak:", "<nav>");\nconsole.log("Area isi inti (maksimal 1 per halaman):", "<main>");\nconsole.log("Bagian hak cipta di paling bawah:", "<footer>");\nconsole.log("Kepala halaman berisi nama Toko Karsa:", "<header>");',
        },
        {
          id: 'f02-m3-ex2',
          title: 'Bedakan section, article & aside',
          instruction:
            'Ganti tanda ??? dengan <section>, <article>, atau <aside>.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai peran semantiknya\nconsole.log("Kelompok topik Daftar Katalog di halaman:", "???");\nconsole.log("Satu kartu promo kopi yang berdiri sendiri:", "???");\nconsole.log("Info sampingan jam buka toko:", "???");\n',
          expectedOutput: [
            'Kelompok topik Daftar Katalog di halaman: <section>',
            'Satu kartu promo kopi yang berdiri sendiri: <article>',
            'Info sampingan jam buka toko: <aside>',
          ],
          hints: [
            'Pengelompokan tematik di dalam halaman memakai <section>.',
            'Unit konten mandiri memakai <article>, sedangkan info pelengkap/sampingan memakai <aside>.',
          ],
          solution:
            'console.log("Kelompok topik Daftar Katalog di halaman:", "<section>");\nconsole.log("Satu kartu promo kopi yang berdiri sendiri:", "<article>");\nconsole.log("Info sampingan jam buka toko:", "<aside>");',
        },
        {
          id: 'f02-m3-ex3',
          title: 'Kapan Boleh Memakai Wadah Umum?',
          instruction:
            'Ganti tanda ??? dengan <div> atau <span> sesuai sifat pembungkus umumnya.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan <div> atau <span>\nconsole.log("Pembungkus umum satu blok jika tak ada tag semantik:", "???");\nconsole.log("Pembungkus umum sebagian kata di tengah kalimat:", "???");\n',
          expectedOutput: [
            'Pembungkus umum satu blok jika tak ada tag semantik: <div>',
            'Pembungkus umum sebagian kata di tengah kalimat: <span>',
          ],
          hints: [
            '<div> dipakai untuk membungkus blok besar tanpa makna khusus.',
            '<span> dipakai untuk membungkus potongan kata di dalam baris kalimat.',
          ],
          solution:
            'console.log("Pembungkus umum satu blok jika tak ada tag semantik:", "<div>");\nconsole.log("Pembungkus umum sebagian kata di tengah kalimat:", "<span>");',
        },
      ],
      pitfalls: [
        {
          title: 'Membungkus semua elemen dengan <div> ("div soup")',
          mistake:
            'Menulis seluruh kepala, menu, isi, dan kaki halaman hanya dengan <div> sehingga struktur halaman tidak bermakna bagi pembaca layar maupun rekan tim.',
          industryFix:
            'Utamakan tag semantik (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) terlebih dahulu; gunakan <div> hanya saat tidak ada tag semantik yang pas.',
        },
        {
          title: 'Memasang lebih dari satu tag <main> aktif',
          mistake:
            'Membungkus setiap bagian halaman dengan <main> berbeda karena mengira <main> sama dengan <section>.',
          industryFix:
            'Gunakan tepat satu <main> untuk membungkus seluruh isi inti halaman; pecah bagian-bagian di dalamnya memakai <section> atau <article>.',
        },
      ],
    },
    {
      id: 'f02-m4',
      code: '02.4',
      title: 'Tabel Daftar Produk (thead, tbody, th, td, colspan)',
      summary:
        'Setelah sub-modul ini kamu bisa menampilkan data tabular seperti katalog produk Toko Karsa memakai table, caption, thead, tbody, tfoot, th (scope), td, dan penggabungan kolom colspan.',
      estimatedMinutes: 115,
      paragraphs: [
        'Ketika sebuah data cocok dibaca dalam bentuk baris dan kolom—seperti daftar harga produk, jadwal shift kasir, atau rekap penjualan—elemen <table> adalah pilihan paling tepat. Jangan pernah memakai tabel untuk menyusun tata letak seluruh halaman website (misalnya membagi menu kiri dan isi kanan), karena tabel dirancang khusus untuk data tabular dan akan membingungkan pembaca layar maupun menyulitkan tampilan di ponsel.',
        'Agar tabel rapi dan mudah dipahami, pisahkan menjadi bagian-bagian bermakna: <caption> sebagai judul tabel, <thead> untuk baris kepala kolom, <tbody> untuk seluruh baris data produk, dan <tfoot> (opsional) untuk baris ringkasan seperti total stok. Di dalam setiap bagian tersebut, setiap baris dibungkus <tr> (table row). Sel judul memakai <th> (table header) dilengkapi atribut scope="col" untuk judul kolom atau scope="row" untuk judul baris, sedangkan sel data biasa memakai <td> (table data).',
        'Kadang satu sel perlu membentang melintasi beberapa kolom—misalnya label "Total Stok Produk" di baris bawah yang menggabungkan kolom Kode, Nama Produk, dan Harga sehingga menyisakan satu kolom angka stok di sebelah kanan. Di situlah atribut colspan="3" digunakan. Ada juga atribut pasangan bernama rowspan untuk menggabungkan beberapa baris ke bawah saat dibutuhkan.',
        'Coba sendiri: tulis tabel katalog 3 produk Toko Karsa di file HTML latihanmu. Gunakan DevTools tab Elements untuk memastikan jumlah total kolom di setiap baris <tr> konsisten (ingat: satu sel colspan="3" dihitung setara 3 sel kolom).',
      ],
      analogy:
        'Tabel HTML bekerja persis seperti buku kas atau lembar kerja spreadsheet: ada judul tabel (<caption>), baris kepala kolom (<thead>), isi transaksi (<tbody>), baris jumlah akhir (<tfoot>), serta fitur gabung sel mendatar (colspan).',
      bullets: [
        'Gunakan <table> hanya untuk data berbaris dan berkolom, bukan untuk tata letak halaman.',
        'Selalu sertakan <caption> agar tujuan tabel jelas tanpa harus menebak dari teks sekitar.',
        'Pisahkan struktur memakai <thead> (kepala), <tbody> (isi data), dan <tfoot> (ringkasan).',
        'Gunakan <th scope="col"> untuk judul kolom dan <th scope="row"> untuk judul baris agar ramah pembaca layar.',
        'Gunakan colspan="N" untuk menggabungkan N kolom ke samping (dan rowspan="N" untuk menggabungkan baris ke bawah).',
      ],
      table: {
        caption: 'Tabel 2.4 — Elemen Penyusun Tabel Data HTML5',
        headers: ['Tag / Atribut', 'Kepanjangan / Makna', 'Peran di Tabel Katalog'],
        rows: [
          ['<table>', 'Tabel data', 'Pembungkus keseluruhan tabel'],
          ['<caption>', 'Judul tabel', 'Menjelaskan isi tabel di bagian atas'],
          ['<thead>', 'Table head', 'Kelompok baris kepala kolom'],
          ['<tbody>', 'Table body', 'Kelompok baris isi data produk'],
          ['<tfoot>', 'Table foot', 'Kelompok baris ringkasan / total'],
          ['<tr>', 'Table row', 'Satu baris mendatar'],
          ['<th scope="col">', 'Table header kolom', 'Sel judul kolom (Kode, Produk, Harga, Stok)'],
          ['<td>', 'Table data', 'Sel isi data (contoh: Kopi Arabika Gayo)'],
          ['colspan="3"', 'Column span', 'Menggabungkan 3 sel kolom menjadi 1 sel lebar'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Tabel Katalog Produk Toko Karsa',
        language: 'html',
        caption:
          'Perhatikan bahwa setiap baris <tr> memiliki jumlah setara 4 kolom (termasuk colspan="3" di tfoot).',
        lines: [
          {
            code: '<table>',
            syntaxFocus: 'Pembuka tabel data',
            explanation:
              'Memulai blok data tabular daftar produk Toko Karsa.',
            whyUsed:
              'Menghubungkan setiap nama produk dengan kode, harga, dan stoknya dalam baris-kolom yang jelas.',
          },
          {
            code: '  <caption>Katalog Produk Toko Karsa</caption>',
            syntaxFocus: 'Judul tabel (<caption>)',
            explanation:
              'Memberi nama resmi pada tabel tepat setelah tag <table>.',
            whyUsed:
              'Membantu pengunjung dan pembaca layar mengetahui konteks data sebelum membaca baris pertama.',
          },
          {
            code: '  <thead><tr><th scope="col">Kode</th><th scope="col">Produk</th><th scope="col">Harga</th><th scope="col">Stok</th></tr></thead>',
            syntaxFocus: 'Kepala tabel & <th scope="col">',
            explanation:
              'Mendefinisikan 4 kolom utama dengan atribut scope="col" sebagai penanda judul kolom.',
            whyUsed:
              'Saat pembaca layar membacakan angka 45000, ia dapat menyebut bahwa itu berada di kolom "Harga".',
          },
          {
            code: '  <tbody>',
            syntaxFocus: 'Pembuka isi data (<tbody>)',
            explanation:
              'Mengelompokkan seluruh baris produk yang tersedia.',
            whyUsed:
              'Memisahkan baris data asli dari baris judul dan baris ringkasan.',
          },
          {
            code: '    <tr><th scope="row">KPI-01</th><td>Kopi Arabika Gayo</td><td>Rp 45.000</td><td>18</td></tr>',
            syntaxFocus: 'Baris data dengan <th scope="row"> & <td>',
            explanation:
              'Kode KPI-01 ditandai sebagai judul baris, diikuti 3 sel data <td> untuk nama, harga, dan stok.',
            whyUsed:
              'Mengaitkan seluruh data di baris ini langsung dengan kode unik KPI-01.',
          },
          {
            code: '    <tr><th scope="row">TEH-01</th><td>Teh Melati</td><td>Rp 25.000</td><td>24</td></tr>',
            syntaxFocus: 'Baris produk kedua',
            explanation:
              'Memiliki tepat 4 sel agar sejajar dengan 4 kolom pada <thead>.',
            whyUsed:
              'Menjaga konsistensi kolom di setiap baris data.',
          },
          {
            code: '  </tbody>',
            syntaxFocus: 'Penutup <tbody>',
            explanation:
              'Menandai akhir daftar baris produk.',
            whyUsed:
              'Menjaga struktur sebelum bagian ringkasan <tfoot>.',
          },
          {
            code: '  <tfoot><tr><th scope="row" colspan="3">Total Stok Tersedia</th><td>42</td></tr></tfoot>',
            syntaxFocus: 'Ringkasan <tfoot> & colspan="3"',
            explanation:
              'Satu sel judul melebar 3 kolom (Kode, Produk, Harga), lalu 1 sel <td> menampilkan total 42 (3 + 1 = 4 kolom).',
            whyUsed:
              'Menyajikan ringkasan rapi tanpa membuat kolom kosong berlebih.',
          },
          {
            code: '</table>',
            syntaxFocus: 'Penutup tabel',
            explanation:
              'Mengakhiri seluruh elemen tabel katalog.',
            whyUsed:
              'Menjaga nesting dokumen tetap sah.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m4-ex1',
          title: 'Kenali 4 Wadah Bagian Tabel',
          instruction:
            'Ganti tanda ??? dengan tag pembuka yang benar: <caption>, <thead>, <tbody>, atau <tfoot>.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan tag bagian tabel yang tepat\nconsole.log("Judul resmi tabel katalog:", "???");\nconsole.log("Bagian baris judul kolom:", "???");\nconsole.log("Bagian baris isi produk:", "???");\nconsole.log("Bagian baris ringkasan total stok:", "???");\n',
          expectedOutput: [
            'Judul resmi tabel katalog: <caption>',
            'Bagian baris judul kolom: <thead>',
            'Bagian baris isi produk: <tbody>',
            'Bagian baris ringkasan total stok: <tfoot>',
          ],
          hints: [
            'Judul tabel memakai <caption>, sedangkan kepala kolom memakai <thead>.',
            'Isi data produk memakai <tbody>, dan baris ringkasan akhir memakai <tfoot>.',
          ],
          solution:
            'console.log("Judul resmi tabel katalog:", "<caption>");\nconsole.log("Bagian baris judul kolom:", "<thead>");\nconsole.log("Bagian baris isi produk:", "<tbody>");\nconsole.log("Bagian baris ringkasan total stok:", "<tfoot>");',
        },
        {
          id: 'f02-m4-ex2',
          title: 'Hitung Atribut colspan yang Tepat',
          instruction:
            'Tabel katalog punya 4 kolom (Kode, Produk, Harga, Stok). Baris total punya 1 sel label di kiri dan 1 sel angka total di kanan. Ganti ??? di dalam tanda kutip tunggal dengan format atribut lengkap (contoh format: nama="nilai").',
          difficulty: 2,
          starterCode:
            "// Ganti ??? di dalam tanda kutip tunggal dengan atribut lengkap\nconsole.log('Sel label kiri melebar menutupi 3 kolom:', '???');\nconsole.log('Atribut scope untuk judul kolom:', '???');\nconsole.log('Atribut scope untuk judul baris:', '???');\n",
          expectedOutput: [
            'Sel label kiri melebar menutupi 3 kolom: colspan="3"',
            'Atribut scope untuk judul kolom: scope="col"',
            'Atribut scope untuk judul baris: scope="row"',
          ],
          hints: [
            'Karena total ada 4 kolom dan angka total memakai 1 kolom, sel label kiri membutuhkan colspan="3".',
            'Judul kolom memakai scope="col" dan judul baris memakai scope="row".',
          ],
          solution:
            'console.log(\'Sel label kiri melebar menutupi 3 kolom:\', \'colspan="3"\');\nconsole.log(\'Atribut scope untuk judul kolom:\', \'scope="col"\');\nconsole.log(\'Atribut scope untuk judul baris:\', \'scope="row"\');',
        },
        {
          id: 'f02-m4-ex3',
          title: 'Bedakan Baris dan Sel Data',
          instruction:
            'Ganti tanda ??? dengan <tr>, <th>, atau <td> sesuai perannya.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan tag baris atau sel tabel\nconsole.log("Pembungkus satu baris mendatar:", "???");\nconsole.log("Sel judul kolom atau baris:", "???");\nconsole.log("Sel isi data seperti Rp 45.000:", "???");\n',
          expectedOutput: [
            'Pembungkus satu baris mendatar: <tr>',
            'Sel judul kolom atau baris: <th>',
            'Sel isi data seperti Rp 45.000: <td>',
          ],
          hints: [
            'tr adalah singkatan table row (baris), th adalah table header (judul), dan td adalah table data (isi).',
          ],
          solution:
            'console.log("Pembungkus satu baris mendatar:", "<tr>");\nconsole.log("Sel judul kolom atau baris:", "<th>");\nconsole.log("Sel isi data seperti Rp 45.000:", "<td>");',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai <table> untuk menyusun layout seluruh halaman',
          mistake:
            'Menaruh menu navigasi, profil toko, dan kolom kanan di dalam sel tabel raksasa agar tampak sejajar.',
          industryFix:
            'Simpan <table> khusus untuk data baris-kolom seperti katalog harga dan laporan. Tata letak halaman responsif akan kita pelajari secara khusus di Fase 04.',
        },
        {
          title: 'Jumlah kolom tidak seimbang saat memakai colspan',
          mistake:
            'Menulis colspan="4" padahal di sebelah kanannya masih ada 1 sel <td> angka total sehingga muncul kolom ekstra yang mencuat keluar tabel.',
          industryFix:
            'Selalu jumlahkan nilai kolom tiap baris: jika tabel punya 4 kolom dan sudah ada 1 <td>, maka sel gabungan sisanya harus colspan="3" (3 + 1 = 4).',
        },
      ],
    },
    {
      id: 'f02-m5',
      code: '02.5',
      title: 'Form & Input Lengkap (form, label, input, select, textarea, button)',
      summary:
        'Setelah sub-modul ini kamu bisa membangun formulir HTML yang aksesibel dan siap pakai dengan form, label (for/id), berbagai tipe input, select, textarea, dan button (submit/button/reset).',
      estimatedMinutes: 135,
      paragraphs: [
        'Formulir adalah pintu utama interaksi pengguna—mulai dari halaman kontak, pendaftaran akun, pencarian produk, hingga input uang diterima di kasir Toko Karsa. Elemen pembungkusnya adalah <form action="#kontak" method="get">. Ingat pelajaran Fase 01: method="get" cocok untuk permintaan baca/pencarian maupun demo situs statis (aman di Live Server serta GitHub Pages Fase 08, dengan isian muncul di query URL), sedangkan method="post" dipakai nanti di Fase 13 saat sudah ada server backend untuk menyimpan pesan kontak atau pesanan.',
        'Setiap kolom isian wajib memiliki pasangan <label for="nama-id"> yang nilainya persis sama dengan atribut id pada elemen input. Ikatannya sangat bermanfaat: selain membantu pembaca layar membacakan keterangan kolom, saat pengguna mengklik tulisan label, kursor otomatis masuk ke kotak isian! Jangan lupa atribut name pada setiap input karena name adalah nama kunci data ketika formulir dikirim ke server, serta atribut required untuk mewajibkan pengisian dasar.',
        'HTML menyediakan banyak jenis kontrol siap pakai: <input type="text"> (teks singkat), type="email" (format email), type="number" (angka dengan batas min/max), type="tel" (nomor telepon), type="password" (teks tersembunyi titik), type="checkbox" (centang banyak pilihan), dan type="radio" (satu pilihan dari kelompok ber-name sama). Untuk menu tarik-turun gunakan <select> berisi <option>; untuk pesan panjang beberapa baris gunakan <textarea>.',
        'Terakhir, perhatikan tiga jenis tombol <button>: type="submit" untuk mengirim formulir, type="reset" untuk mengosongkan kembali isian, dan type="button" untuk aksi netral yang tidak mengirim form. Perlu waspada: di dalam <form>, tombol <button> tanpa atribut type secara bawaan dianggap type="submit" oleh browser—biasakan selalu menulis atribut type secara tegas. Catatan praktik: Live Server di VS Code maupun GitHub Pages (Fase 08) hanya server statis tanpa backend (backend baru dibangun di Fase 13), sehingga mengirim method="post" ke /kontak akan memunculkan error 405 Method Not Allowed; karena itu contoh kode, misi, dan proyek mini Lab di fase ini konsisten memakai action="#kontak" method="get" agar aman diuji dan menampilkan query di bilah alamat. Coba sendiri: buat form kontak Toko Karsa, klik teks labelnya, lalu coba tekan tombol Kirim saat kolom wajib masih kosong untuk melihat pesan validasi bawaan browser.',
      ],
      analogy:
        'Bayangkan formulir HTML seperti kertas pesanan di kedai Toko Karsa. Kertas pembungkusnya adalah <form>, tulisan "Nama Pembeli:" yang dicetak di samping garis isian adalah <label>, garis isiannya adalah <input> (atau kotak pilihan <select>), nama kolom di belakang layar adalah atribut name, tanda bintang wajib diisi adalah required, dan menyerahkan kertas ke kasir adalah <button type="submit">.',
      bullets: [
        'Pasangkan <label for="x"> dengan <input id="x"> memakai nilai yang persis sama agar aksesibel dan area klik lebih luas.',
        'Setiap kolom isian wajib diberi atribut name agar data memiliki kunci saat dikirim.',
        'Pilih tipe input sesuai data: text, email, number (min/max), tel, password, checkbox, atau radio (sama name dalam satu grup).',
        'Gunakan <select> + <option> untuk pilihan daftar tertutup, dan <textarea> untuk pesan panjang.',
        'Selalu tulis atribut type pada <button> di dalam <form> (submit, button, atau reset), karena default-nya adalah submit.',
      ],
      table: {
        caption: 'Tabel 2.5 — Pilihan Kontrol Formulir HTML5 yang Paling Sering Dipakai',
        headers: ['Elemen / Type', 'Kegunaan', 'Atribut Pendukung Penting'],
        rows: [
          ['<input type="text">', 'Teks satu baris (nama, alamat singkat)', 'id, name, placeholder, required'],
          ['<input type="email">', 'Alamat email dengan cek format dasar', 'id, name, placeholder, required'],
          ['<input type="number">', 'Angka (jumlah beli, uang tunai)', 'id, name, min, max, required'],
          ['<input type="tel">', 'Nomor telepon / WhatsApp', 'id, name, placeholder'],
          ['<input type="password">', 'Kata sandi (karakter disamarkan)', 'id, name, required'],
          ['<input type="checkbox">', 'Pilihan ya/tidak atau banyak centang', 'id, name, value'],
          ['<input type="radio">', 'Pilih tepat 1 dari beberapa opsi', 'id, name (harus sama per grup), value'],
          ['<select> + <option>', 'Menu pilihan dropdown', 'id, name, value pada option'],
          ['<textarea>', 'Teks panjang banyak baris (pesan/catatan)', 'id, name, rows, required'],
          ['<button type="...">', 'Tombol aksi (submit / reset / button)', 'type eksplisit'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Form Kontak & Pesan Toko Karsa',
        language: 'html',
        caption:
          'Setiap elemen memiliki pasangan label for/id, atribut name yang jelas, dan tombol bertipe eksplisit.',
        lines: [
          {
            code: '<form action="#kontak" method="get">',
            syntaxFocus: 'Elemen <form>, action & method="get"',
            explanation:
              'Mengelompokkan seluruh isian kontak dan mengarahkannya ke #kontak memakai method HTTP GET yang aman di situs statis.',
            whyUsed:
              'Konsisten dengan Lab & GitHub Pages (Fase 08) agar tidak memunculkan error 405 di server statis, sekaligus mendukung tekan Enter di dalam form. method="post" dipakai nanti saat backend siap di Fase 13.',
          },
          {
            code: '  <label for="nama-lengkap">Nama Lengkap</label>',
            syntaxFocus: 'Pasangan <label for="...">',
            explanation:
              'Mengikat teks label ke kotak input yang memiliki id="nama-lengkap".',
            whyUsed:
              'Mengklik label langsung memindahkan kursor ke input dan membantu pembaca layar menyebut fungsi kotak.',
          },
          {
            code: '  <input id="nama-lengkap" name="nama" type="text" placeholder="Contoh: Siti Aminah" required />',
            syntaxFocus: 'id, name, type, placeholder & required',
            explanation:
              'id terikat dengan label; name="nama" adalah kunci datanya; placeholder memberi contoh samar; required mewajibkan pengisian.',
            whyUsed:
              'Menjaga data penting tidak terkirim kosong sekaligus ramah bagi pengguna.',
          },
          {
            code: '  <label for="jumlah-paket">Jumlah Paket (1–50)</label>',
            syntaxFocus: 'Label untuk input angka',
            explanation:
              'Menjelaskan rentang angka yang valid sebelum pengguna mengetik.',
            whyUsed:
              'Kejelasan batas angka mengurangi kesalahan pengisian sejak awal.',
          },
          {
            code: '  <input id="jumlah-paket" name="jumlah" type="number" min="1" max="50" required />',
            syntaxFocus: 'type="number" dengan min & max',
            explanation:
              'Membatasi isian hanya angka dari 1 sampai 50 dan memunculkan papan angka di ponsel.',
            whyUsed:
              'Validasi dasar bawaan HTML mencegah angka negatif atau nol saat memesan paket.',
          },
          {
            code: '  <label for="topik-pesan">Topik</label>',
            syntaxFocus: 'Label untuk menu dropdown',
            explanation:
              'Mengikat keterangan ke elemen <select> di bawahnya.',
            whyUsed:
              'Semua jenis kontrol form—bukan hanya input—tetap wajib memiliki label.',
          },
          {
            code: '  <select id="topik-pesan" name="topik"><option value="katalog">Tanya Katalog</option><option value="pesanan">Pesanan Besar</option></select>',
            syntaxFocus: 'Elemen <select> & <option>',
            explanation:
              'Menyajikan daftar pilihan tertutup. Nilai di atribut value adalah teks ringkas yang dikirim.',
            whyUsed:
              'Mencegah salah ketik untuk pilihan kategori yang sudah ditentukan toko.',
          },
          {
            code: '  <label for="isi-pesan">Pesan</label>',
            syntaxFocus: 'Label untuk <textarea>',
            explanation:
              'Mengikat label ke kotak pesan multi-baris.',
            whyUsed:
              'Memperjelas area penulisan catatan pesanan atau pertanyaan pelanggan.',
          },
          {
            code: '  <textarea id="isi-pesan" name="pesan" rows="4" required></textarea>',
            syntaxFocus: 'Elemen <textarea> (bukan void element)',
            explanation:
              'Menyediakan kotak input setinggi 4 baris teks. Perhatikan <textarea> selalu memiliki tag penutup.',
            whyUsed:
              'Cocok untuk kalimat panjang yang tidak muat dalam satu baris <input type="text">.',
          },
          {
            code: '  <button type="submit">Kirim Pesan</button>',
            syntaxFocus: 'Tombol submit eksplisit',
            explanation:
              'Memicu pengecekan atribut required/min/max lalu mengirim formulir saat diklik atau ditekan Enter.',
            whyUsed:
              'Jauh lebih benar dan ramah keyboard dibanding elemen teks biasa.',
          },
          {
            code: '  <button type="reset">Kosongkan</button>',
            syntaxFocus: 'Tombol reset eksplisit',
            explanation:
              'Mengembalikan seluruh kolom isian di dalam formulir ke keadaan awal tanpa mengirim data.',
            whyUsed:
              'Menulis type="reset" mencegah tombol ini salah dianggap sebagai tombol kirim (submit).',
          },
          {
            code: '</form>',
            syntaxFocus: 'Penutup formulir',
            explanation:
              'Menutup kelompok kontrol formulir kontak Toko Karsa.',
            whyUsed:
              'Memastikan tombol submit hanya memproses isian yang berada di dalam form ini.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m5-ex1',
          title: 'Pasangkan Label dengan Input Secara Benar',
          instruction:
            'Sebuah input memiliki atribut id="email-pembeli". Ganti tanda ??? di dalam kutip tunggal: baris 1 tulis atribut lengkap (contoh: for="..."), sedangkan baris 2 dan 3 cukup nama atributnya saja.',
          difficulty: 1,
          starterCode:
            "// Ganti ??? di dalam tanda kutip tunggal\nconsole.log('Atribut pengikat pada <label>:', '???');\nconsole.log('Atribut kunci data saat form dikirim:', '???');\nconsole.log('Atribut wajib diisi:', '???');\n",
          expectedOutput: [
            'Atribut pengikat pada <label>: for="email-pembeli"',
            'Atribut kunci data saat form dikirim: name',
            'Atribut wajib diisi: required',
          ],
          hints: [
            'Di HTML, atribut for pada <label> harus sama persis dengan id pada <input>: for="email-pembeli".',
            'Kunci data memakai atribut name, sedangkan validasi wajib diisi memakai required.',
          ],
          solution:
            'console.log(\'Atribut pengikat pada <label>:\', \'for="email-pembeli"\');\nconsole.log(\'Atribut kunci data saat form dikirim:\', \'name\');\nconsole.log(\'Atribut wajib diisi:\', \'required\');',
        },
        {
          id: 'f02-m5-ex2',
          title: 'Pilih Tipe Input & Kontrol yang Tepat',
          instruction:
            'Ganti tanda ??? dengan jenis kontrol yang paling cocok: email, number, radio, atau textarea.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? sesuai jenis data yang dimasukkan pelanggan\nconsole.log("Alamat surel pelanggan:", "???");\nconsole.log("Jumlah bungkus kopi (1 sampai 50):", "???");\nconsole.log("Pilih 1 metode antar (Kurir/Ambil):", "???");\nconsole.log("Catatan pesanan panjang banyak baris:", "???");\n',
          expectedOutput: [
            'Alamat surel pelanggan: email',
            'Jumlah bungkus kopi (1 sampai 50): number',
            'Pilih 1 metode antar (Kurir/Ambil): radio',
            'Catatan pesanan panjang banyak baris: textarea',
          ],
          hints: [
            'Input surel memakai email, input angka memakai number.',
            'Memilih tepat 1 dari beberapa opsi memakai radio, dan teks panjang banyak baris memakai textarea.',
          ],
          solution:
            'console.log("Alamat surel pelanggan:", "email");\nconsole.log("Jumlah bungkus kopi (1 sampai 50):", "number");\nconsole.log("Pilih 1 metode antar (Kurir/Ambil):", "radio");\nconsole.log("Catatan pesanan panjang banyak baris:", "textarea");',
        },
        {
          id: 'f02-m5-ex3',
          title: 'Bedakan Tiga Nilai Atribut type pada Button',
          instruction:
            'Ganti tanda ??? dengan submit, reset, atau button.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai perilaku tombol di dalam <form>\nconsole.log("Nilai default <button> tanpa type di dalam <form>:", "???");\nconsole.log("Untuk mengosongkan kembali isi form:", "???");\nconsole.log("Tombol biasa yang tidak mengirim form:", "???");\n',
          expectedOutput: [
            'Nilai default <button> tanpa type di dalam <form>: submit',
            'Untuk mengosongkan kembali isi form: reset',
            'Tombol biasa yang tidak mengirim form: button',
          ],
          hints: [
            'Di dalam <form>, tombol tanpa atribut type otomatis berlaku sebagai submit.',
            'Gunakan reset untuk mengosongkan isian dan button untuk tombol netral.',
          ],
          solution:
            'console.log("Nilai default <button> tanpa type di dalam <form>:", "submit");\nconsole.log("Untuk mengosongkan kembali isi form:", "reset");\nconsole.log("Tombol biasa yang tidak mengirim form:", "button");',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai placeholder sebagai pengganti <label>',
          mistake:
            'Hanya menaruh placeholder="Nama Anda" tanpa elemen <label>, sehingga begitu pengguna mulai mengetik, petunjuk kolom menghilang dan pembaca layar tidak punya label tetap.',
          industryFix:
            'Selalu sediakan <label for="..."> yang terlihat jelas untuk setiap kolom input; gunakan placeholder hanya sebagai contoh tambahan singkat.',
        },
        {
          title: 'Menulis <button> di dalam <form> tanpa atribut type',
          mistake:
            'Menaruh tombol biasa "Hapus Pilihan" di dalam <form> tanpa type="button", sehingga saat diklik form malah ikut terkirim.',
          industryFix:
            'Selalu tulis type="submit", type="button", atau type="reset" secara tegas pada setiap elemen <button>.',
        },
      ],
    },
    {
      id: 'f02-m6',
      code: '02.6',
      title: 'Meta, Aksesibilitas & SEO Dasar',
      summary:
        'Setelah sub-modul ini kamu bisa melengkapi tag meta penting di <head>, menerapkan aksesibilitas dasar bagi semua pengguna, serta membangun fondasi SEO yang bersih.',
      estimatedMinutes: 120,
      paragraphs: [
        'Bagian <head> memang tidak terlihat di area tengah halaman, tetapi perannya sangat besar bagi cara browser menampilkan situs dan cara mesin pencari meringkasnya. Empat pengaturan wajib yang selalu hadir di proyek nyata adalah atribut lang="id" pada <html>, <meta charset="UTF-8" />, <meta name="viewport" content="width=device-width, initial-scale=1.0" /> (agar layar ponsel menampilkan ukuran huruf normal, bukan tampilan desktop yang dikecilkan), serta <title> yang unik dan <meta name="description" content="..." />.',
        'Aksesibilitas (sering disingkat a11y) berarti memastikan website tetap nyaman digunakan oleh semua orang—termasuk pengguna yang hanya memakai keyboard atau memakai pembaca layar. Kebiasaan dasarnya sudah kita pelajari: beri teks alt yang bermakna pada gambar informatif (dan tulis alt="" kosong untuk gambar murni hiasan agar tidak membebani pembaca layar), pasangkan <label for> ke setiap kolom form, jaga urutan heading tidak melompat (<h1> lalu <h2> lalu <h3>, jangan lompat dari <h1> langsung ke <h4>), dan gunakan elemen asli seperti <button> atau <a> agar fokus tombol Tab dan Enter bekerja otomatis.',
        'Kabar baiknya, SEO dasar (Search Engine Optimization—cara agar halaman mudah dipahami dan ditemukan mesin pencari) berjalan sejalan dengan HTML semantik dan aksesibilitas. Judul <title> yang deskriptif, meta description yang jujur, struktur heading yang urut, teks tautan yang jelas (hindari sekadar "klik di sini"), serta atribut alt pada gambar membantu mesin pencari maupun manusia memahami isi halaman Toko Karsa.',
        'Coba sendiri: buka halaman web buatanmu di browser, letakkan mouse di samping, lalu tekan tombol Tab berkali-kali. Pastikan setiap tautan dan tombol interaktif bisa dijangkau dengan urutan yang masuk akal dan diaktifkan memakai Enter. Periksa juga judul tab browser sudah berubah sesuai <title> yang kamu tulis.',
      ],
      analogy:
        'Tag meta di <head> ibarat sampul depan dan sinopsis belakang sebuah buku: pembaca melihat judul (<title>) dan ringkasan (<meta description>) sebelum memutuskan membuka isinya. Sementara aksesibilitas seperti menyediakan jalur landai, papan penunjuk besar, dan tulisan jelas di Toko Karsa—tidak hanya membantu pelanggan berkebutuhan khusus, tetapi membuat semua pelanggan merasa nyaman.',
      bullets: [
        'Paket dasar <head>: <meta charset="UTF-8" />, <meta name="viewport" content="width=device-width, initial-scale=1.0" />, <title> unik, dan <meta name="description">.',
        'Isi alt gambar dengan penjelasan singkat yang bermakna; pakai alt="" kosong khusus untuk gambar murni dekorasi.',
        'Jangan melompati tingkat heading (<h1> -> <h2> -> <h3>).',
        'Gunakan <button> untuk aksi dan <a href> untuk pindah halaman agar navigasi keyboard (Tab/Enter) bekerja otomatis.',
        'Tulis teks tautan yang jelas (contoh: "Lihat Katalog Toko Karsa"), bukan teks kabur seperti "klik di sini".',
      ],
      table: {
        caption: 'Tabel 2.6 — Checklist Meta, Aksesibilitas & SEO Dasar',
        headers: ['Praktik', 'Contoh Penerapan', 'Manfaat Utama'],
        rows: [
          ['Bahasa dokumen', '<html lang="id">', 'Pelafalan pembaca layar & bahasa pencarian akurat'],
          ['Viewport responsif', '<meta name="viewport" content="width=device-width, initial-scale=1.0" />', 'Skala halaman normal di layar ponsel/tablet'],
          ['Judul & deskripsi', '<title> & <meta name="description">', 'Ringkasan jelas di tab browser & hasil pencarian'],
          ['Teks alternatif gambar', 'alt="Kopi Arabika Gayo 250g"', 'Terbaca saat gambar gagal muat & oleh pembaca layar'],
          ['Urutan heading rapi', 'h1 -> h2 -> h3', 'Peta isi halaman mudah dipindai manusia & mesin'],
          ['Teks tautan bermakna', '<a href="./tentang.html">Profil Toko Karsa</a>', 'Tujuan tautan jelas tanpa membaca kalimat sekitar'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Bagian <head> & Contoh Aksesibilitas Bersih',
        language: 'html',
        caption:
          'Paduan pengaturan meta penting dan penerapan aksesibilitas dasar pada halaman Toko Karsa.',
        lines: [
          {
            code: '<!DOCTYPE html>',
            syntaxFocus: 'Deklarasi standar HTML5',
            explanation:
              'Mengaktifkan mode standar modern pada browser sebelum elemen akar <html> dibuka.',
            whyUsed:
              'Mencegah browser jatuh ke Quirks Mode yang dapat mengacaukan tampilan.',
          },
          {
            code: '<html lang="id">',
            syntaxFocus: 'Atribut bahasa dokumen (lang)',
            explanation:
              'Menetapkan Bahasa Indonesia sebagai bahasa utama isi halaman.',
            whyUsed:
              'Mendukung aksesibilitas pembaca layar dan pengindeksan bahasa oleh mesin pencari.',
          },
          {
            code: '  <head>',
            syntaxFocus: 'Awal wadah metadata',
            explanation:
              'Menampung informasi pengaturan dokumen untuk browser dan mesin pencari.',
            whyUsed:
              'Menjaga pengaturan terpisah rapi dari konten utama.',
          },
          {
            code: '    <meta charset="UTF-8" />',
            syntaxFocus: 'Standar karakter UTF-8',
            explanation:
              'Memastikan seluruh huruf, angka, dan tanda baca tampil akurat.',
            whyUsed:
              'Mencegah teks rusak atau simbol tak terbaca di berbagai perangkat.',
          },
          {
            code: '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
            syntaxFocus: 'Meta viewport wajib ponsel',
            explanation:
              'Menyesuaikan lebar halaman dengan lebar asli layar perangkat pada skala awal 1.0.',
            whyUsed:
              'Mencegah browser ponsel mengecilkan halaman menjadi huruf sangat kecil.',
          },
          {
            code: '    <title>Katalog Kopi &amp; Roti — Toko Karsa</title>',
            syntaxFocus: 'Judul unik (<title>) & entitas &amp;',
            explanation:
              'Judul ringkas yang menjelaskan isi spesifik halaman ini. Tanda & di dalam teks HTML ditulis &amp;.',
            whyUsed:
              'Sangat membantu navigasi tab browser dan judul pada hasil pencarian.',
          },
          {
            code: '    <meta name="description" content="Daftar harga kopi arabika, teh melati, dan roti segar Toko Karsa beserta formulir kontak." />',
            syntaxFocus: 'Meta description',
            explanation:
              'Ringkasan 1 kalimat yang jujur tentang isi halaman.',
            whyUsed:
              'Sering dipakai mesin pencari sebagai cuplikan penjelasan di bawah judul halaman.',
          },
          {
            code: '  </head>',
            syntaxFocus: 'Penutup <head>',
            explanation:
              'Mengakhiri metadata sebelum bagian <body>.',
            whyUsed:
              'Menjaga struktur dokumen sesuai standar HTML5.',
          },
          {
            code: '  <body><h1>Katalog Toko Karsa</h1><h2>Minuman Hangat</h2><img src="./gambar/divider.svg" alt="" /></body>',
            syntaxFocus: 'Heading berurutan & alt="" dekoratif',
            explanation:
              'Heading turun bertahap (h1 -> h2). Gambar garis hiasan murni diberi alt="" agar dilewati pembaca layar.',
            whyUsed:
              'Aksesibilitas rapi tanpa memenuhi pembaca layar dengan keterangan tidak penting.',
          },
          {
            code: '</html>',
            syntaxFocus: 'Penutup elemen akar </html>',
            explanation:
              'Menutup keseluruhan dokumen HTML5 agar seluruh tag pembuka memiliki pasangan penutup yang sah.',
            whyUsed:
              'Menjaga validitas struktur dokumen dari baris pertama hingga terakhir.',
          },
        ],
      },
      exercises: [
        {
          id: 'f02-m6-ex1',
          title: 'Lengkapi 3 Tag Meta Utama di <head>',
          instruction:
            'Ganti tanda ??? dengan nilai yang sesuai untuk halaman berbahasa Indonesia yang ramah layar ponsel.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan nilai atribut yang tepat\nconsole.log("Nilai atribut lang untuk Bahasa Indonesia:", "???");\nconsole.log("Nilai atribut charset standar:", "???");\nconsole.log("Nama meta agar skala halaman pas di layar ponsel:", "???");\n',
          expectedOutput: [
            'Nilai atribut lang untuk Bahasa Indonesia: id',
            'Nilai atribut charset standar: UTF-8',
            'Nama meta agar skala halaman pas di layar ponsel: viewport',
          ],
          hints: [
            'Kode bahasa Indonesia adalah id, dan pengkodean karakter standar adalah UTF-8.',
            'Meta pengatur skala layar ponsel memakai name="viewport".',
          ],
          solution:
            'console.log("Nilai atribut lang untuk Bahasa Indonesia:", "id");\nconsole.log("Nilai atribut charset standar:", "UTF-8");\nconsole.log("Nama meta agar skala halaman pas di layar ponsel:", "viewport");',
        },
        {
          id: 'f02-m6-ex2',
          title: 'Tentukan Atribut alt yang Tepat',
          instruction:
            'Ganti tanda ??? di dalam tanda kutip tunggal dengan cara mengisi alt yang benar: alt="" atau deskriptif.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? di dalam tanda kutip tunggal dengan alt="" atau deskriptif\nconsole.log(\'Gambar garis pemisah murni hiasan:\', \'???\');\nconsole.log(\'Foto kemasan Kopi Arabika Gayo 250g:\', \'???\');\n',
          expectedOutput: [
            'Gambar garis pemisah murni hiasan: alt=""',
            'Foto kemasan Kopi Arabika Gayo 250g: deskriptif',
          ],
          hints: [
            'Gambar murni hiasan tetap punya atribut alt tetapi dibiarkan kosong: alt="".',
            'Gambar yang membawa informasi harus diberi penjelasan deskriptif singkat.',
          ],
          solution:
            'console.log(\'Gambar garis pemisah murni hiasan:\', \'alt=""\');\nconsole.log(\'Foto kemasan Kopi Arabika Gayo 250g:\', \'deskriptif\');',
        },
        {
          id: 'f02-m6-ex3',
          title: 'Perbaiki Urutan Heading Tanpa Melompat',
          instruction:
            'Setelah <h1>Toko Karsa</h1>, untuk judul bagian utama dan sub-bagiannya, tingkat heading apa yang benar? Ganti ??? dengan tag pembukanya.',
          difficulty: 2,
          starterCode:
            '// Urutan heading harus berjenjang tanpa melompat tingkat\nconsole.log("Judul bagian Katalog Produk di bawah <h1>:", "???");\nconsole.log("Sub-bagian Minuman Kopi di bawah judul Katalog:", "???");\n',
          expectedOutput: [
            'Judul bagian Katalog Produk di bawah <h1>: <h2>',
            'Sub-bagian Minuman Kopi di bawah judul Katalog: <h3>',
          ],
          hints: [
            'Jangan melompat dari <h1> langsung ke <h4>.',
            'Turun satu langkah berurutan: <h1> -> <h2> -> <h3>.',
          ],
          solution:
            'console.log("Judul bagian Katalog Produk di bawah <h1>:", "<h2>");\nconsole.log("Sub-bagian Minuman Kopi di bawah judul Katalog:", "<h3>");',
        },
      ],
      pitfalls: [
        {
          title: 'Melompati urutan heading demi ukuran huruf',
          mistake:
            'Memasang <h4> setelah <h1> hanya karena huruf <h4> terlihat lebih kecil di layar.',
          industryFix:
            'Jaga urutan struktur <h1> -> <h2> -> <h3> secara konsisten. Pengaturan ukuran huruf akan dipelajari terpisah pada Fase 03.',
        },
        {
          title: 'Menulis teks tautan tidak jelas seperti "klik di sini"',
          mistake:
            'Membuat tautan <a href="./katalog.html">klik di sini</a> sehingga pengguna pembaca layar yang melompat antar-tautan tidak tahu ke mana tautan itu menuju.',
          industryFix:
            'Tuliskan tujuan tautan langsung di teksnya, misalnya <a href="./katalog.html">Lihat katalog produk Toko Karsa</a>.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Kerangka Halaman Statis Toko Karsa',
    fileName: 'halaman-tokokarsa.html',
    language: 'html',
    context:
      'Isi 6 bagian kosong berurutan pada dokumen HTML5 utuh berikut: atribut bahasa dokumen, landmark isi utama, teks pengganti gambar, penggabungan 3 kolom tabel, pengait label input, dan tipe tombol kirim form.',
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: '<!DOCTYPE html>' }] },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '<html ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '="id">' },
        ],
      },
      { lineNumber: 3, parts: [{ type: 'text', value: '  <head><meta charset="UTF-8" /><title>Toko Karsa</title></head>' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: '  <body>' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: '    <' }, { type: 'blank', blankId: 'b2' }, { type: 'text', value: '>' }] },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '      <img src="./gambar/kopi-arabika.svg" ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '="Kopi Arabika Gayo" />' },
        ],
      },
      { lineNumber: 7, parts: [{ type: 'text', value: '      <table>' }] },
      { lineNumber: 8, parts: [{ type: 'text', value: '        <thead><tr><th>Kode</th><th>Produk</th><th>Harga</th><th>Stok</th></tr></thead>' }] },
      { lineNumber: 9, parts: [{ type: 'text', value: '        <tbody><tr><td>KPI-01</td><td>Kopi Gayo</td><td>Rp 45.000</td><td>42</td></tr></tbody>' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '        <tfoot><tr><th scope="row" ' }, { type: 'blank', blankId: 'b4' }, { type: 'text', value: '="3">Total Stok</th><td>42</td></tr></tfoot>' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '      </table>' }] },
      { lineNumber: 12, parts: [{ type: 'text', value: '      <form action="#kontak" method="get">' }] },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: '        <label ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '="nama">Nama Lengkap</label>' },
        ],
      },
      { lineNumber: 14, parts: [{ type: 'text', value: '        <input id="nama" name="nama" type="text" required />' }] },
      {
        lineNumber: 15,
        parts: [
          { type: 'text', value: '        <button type="' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '">Kirim Pesan</button>' },
        ],
      },
      { lineNumber: 16, parts: [{ type: 'text', value: '      </form>' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: '    </main>' }] },
      { lineNumber: 18, parts: [{ type: 'text', value: '  </body>' }] },
      { lineNumber: 19, parts: [{ type: 'text', value: '</html>' }] },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'atribut',
        acceptedAnswers: ['lang'],
        hint: 'Atribut pada elemen <html> untuk menyatakan bahasa dokumen.',
        widthCh: 9,
      },
      b2: {
        id: 'b2',
        placeholder: 'tag',
        acceptedAnswers: ['main'],
        hint: 'Tag semantik untuk isi utama halaman (ditutup </main> di baris 17).',
        widthCh: 7,
      },
      b3: {
        id: 'b3',
        placeholder: 'atribut',
        acceptedAnswers: ['alt'],
        hint: 'Atribut teks pengganti wajib pada elemen <img>.',
        widthCh: 9,
      },
      b4: {
        id: 'b4',
        placeholder: 'atribut',
        acceptedAnswers: ['colspan'],
        hint: 'Atribut sel tabel untuk menggabungkan 3 kolom mendatar.',
        widthCh: 10,
      },
      b5: {
        id: 'b5',
        placeholder: 'atribut',
        acceptedAnswers: ['for'],
        hint: 'Atribut HTML pada <label> untuk mengikat ke id input.',
        widthCh: 9,
      },
      b6: {
        id: 'b6',
        placeholder: 'tipe',
        acceptedAnswers: ['submit'],
        hint: 'Nilai atribut type agar tombol mengirim formulir.',
        widthCh: 9,
      },
    },
    expectedOutput: [
      'Dokumen HTML5 memakai atribut lang="id", <head>, <body>, dan landmark <main>.',
      'Gambar memiliki atribut alt dan tabel lengkap memakai colspan="3".',
      'Formulir kontak memasangkan <label for="nama"> dengan <button type="submit">.',
    ],
  },
  scratchMission: {
    title: 'Bangun Halaman Statis Toko Karsa dari Nol',
    milestoneName: 'Milestone 02 · Halaman Statis Toko Karsa (Profil, Tabel Katalog & Form Kontak)',
    scenario:
      'Susun dokumen HTML5 utuh untuk Toko Karsa yang berisi pengaturan meta dasar, struktur semantik lengkap, gambar dengan teks alternatif, tabel katalog produk memakai thead/tbody/tfoot + colspan, serta form kontak aksesibel.',
    fileName: 'toko-karsa.html',
    requirements: [
      'Mulai dengan <!DOCTYPE html>, <html lang="id">, <meta charset="UTF-8" />, dan meta viewport.',
      'Gunakan struktur semantik: <header>, <nav>, <main>, <section>, dan <footer>.',
      'Sertakan minimal satu gambar <img> dengan path relatif dan atribut alt deskriptif.',
      'Sertakan tabel katalog dengan <caption>, <thead>, <tbody>, <tfoot>, dan colspan.',
      'Sertakan <form> kontak dengan <label for="..."> terhubung ke input dan <button type="submit">.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Tulis Kerangka Dokumen & Meta Viewport',
        instruction:
          'Mulai file dengan deklarasi HTML5 modern, tag pembuka dokumen berbahasa Indonesia, lalu isi bagian head dengan charset, viewport, dan judul halaman.',
        whyItMatters:
          'Menjamin browser berjalan pada mode standar modern dan teks terbaca normal di layar ponsel.',
        syntaxTip:
          '<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Toko Karsa</title>\n  </head>',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Susun Kepala, Area Inti & Gambar Produk',
        instruction:
          'Di dalam body, tambahkan bagian kepala toko lengkap dengan judul utama dan menu tautan, lalu buka pembungkus isi utama dan pasang satu gambar lokal beserta deskripsi teksnya.',
        whyItMatters:
          'Struktur semantik membuat isi halaman jelas bagi pengunjung, keyboard, dan pembaca layar.',
        syntaxTip:
          '<header><h1>Toko Karsa</h1></header>\n<main>\n  <img src="./gambar/kopi-arabika.svg" alt="Cangkir kopi arabika Toko Karsa" />\n</main>',
        ruleIds: ['r3', 'r4', 'r5', 'r9'],
      },
      {
        stepNumber: 3,
        title: 'Bangun Tabel Katalog Produk',
        instruction:
          'Buat tabel daftar produk yang memisahkan bagian kepala kolom, isi daftar barang, dan ringkasan akhir menggunakan penggabungan kolom.',
        whyItMatters:
          'Pemisahan bagian tabel dan judul kolom memudahkan pembacaan harga serta stok barang.',
        syntaxTip:
          '<table>\n  <caption>Katalog Toko Karsa</caption>\n  <thead><tr><th scope="col">Produk</th><th scope="col">Harga</th><th scope="col">Stok</th></tr></thead>\n  <tbody><tr><td>Kopi Gayo</td><td>Rp 45.000</td><td>18</td></tr></tbody>\n  <tfoot><tr><th scope="row" colspan="2">Total</th><td>18</td></tr></tfoot>\n</table>',
        ruleIds: ['r6'],
      },
      {
        stepNumber: 4,
        title: 'Tambahkan Formulir Kontak Aksesibel',
        instruction:
          'Lengkapi halaman dengan formulir kontak yang memasangkan keterangan teks dengan kolom isian melalui atribut pengait, serta tombol pengirim bertipe eksplisit.',
        whyItMatters:
          'Memastikan formulir ramah keyboard dan mudah dioperasikan semua pengguna.',
        syntaxTip:
          '<form action="#kontak" method="get">\n  <label for="nama">Nama</label>\n  <input id="nama" name="nama" type="text" required />\n  <button type="submit">Kirim</button>\n</form>',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode:
      '<!-- Proyek Mini Halaman Statis Toko Karsa -->\n<!-- Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri. -->\n<!-- Tulis seluruh kerangka dokumen HTML5 Anda di bawah baris ini. -->\n',
    solutionCode:
      '<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <meta name="description" content="Profil, katalog produk, dan kontak resmi Toko Karsa." />\n    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>\n  </head>\n  <body>\n    <header>\n      <h1>Toko Karsa</h1>\n      <nav aria-label="Navigasi utama">\n        <a href="#profil">Profil</a>\n        <a href="#katalog">Katalog</a>\n        <a href="#kontak">Kontak</a>\n      </nav>\n    </header>\n    <main>\n      <section id="profil">\n        <h2>Profil Toko</h2>\n        <p>Menyajikan kopi pilihan, teh melati, dan roti segar sejak 2020.</p>\n        <img src="./gambar/kopi-arabika.svg" alt="Ilustrasi cangkir kopi arabika hangat Toko Karsa" width="160" height="120" />\n      </section>\n      <section id="katalog">\n        <h2>Katalog Produk</h2>\n        <table>\n          <caption>Daftar Harga &amp; Stok Toko Karsa</caption>\n          <thead>\n            <tr>\n              <th scope="col">Kode</th>\n              <th scope="col">Produk</th>\n              <th scope="col">Harga</th>\n              <th scope="col">Stok</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <th scope="row">KPI-01</th>\n              <td>Kopi Arabika Gayo</td>\n              <td>Rp 45.000</td>\n              <td>18</td>\n            </tr>\n            <tr>\n              <th scope="row">TEH-01</th>\n              <td>Teh Melati</td>\n              <td>Rp 25.000</td>\n              <td>24</td>\n            </tr>\n          </tbody>\n          <tfoot>\n            <tr>\n              <th scope="row" colspan="3">Total Stok Tersedia</th>\n              <td>42</td>\n            </tr>\n          </tfoot>\n        </table>\n      </section>\n      <section id="kontak">\n        <h2>Hubungi Kami</h2>\n        <form action="#kontak" method="get">\n          <label for="nama">Nama Lengkap</label>\n          <input id="nama" name="nama" type="text" required />\n          <label for="email">Email</label>\n          <input id="email" name="email" type="email" required />\n          <label for="pesan">Pesan</label>\n          <textarea id="pesan" name="pesan" rows="4" required></textarea>\n          <button type="submit">Kirim Pesan</button>\n        </form>\n      </section>\n    </main>\n    <footer>\n      <p>&copy; 2026 Toko Karsa — Bandung</p>\n    </footer>\n  </body>\n</html>',
    rules: [
      {
        id: 'r1',
        label: 'Memulai dokumen dengan <!DOCTYPE html>',
        anyPatterns: ['<!doctype html>'],
      },
      {
        id: 'r2',
        label: 'Menyertakan tag meta viewport untuk layar ponsel',
        anyPatterns: ['name="viewport"'],
      },
      {
        id: 'r3',
        label: 'Menggunakan elemen semantik <header>',
        anyPatterns: ['<header>', '<header '],
      },
      {
        id: 'r4',
        label: 'Menggunakan elemen semantik <main>',
        anyPatterns: ['<main>', '<main '],
      },
      {
        id: 'r5',
        label: 'Menyertakan gambar <img> dengan atribut alt',
        anyPatterns: ['<img'],
        allPatterns: ['<img', 'alt="'],
      },
      {
        id: 'r6',
        label: 'Menyusun tabel lengkap (<thead>, <tbody>, <tfoot> & colspan)',
        anyPatterns: ['<thead>'],
        allPatterns: ['<thead>', '<tbody>', '<tfoot>', 'colspan='],
      },
      {
        id: 'r7',
        label: 'Menyertakan <form> dengan <label for="...">',
        anyPatterns: ['<form'],
        allPatterns: ['<form', '<label for="'],
      },
      {
        id: 'r8',
        label: 'Menambahkan tombol pengirim <button type="submit">',
        anyPatterns: ['type="submit"'],
      },
      {
        id: 'r9',
        label: 'Menyertakan navigasi <nav> dan penutup <footer>',
        anyPatterns: ['<nav'],
        allPatterns: ['<nav', '<footer'],
      },
    ],
    expectedOutput: [
      'Halaman statis Toko Karsa lengkap:',
      '  - Deklarasi HTML5, meta viewport, dan judul tab jelas',
      '  - Struktur semantik (<header>, <nav>, <main>, <section>, <footer>)',
      '  - Gambar dengan path relatif & atribut alt',
      '  - Tabel katalog memakai <caption>, <thead>, <tbody>, <tfoot> & colspan',
      '  - Form kontak dengan <label for="..."> dan <button type="submit">',
    ],
  },
  quiz: [
    {
      id: 'f02-q1',
      question:
        'Apa peran utama baris <!DOCTYPE html> di bagian paling atas sebuah file HTML?',
      options: [
        'Memberi tahu browser agar memakai mode standar HTML5 modern',
        'Membuat tulisan otomatis berwarna biru',
        'Mengunduh gambar dari internet secara otomatis',
        'Mengunci password formulir kontak',
      ],
      correctIndex: 0,
      explanation:
        'Baris <!DOCTYPE html> mengaktifkan Standards Mode sehingga browser membaca struktur dokumen mengikuti spesifikasi HTML5 modern.',
    },
    {
      id: 'f02-q2',
      question:
        'Manakah kelompok elemen yang seluruhnya termasuk void element (tidak memiliki tag penutup)?',
      options: [
        '<p>, <h1>, <div>',
        '<meta>, <br>, <img>, <input>',
        '<a>, <button>, <textarea>',
        '<header>, <main>, <footer>',
      ],
      correctIndex: 1,
      explanation:
        'Void element seperti <meta>, <br>, <hr>, <img>, dan <input> tidak menampung konten di dalamnya sehingga tidak memiliki tag penutup.',
    },
    {
      id: 'f02-q3',
      question:
        'File halaman/kontak.html ingin menampilkan gambar dari folder gambar/kopi.svg yang berada sejajar dengan folder halaman/. Path relatif mana yang benar?',
      options: [
        './kopi.svg',
        'C:\\Users\\Budi\\gambar\\kopi.svg',
        '../gambar/kopi.svg',
        '../../gambar/kopi.svg',
      ],
      correctIndex: 2,
      explanation:
        'Karena berada di dalam subfolder halaman/, tanda ../ menaikkan posisi satu tingkat ke folder proyek lalu masuk ke gambar/kopi.svg.',
    },
    {
      id: 'f02-q4',
      question:
        'Atribut apa yang sebaiknya ditambahkan saat membuat tautan <a href="..." target="_blank"> ke website lain?',
      options: [
        'required',
        'colspan="2"',
        'scope="col"',
        'rel="noopener noreferrer"',
      ],
      correctIndex: 3,
      explanation:
        'Kombinasi rel="noopener noreferrer" menjaga keamanan tab asal ketika tautan eksternal dibuka pada tab baru.',
    },
    {
      id: 'f02-q5',
      question:
        'Manakah pernyataan yang paling tepat mengenai elemen semantik <main>?',
      options: [
        'Hanya boleh ada satu <main> aktif per halaman untuk membungkus konten inti',
        'Boleh dipasang sebanyak 5 kali dalam satu halaman',
        'Hanya dipakai untuk menyimpan menu navigasi',
        'Sama persis kegunaannya dengan tag <br>',
      ],
      correctIndex: 0,
      explanation:
        'Landmark <main> menandai area isi paling inti dari satu halaman, sehingga sebaiknya hanya ada satu <main> aktif agar navigasi aksesibilitas akurat.',
    },
    {
      id: 'f02-q6',
      question:
        'Kapan elemen <article> lebih tepat digunakan dibandingkan <section>?',
      options: [
        'Saat menggabungkan dua kolom tabel harga',
        'Saat membungkus unit konten yang utuh dan tetap bermakna bila dibaca sendiri (seperti satu kartu promo produk atau artikel)',
        'Saat membuat catatan hak cipta di bawah halaman',
        'Saat menyimpan pengaturan viewport di dalam <head>',
      ],
      correctIndex: 1,
      explanation:
        '<article> cocok untuk konten mandiri yang bisa dipindahkan ke tempat lain tanpa kehilangan maknanya, sedangkan <section> mengelompokkan topik di dalam halaman.',
    },
    {
      id: 'f02-q7',
      question:
        'Sebuah tabel katalog memiliki 4 kolom. Pada baris <tfoot> terdapat satu sel judul di kiri dan satu sel angka total di kanan. Nilai colspan mana yang benar untuk sel judul kiri?',
      options: ['colspan="1"', 'colspan="2"', 'colspan="3"', 'colspan="4"'],
      correctIndex: 2,
      explanation:
        'Jumlah kolom harus seimbang di setiap baris. Karena sel angka total mengambil 1 kolom, sel judul kiri wajib membentang 3 kolom (3 + 1 = 4).',
    },
    {
      id: 'f02-q8',
      question:
        'Mengapa kita wajib memasangkan <label for="email-user"> dengan <input id="email-user"> pada formulir?',
      options: [
        'Supaya teks label otomatis berubah menjadi tombol kirim',
        'Karena tanpa label, tag <title> tidak akan muncul di browser',
        'Agar halaman dapat menyimpan gambar tanpa atribut alt',
        'Agar pembaca layar memahami fungsi kolom dan mengklik teks label langsung memfokuskan kursor ke kotak input',
      ],
      correctIndex: 3,
      explanation:
        'Ikatan for dan id memperluas area klik untuk pengguna serta memberikan deskripsi resmi kolom bagi teknologi pembaca layar.',
    },
    {
      id: 'f02-q9',
      question:
        'Di dalam elemen <form>, kamu menulis <button>Batal</button> tanpa atribut type. Apa perilaku bawaan browser saat tombol itu diklik?',
      options: [
        'Mengosongkan semua kolom (reset)',
        'Mengirim formulir karena perilaku bawaannya adalah type="submit"',
        'Tidak melakukan apa-apa',
        'Menghapus seluruh file HTML di komputer',
      ],
      correctIndex: 1,
      explanation:
        'Di dalam <form>, elemen <button> tanpa atribut type secara otomatis dianggap type="submit". Karena itu selalu tulis type="button", type="reset", atau type="submit" secara tegas.',
    },
    {
      id: 'f02-q10',
      question:
        'Manakah alasan utama menyertakan <meta name="viewport" content="width=device-width, initial-scale=1.0" /> di dalam <head>?',
      options: [
        'Agar gambar otomatis berubah menjadi tabel',
        'Agar warna judul otomatis berganti setiap hari',
        'Agar layar ponsel menampilkan halaman dalam skala normal, bukan versi desktop yang diperkecil',
        'Agar file tidak perlu disimpan dengan Ctrl + S',
      ],
      correctIndex: 2,
      explanation:
        'Tanpa meta viewport, browser ponsel biasanya mengecilkan seluruh halaman agar muat selebar layar desktop sehingga huruf menjadi sangat kecil dan sulit dibaca.',
    },
  ],
};
