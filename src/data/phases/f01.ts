import type { RawPhaseModule } from '../../types';

export const PHASE_F01: RawPhaseModule = {
  id: 1,
  blockId: 'A',
  status: 'ready',
  layer: 'Blok A · Fondasi',
  title: 'Cara Kerja Internet & Browser',
  shortTitle: 'Internet & Browser',
  subtitle:
    'Memahami hubungan client–server (request–response), anatomi URL, domain & DNS, HTTP versi ringan (GET/POST, status 200/404/500, HTTPS), pengenalan DevTools (Elements, Console, Network), dan alur lengkap dari mengetik URL hingga halaman tampil di layar.',
  estimatedMinutes: 480,
  posMilestone:
    'Investigasi 1 situs nyata di DevTools (catatan 5 request & status code)',
  objectives: [
    'Menjelaskan peran Client, Server, Request, dan Response saat pengguna membuka sebuah halaman web.',
    'Membedah bagian-bagian URL (protokol, domain, path, query, dan fragment #) serta menjelaskan fungsi DNS menerjemahkan domain ke alamat IP.',
    'Membedakan HTTP GET dan POST secara sederhana, membaca arti status code 200, 404, dan 500, serta memahami alasan wajib memakai HTTPS.',
    'Menggunakan tiga tab utama Browser DevTools (Elements, Console, dan Network) untuk memeriksa situs nyata dengan aman.',
    'Merangkum urutan lengkap yang terjadi sejak mengetik URL hingga halaman selesai tampil di layar (DNS, TCP, TLS, HTML, aset pendukung, dan render).',
    'Menyelesaikan proyek mini investigasi 1 situs nyata di DevTools dan mencatat 5 request beserta status code-nya.',
  ],
  submodules: [
    {
      id: 'f01-m1',
      code: '01.1',
      title: 'Client & Server: Pola Request–Response',
      summary:
        'Setelah sub-modul ini kamu bisa menjelaskan peran Client dan Server serta pola percakapan Request–Response saat sebuah halaman web dibuka.',
      estimatedMinutes: 85,
      paragraphs: [
        'Di Fase 00 kamu sudah mengenal tiga lapisan besar aplikasi web: Frontend di browser, Backend di server, dan Database sebagai gudang data. Sekarang kita melihat bagaimana browser di laptopmu benar-benar berbicara dengan komputer server di tempat lain lewat internet. Pola komunikasi utama yang dipakai seluruh website di dunia disebut Client–Server.',
        'Dalam pola ini, Client adalah pihak yang meminta layanan—biasanya browser seperti Chrome, Edge, atau Firefox di laptop maupun ponsel pengguna. Server adalah komputer lain yang menyala terus selama 24 jam di pusat data untuk menunggu permintaan masuk, menyiapkan data, lalu mengirim jawaban kembali. Komunikasi antara keduanya selalu berpasangan: Client mengirim Request (permintaan), lalu Server membalas dengan Response (jawaban).',
        'Satu hal yang sering mengejutkan pemula adalah bahwa membuka satu halaman web biasanya tidak cukup dengan satu request saja. Ketika kasir membuka halaman katalog TokoKarsa POS, browser awalnya meminta satu file kerangka halaman (HTML). Setelah membaca file itu, browser menemukan petunjuk bahwa halaman membutuhkan file gaya (CSS), file logika (JS), serta beberapa gambar produk. Browser pun otomatis mengirim beberapa request tambahan secara paralel (hampir bersamaan) agar seluruh tampilan hadir utuh.',
        'Coba sendiri: buka satu halaman situs berita atau toko online di browser. Amati apakah teks utamanya muncul lebih dulu sementara gambarnya menyusul sepersekian detik kemudian. Itu bukti nyata bahwa browser sedang mengirim beberapa request terpisah ke server.',
      ],
      analogy:
        'Bayangkan memesan makanan lewat layanan pesan antar. Kamu di rumah adalah Client yang membutuhkan makanan. Daftar pesanan yang kamu kirim adalah Request. Warung atau dapur yang menerima pesanan lalu memasaknya adalah Server. Makanan yang diantar kembali ke rumahmu adalah Response. Satu kali makan siang pun bisa berisi beberapa pesanan terpisah—makanan utama, minuman, dan camilan.',
      bullets: [
        'Client adalah perangkat/browser pengguna yang memulai permintaan ke internet.',
        'Server adalah komputer pelayan yang selalu hidup untuk menerima permintaan dan mengirim jawaban.',
        'Setiap komunikasi web mengikuti pola berpasangan: Request (minta) lalu Response (jawab).',
        'Membuka satu halaman web utuh biasanya memicu banyak request sekaligus (HTML, CSS, JS, dan gambar).',
      ],
      table: {
        caption: 'Tabel 1.1 — Peran Empat Komponen Dasar Komunikasi Web',
        headers: ['Istilah', 'Peran di Internet', 'Analogi Pesan Antar', 'Contoh di TokoKarsa POS'],
        rows: [
          ['Client', 'Pihak peminta data/halaman', 'Pelanggan di rumah', 'Browser di laptop kasir'],
          ['Request', 'Pesan permintaan dari Client', 'Daftar pesanan yang dikirim', 'Meminta halaman katalog kopi'],
          ['Server', 'Komputer penerima & pengolah permintaan', 'Warung / dapur penyedia', 'Komputer pusat TokoKarsa'],
          ['Response', 'Pesan balasan dari Server', 'Makanan yang dikirim balik', 'File halaman katalog & foto produk'],
        ],
      },
      dissectedCode: {
        title: 'Bedah 5 Langkah Request–Response Saat Membuka Katalog TokoKarsa',
        language: 'text',
        caption:
          'Klik tiap baris untuk melihat alur percakapan dari browser kasir ke server dan kembali ke layar.',
        lines: [
          {
            code: '1. [Client] Kasir membuka alamat katalog TokoKarsa di browser',
            syntaxFocus: 'Client memulai aksi',
            explanation:
              'Browser di laptop kasir bersiap mengirimkan permintaan karena pengguna mengetik alamat atau mengklik tautan.',
            whyUsed:
              'Server tidak mengirim halaman secara tiba-tiba; percakapan selalu diawali oleh Client.',
          },
          {
            code: '2. [Request 1] Browser -> Server: "Tolong kirim halaman katalog"',
            syntaxFocus: 'Permintaan awal (Request)',
            explanation:
              'Browser mengirim pesan singkat lewat jaringan internet menuju server TokoKarsa.',
            whyUsed:
              'Menentukan halaman atau data apa yang sedang dibutuhkan oleh pengguna.',
          },
          {
            code: '3. [Server] Server memeriksa permintaan & menyiapkan file HTML',
            syntaxFocus: 'Pemrosesan di sisi Server',
            explanation:
              'Komputer server menerima permintaan, mencari file halaman katalog yang diminta, lalu membungkusnya sebagai balasan.',
            whyUsed:
              'Server menjaga agar setiap permintaan dilayani secara tertib dan konsisten.',
          },
          {
            code: '4. [Response 1] Server -> Browser: Kirim file kerangka HTML',
            syntaxFocus: 'Balasan (Response)',
            explanation:
              'Server mengirim kembali jawaban berisi kerangka teks halaman beserta penanda apakah permintaan berhasil.',
            whyUsed:
              'Browser butuh kerangka HTML ini terlebih dahulu untuk tahu isi dan kebutuhan halaman.',
          },
          {
            code: '5. [Request 2, 3, 4] Browser minta CSS, JS & gambar produk',
            syntaxFocus: 'Banyak request untuk satu halaman',
            explanation:
              'Saat membaca file HTML, browser meminta file pendukung agar warna, tombol, dan foto kopi tampil lengkap.',
            whyUsed:
              'Memecah file membuat tampilan lebih rapi, mudah dirawat, dan bisa dimuat secara bertahap.',
          },
        ],
      },
      exercises: [
        {
          id: 'f01-m1-ex1',
          title: 'Cocokkan Analogi Pesan Antar dengan Peran Web',
          instruction:
            'Ganti tanda ??? pada empat baris di bawah dengan salah satu istilah berikut (perhatikan huruf besar awal): Client, Request, Server, atau Response.',
          difficulty: 1,
          starterCode:
            '// Di Fase 01 kamu belum menulis JavaScript.\n// Cukup ganti tulisan ??? di dalam tanda kutip dengan jawabanmu lalu klik "Jalankan".\nconsole.log("Pelanggan di rumah:", "???");\nconsole.log("Pesanan makanan:", "???");\nconsole.log("Warung atau dapur:", "???");\nconsole.log("Makanan yang dikirim balik:", "???");\n',
          expectedOutput: [
            'Pelanggan di rumah: Client',
            'Pesanan makanan: Request',
            'Warung atau dapur: Server',
            'Makanan yang dikirim balik: Response',
          ],
          hints: [
            'Pelanggan yang memulai permintaan berperan sebagai Client, sedangkan pesan yang dikirim adalah Request.',
            'Warung yang melayani adalah Server, dan makanan yang dikirim balik adalah Response.',
          ],
          solution:
            'console.log("Pelanggan di rumah:", "Client");\nconsole.log("Pesanan makanan:", "Request");\nconsole.log("Warung atau dapur:", "Server");\nconsole.log("Makanan yang dikirim balik:", "Response");',
        },
        {
          id: 'f01-m1-ex2',
          title: 'Bedakan Perangkat Client vs Server',
          instruction:
            'Ganti tanda ??? dengan Client atau Server sesuai peran perangkatnya.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Client atau Server\nconsole.log("Browser di laptop kasir:", "???");\nconsole.log("Komputer pusat penyedia data:", "???");\n',
          expectedOutput: [
            'Browser di laptop kasir: Client',
            'Komputer pusat penyedia data: Server',
          ],
          hints: [
            'Perangkat yang dipakai pengguna untuk membuka website adalah Client.',
            'Komputer di pusat data yang hidup 24 jam melayani permintaan adalah Server.',
          ],
          solution:
            'console.log("Browser di laptop kasir:", "Client");\nconsole.log("Komputer pusat penyedia data:", "Server");',
        },
        {
          id: 'f01-m1-ex3',
          title: 'Urutkan 4 Langkah Pola Request–Response',
          instruction:
            'Lengkapi pihak atau tahap yang tepat pada alur berikut. Ganti ??? dengan: Client, Request, Server, atau Response.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai urutan komunikasi web\nconsole.log("Langkah 1 (ketik alamat situs):", "???");\nconsole.log("Langkah 2 (kirim permintaan halaman):", "???");\nconsole.log("Langkah 3 (siapkan data yang diminta):", "???");\nconsole.log("Langkah 4 (kirim balasan ke browser):", "???");\n',
          expectedOutput: [
            'Langkah 1 (ketik alamat situs): Client',
            'Langkah 2 (kirim permintaan halaman): Request',
            'Langkah 3 (siapkan data yang diminta): Server',
            'Langkah 4 (kirim balasan ke browser): Response',
          ],
          hints: [
            'Alur selalu dimulai oleh Client yang mengetik alamat lalu mengirim Request.',
            'Setelah Server mengolah permintaan, hasilnya dikembalikan dalam bentuk Response.',
          ],
          solution:
            'console.log("Langkah 1 (ketik alamat situs):", "Client");\nconsole.log("Langkah 2 (kirim permintaan halaman):", "Request");\nconsole.log("Langkah 3 (siapkan data yang diminta):", "Server");\nconsole.log("Langkah 4 (kirim balasan ke browser):", "Response");',
        },
      ],
      pitfalls: [
        {
          title: 'Mengira halaman web hanya tersimpan di dalam browser',
          mistake:
            'Menganggap seluruh data produk dan nota kasir sudah tertanam di browser sejak laptop dinyalakan.',
          industryFix:
            'Browser (Client) hanya meminta dan menampilkan data; sumber data dan file resmi disimpan di komputer Server yang dihubungi lewat Request–Response.',
        },
        {
          title: 'Mengira 1 kali klik tautan selalu hanya 1 request',
          mistake:
            'Terkejut saat nanti melihat puluhan baris muncul sekaligus di tab Network (fitur pemeriksa jaringan di browser yang akan dipelajari di 01.4) ketika membuka satu halaman sederhana.',
          industryFix:
            'Pahami sejak awal bahwa satu halaman web memanggil banyak aset terpisah seperti HTML, CSS, JavaScript, dan gambar.',
        },
      ],
    },
    {
      id: 'f01-m2',
      code: '01.2',
      title: 'Anatomi URL, Domain & DNS',
      summary:
        'Setelah sub-modul ini kamu bisa membedah bagian-bagian URL (protokol, domain, path, query, dan fragment #) serta menjelaskan peran DNS menerjemahkan domain ke alamat IP.',
      estimatedMinutes: 95,
      paragraphs: [
        'Setiap halaman dan file di internet memiliki alamat unik yang disebut URL (Uniform Resource Locator). Bila kita perhatikan alamat seperti https://tokokarsa.id/katalog/kopi?kategori=arabika&halaman=2#promo, sebenarnya URL tersebut bukan satu kalimat acak, melainkan gabungan lima bagian yang masing-masing punya tugas jelas.',
        'Bagian pertama adalah protokol (https://) yang menentukan aturan komunikasi dan keamanan. Bagian kedua adalah domain atau host (tokokarsa.id) yang menunjukkan nama situs tujuan. Bagian ketiga adalah path (/katalog/kopi) yang menunjuk lokasi halaman atau sumber daya tertentu di dalam situs. Bagian keempat adalah query string yang diawali tanda tanya (?kategori=arabika&halaman=2) untuk mengirim filter pencarian berupa pasangan kunci dan nilai yang dipisahkan tanda &. Bagian kelima adalah fragment atau hash (#promo) yang berfungsi menggeser layar ke bagian tertentu di browser dan TIDAK pernah dikirim ke server.',
        'Walau manusia nyaman menghafal nama domain seperti tokokarsa.id, komputer di internet sebenarnya berkomunikasi memakai deretan angka unik yang disebut Alamat IP (contoh alamat dokumentasi: 203.0.113.10). Di sinilah DNS (Domain Name System) bekerja. DNS adalah buku telepon raksasa milik internet yang menerjemahkan nama domain ramah manusia menjadi alamat IP numerik agar browser tahu persis ke komputer mana request harus dikirim.',
        'Coba sendiri: buka satu halaman pencarian produk di toko online mana pun, lalu amati bilah alamat browser. Pisahkan mana bagian protokolnya, mana domainnya, mana path-nya, dan perhatikan apakah muncul tanda tanya (?) berisi kata kunci pencarianmu di bagian query.',
      ],
      analogy:
        'URL mirip seperti alamat paket lengkap: protokol adalah cara pengiriman (kurir bersegel), domain adalah nama gedung tujuan, path adalah lantai dan nomor ruangan di gedung itu, query adalah catatan filter tambahan ("tolong pilih kotak warna hijau"), sedangkan fragment (#) adalah catatan pribadi untuk dirimu sendiri setelah paket sampai. Sementara DNS seperti daftar kontak di ponsel: kamu cukup mengetik nama "Toko Karsa", lalu ponsel otomatis mencari nomor telepon angkanya.',
      bullets: [
        'Lima bagian URL: protokol (https://), domain (tokokarsa.id), path (/katalog/kopi), query (?kunci=nilai), dan fragment (#promo).',
        'Pasangan kunci=nilai di query dipisahkan oleh tanda & ketika ada lebih dari satu filter.',
        'Fragment (#) hanya dibaca oleh browser untuk melompat ke bagian halaman dan TIDAK dikirim ke server.',
        'Alamat IP adalah identitas angka milik server di internet (contoh IP dokumentasi: 203.0.113.10).',
        'DNS berperan seperti buku telepon yang menerjemahkan nama domain menjadi alamat IP.',
      ],
      table: {
        caption: 'Tabel 1.2 — Anatomi Lengkap URL TokoKarsa POS',
        headers: ['Bagian URL', 'Contoh Potongan', 'Fungsi Utama', 'Dikirim ke Server?'],
        rows: [
          ['Protokol', 'https://', 'Menentukan aturan & keamanan jalur kirim', 'Dipakai untuk koneksi'],
          ['Domain / Host', 'tokokarsa.id', 'Nama situs tujuan yang mudah diingat manusia', 'Ya (diterjemahkan DNS)'],
          ['Path', '/katalog/kopi', 'Menunjuk lokasi halaman di dalam situs', 'Ya'],
          ['Query String', '?kategori=arabika&halaman=2', 'Mengirim filter tambahan (pasangan kunci=nilai)', 'Ya'],
          ['Fragment / Hash', '#promo', 'Penanda posisi/bagian lokal di layar browser', 'Tidak (lokal saja)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah URL & Penerjemahan DNS Langkah demi Langkah',
        language: 'text',
        caption:
          'Klik tiap baris untuk memahami arti setiap potongan URL serta cara DNS menemukan alamat angka server.',
        lines: [
          {
            code: 'https://  -> Protokol aman (HTTPS)',
            syntaxFocus: 'Skema / Protokol',
            explanation:
              'Memberi tahu browser untuk menghubungi server menggunakan aturan komunikasi web yang diamankan (detail HTTP dan HTTPS dibahas di sub-modul 01.3).',
            whyUsed:
              'Melindungi data pengguna selama perjalanan di jaringan internet.',
          },
          {
            code: 'tokokarsa.id  -> Domain (nama ramah manusia)',
            syntaxFocus: 'Domain / Host',
            explanation:
              'Nama situs tujuan yang jauh lebih mudah diingat dan diketik dibandingkan deretan angka IP.',
            whyUsed:
              'Pengguna cukup menghafal merek toko tanpa menghafal alamat angka server.',
          },
          {
            code: 'DNS lookup: tokokarsa.id -> 203.0.113.10',
            syntaxFocus: 'Peran DNS & Alamat IP (contoh dokumentasi)',
            explanation:
              'Browser bertanya ke buku telepon DNS untuk mendapatkan alamat IP numerik tempat server tokokarsa.id berada. (203.0.113.10 adalah contoh alamat IP khusus dokumentasi.)',
            whyUsed:
              'Jaringan internet mengarahkan paket data berdasarkan alamat IP, bukan berdasarkan nama kata.',
          },
          {
            code: '/katalog/kopi  -> Path lokasi halaman',
            syntaxFocus: 'Path',
            explanation:
              'Menunjukkan halaman spesifik yang diminta di dalam server TokoKarsa, mirip konsep jalur folder.',
            whyUsed:
              'Satu domain bisa memiliki banyak halaman berbeda seperti /katalog, /keranjang, dan /bantuan.',
          },
          {
            code: '?kategori=arabika&halaman=2  -> Query string filter',
            syntaxFocus: 'Tanda ? pembuka & pemisah &',
            explanation:
              'Diawali tanda tanya (?), lalu berisi dua pasangan kunci=nilai: kategori bernilai arabika, dan halaman bernilai 2.',
            whyUsed:
              'Memungkinkan pengguna menyaring hasil atau berpindah halaman sambil tetap bisa membagikan tautannya.',
          },
          {
            code: '#promo  -> Fragment lokal di browser',
            syntaxFocus: 'Tanda # (Hash / Fragment)',
            explanation:
              'Memberi tahu browser agar otomatis menggulir halaman ke bagian bertanda promo setelah selesai dimuat.',
            whyUsed:
              'Tidak pernah dikirim ke server; murni dipakai oleh browser untuk kenyamanan navigasi lokal.',
          },
        ],
      },
      exercises: [
        {
          id: 'f01-m2-ex1',
          title: 'Bedah 4 Bagian Utama URL TokoKarsa',
          instruction:
            'Perhatikan URL: https://tokokarsa.id/katalog/kopi?kategori=arabika — ganti tanda ??? dengan potongan persis dari URL tersebut.',
          difficulty: 1,
          starterCode:
            '// Potong bagian URL https://tokokarsa.id/katalog/kopi?kategori=arabika\nconsole.log("Protokol:", "???");\nconsole.log("Domain:", "???");\nconsole.log("Path:", "???");\nconsole.log("Query:", "???");\n',
          expectedOutput: [
            'Protokol: https://',
            'Domain: tokokarsa.id',
            'Path: /katalog/kopi',
            'Query: ?kategori=arabika',
          ],
          hints: [
            'Protokol mencakup https://, dan domain adalah nama situs tanpa garis miring di belakang.',
            'Path diawali garis miring (/katalog/kopi), sedangkan query diawali tanda tanya (?kategori=arabika).',
          ],
          solution:
            'console.log("Protokol:", "https://");\nconsole.log("Domain:", "tokokarsa.id");\nconsole.log("Path:", "/katalog/kopi");\nconsole.log("Query:", "?kategori=arabika");',
        },
        {
          id: 'f01-m2-ex2',
          title: 'Kenali Domain, Alamat IP & DNS',
          instruction:
            'Ganti tanda ??? dengan istilah yang tepat: Domain, Alamat IP, atau DNS.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Domain, Alamat IP, atau DNS\nconsole.log("Nama mudah diingat manusia:", "???");\nconsole.log("Alamat angka milik server:", "???");\nconsole.log("Penerjemah domain ke alamat IP:", "???");\n',
          expectedOutput: [
            'Nama mudah diingat manusia: Domain',
            'Alamat angka milik server: Alamat IP',
            'Penerjemah domain ke alamat IP: DNS',
          ],
          hints: [
            'Contoh Domain adalah tokokarsa.id; contoh Alamat IP dokumentasi adalah 203.0.113.10.',
            'Sistem buku telepon internet yang menghubungkan keduanya disebut DNS.',
          ],
          solution:
            'console.log("Nama mudah diingat manusia:", "Domain");\nconsole.log("Alamat angka milik server:", "Alamat IP");\nconsole.log("Penerjemah domain ke alamat IP:", "DNS");',
        },
        {
          id: 'f01-m2-ex3',
          title: 'Baca Pasangan Kunci & Nilai pada Query String',
          instruction:
            'Dari query ?kategori=arabika&halaman=2, ganti ??? dengan kunci filter, nilai filter, dan nilai halaman.',
          difficulty: 2,
          starterCode:
            '// Baca pasangan kunci=nilai dari ?kategori=arabika&halaman=2\nconsole.log("Kunci filter:", "???");\nconsole.log("Nilai filter:", "???");\nconsole.log("Nilai halaman:", "???");\n',
          expectedOutput: [
            'Kunci filter: kategori',
            'Nilai filter: arabika',
            'Nilai halaman: 2',
          ],
          hints: [
            'Pada pasangan pertama kategori=arabika, sisi kiri (=) adalah kunci dan sisi kanan adalah nilainya.',
            'Tanda & memisahkan pasangan pertama dari pasangan kedua (halaman=2).',
          ],
          solution:
            'console.log("Kunci filter:", "kategori");\nconsole.log("Nilai filter:", "arabika");\nconsole.log("Nilai halaman:", "2");',
        },
        {
          id: 'f01-m2-ex4',
          title: 'Bagian URL yang Tidak Dikirim ke Server',
          instruction:
            'Dari URL https://tokokarsa.id/katalog#promo, identifikasi bagian yang TIDAK dikirim ke server. Ganti ??? pertama dengan potongan URL-nya (#promo atau /katalog), dan ??? kedua dengan salah satu pilihan: "Hanya dibaca browser" atau "Disimpan di server".',
          difficulty: 2,
          starterCode:
            '// Perhatikan URL https://tokokarsa.id/katalog#promo\nconsole.log("Bagian yang tidak dikirim ke server:", "???");\nconsole.log("Alasan singkat:", "???");\n',
          expectedOutput: [
            'Bagian yang tidak dikirim ke server: #promo',
            'Alasan singkat: Hanya dibaca browser',
          ],
          hints: [
            'Cari bagian yang diawali tanda pagar (#).',
            'Bagian ini hanya dipakai oleh browser untuk menggulir ke posisi tertentu di halaman.',
          ],
          solution:
            'console.log("Bagian yang tidak dikirim ke server:", "#promo");\nconsole.log("Alasan singkat:", "Hanya dibaca browser");',
        },
      ],
      pitfalls: [
        {
          title: 'Mengira tanda pagar (#) ikut dikirim ke server',
          mistake:
            'Menaruh informasi filter atau kata kunci pencarian di belakang # lalu berharap server membacanya.',
          industryFix:
            'Gunakan path (/katalog/kopi) atau query (?kategori=arabika) untuk informasi yang memang harus diterima server; # hanya untuk navigasi lokal di browser.',
        },
        {
          title: 'Tertukar antara tanda ? dan tanda & pada query',
          mistake:
            'Menulis dua tanda tanya seperti ?kategori=arabika?halaman=2 sehingga filter kedua gagal dibaca.',
          industryFix:
            'Tanda ? hanya ditulis satu kali di awal query; seluruh filter berikutnya dipisahkan memakai tanda &.',
        },
        {
          title: 'Salah ketik satu huruf pada domain',
          mistake:
            'Mengetik tokokarsaa.id lalu mengira server sedang rusak padahal sebenarnya browser gagal menemukan alamatnya.',
          industryFix:
            'Saat muncul pesan situs tidak ditemukan, periksa ejaan domain terlebih dahulu sebelum mencurigai masalah lain.',
        },
      ],
    },
    {
      id: 'f01-m3',
      code: '01.3',
      title: 'HTTP Versi Ringan: GET, POST, Status Code & HTTPS',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan HTTP GET dan POST, membaca arti status code 200, 404, dan 500, serta memahami mengapa HTTPS wajib dipakai.',
      estimatedMinutes: 100,
      paragraphs: [
        'Setelah DNS menemukan alamat IP server, browser dan server membutuhkan bahasa aturan yang seragam agar isi pesan bisa saling dipahami. Bahasa itulah yang disebut HTTP (HyperText Transfer Protocol). Setiap pesan HTTP punya bagian header (label atau catatan ringkas di bagian atas pesan seperti metode, alamat, dan status) sebelum isi utamanya. Di Fase 01 ini kita cukup mempelajari versi ringannya yang paling sering muncul sehari-hari; metode HTTP lain serta detail lengkap header akan dipelajari mendalam di Fase 13.',
        'Setiap request HTTP membawa satu kata kerja (method) yang menjelaskan tujuan permintaan. Dua method utama yang wajib kamu kenal sekarang adalah GET dan POST. GET dipakai untuk meminta atau membaca halaman maupun data tanpa mengubah isi server—contohnya membuka daftar produk atau membaca artikel. POST dipakai untuk mengirim data baru agar diproses atau disimpan oleh server—contohnya mengirim formulir pesanan baru di TokoKarsa atau mengirim formulir login kasir.',
        'Saat membalas, server selalu menyertakan Status Code berisi 3 angka agar browser langsung tahu hasilnya. Tiga angka paling penting untuk pemula adalah 200 (OK — permintaan berhasil dan data dikirim), 404 (Not Found — alamat halaman atau data yang diminta tidak ditemukan), dan 500 (Internal Server Error — terjadi gangguan di dalam program server). Cara termudah menghafalnya adalah melihat angka pertamanya: kepala 2xx berarti berhasil, kepala 4xx berarti masalah ada di sisi permintaan atau alamat yang dikirim, dan kepala 5xx berarti masalah ada di sisi server.',
        'Terakhir, perhatikan huruf S di akhir HTTPS (HyperText Transfer Protocol Secure). HTTP polos mengirim pesan secara terbuka sehingga mudah diintip orang lain di jaringan Wi-Fi publik. HTTPS membungkus pesan HTTP dengan enkripsi pengaman (TLS — lapisan keamanan yang dibahas di 01.5) sehingga data penting seperti password kasir dan catatan pesanan berubah menjadi sandi acak selama di perjalanan. Coba sendiri: lihat bilah alamat browser saat membuka situs bank, marketplace, atau web belajar ini—pastikan semuanya memakai HTTPS dan bukan HTTP polos.',
      ],
      analogy:
        'Anggap HTTP seperti aturan surat-menyurat resmi. GET seperti mengirim kartu pos untuk meminta brosur katalog gratis, sedangkan POST seperti mengirim amplop formulir pendaftaran berisi data baru. Status code adalah stempel balasan dari kantor tujuan: 200 berarti "beres, ini barangnya", 404 berarti "alamat ruang yang kamu cari tidak ada", dan 500 berarti "maaf, mesin di dapur kami sedang rusak". Sementara HTTPS seperti mengunci surat di dalam amplop baja bergembok agar tidak bisa diintip kurir.',
      bullets: [
        'GET dipakai untuk meminta/membaca halaman atau data; POST dipakai untuk mengirim data baru agar diproses atau disimpan.',
        'Status 200 berarti sukses (OK), 404 berarti tidak ditemukan (Not Found), dan 500 berarti gangguan internal server.',
        'Aturan cepat kepala angka status: 2xx berhasil, 4xx salah di permintaan/alamat, 5xx gangguan di sisi server.',
        'HTTPS menambahkan lapisan enkripsi (TLS) di atas HTTP agar data aman saat melewati jaringan Wi-Fi publik.',
        'Metode HTTP lain dan detail lengkap header akan dipelajari lebih mendalam nanti di Fase 13.',
      ],
      table: {
        caption: 'Tabel 1.3 — Ringkasan HTTP Versi Ringan untuk Pemula',
        headers: ['Konsep HTTP', 'Arti Singkat', 'Contoh Nyata di TokoKarsa POS'],
        rows: [
          ['GET', 'Meminta / membaca halaman atau data', 'Membuka halaman katalog produk kopi'],
          ['POST', 'Mengirim data baru ke server', 'Mengirim formulir pesanan atau login kasir'],
          ['Status 200 (2xx)', 'Berhasil diproses (OK)', 'Halaman katalog berhasil tampil lengkap'],
          ['Status 404 (4xx)', 'Alamat / data tidak ditemukan', 'Membuka /halaman-tidak-ada yang keliru'],
          ['Status 500 (5xx)', 'Terjadi gangguan di dalam server', 'Program server gagal memproses permintaan'],
          ['HTTPS', 'HTTP + enkripsi keamanan (TLS)', 'Melindungi password & data transaksi di Wi-Fi toko'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Contoh Pesan HTTP Sederhana (GET, POST & Status Code)',
        language: 'http',
        caption:
          'Setiap baris di bawah adalah contoh potongan terpisah (bukan satu percakapan berurutan) untuk mengenalkan bentuk dasar permintaan, balasan, dan awalan HTTPS.',
        lines: [
          {
            code: 'GET /katalog HTTP/1.1',
            syntaxFocus: 'Request GET (baca data)',
            explanation:
              'Browser meminta server mengirimkan isi halaman di path /katalog menggunakan aturan HTTP versi 1.1.',
            whyUsed:
              'GET cocok setiap kali kita hanya ingin melihat atau membaca informasi tanpa mengirim perubahan baru.',
          },
          {
            code: 'HTTP/1.1 200 OK',
            syntaxFocus: 'Status 200 (kelompok 2xx = sukses)',
            explanation:
              'Server mengonfirmasi bahwa permintaan berhasil diproses dan isi halaman siap dikirim kembali ke browser.',
            whyUsed:
              'Memberi tahu browser bahwa halaman dapat langsung ditampilkan secara normal.',
          },
          {
            code: 'POST /pesanan HTTP/1.1',
            syntaxFocus: 'Request POST (kirim data baru)',
            explanation:
              'Browser mengirim data baru (misalnya daftar belanja dari form) menuju alamat /pesanan agar disimpan oleh server.',
            whyUsed:
              'Data baru yang penting tidak ditempelkan di alamat URL, melainkan dikirim lewat permintaan POST.',
          },
          {
            code: 'HTTP/1.1 404 Not Found',
            syntaxFocus: 'Status 404 (kelompok 4xx = masalah permintaan)',
            explanation:
              'Server hidup dan bisa menjawab, tetapi halaman atau data pada alamat yang diminta tidak ditemukan.',
            whyUsed:
              'Membantu kita memeriksa apakah alamat URL salah ketik atau halamannya sudah dipindahkan.',
          },
          {
            code: 'HTTP/1.1 500 Internal Server Error',
            syntaxFocus: 'Status 500 (kelompok 5xx = masalah server)',
            explanation:
              'Permintaan dari browser sudah sampai ke server, tetapi terjadi kesalahan di dalam program server saat mengolahnya.',
            whyUsed:
              'Memberi sinyal jujur bahwa masalah berasal dari sisi server, bukan salah ketik pengguna.',
          },
          {
            code: 'https://tokokarsa.id/login',
            syntaxFocus: 'Wajib HTTPS untuk data sensitif',
            explanation:
              'Awalan https:// memastikan jalur komunikasi antara browser dan server terkunci dengan enkripsi.',
            whyUsed:
              'Mencegah password kasir atau informasi penting terbaca pihak ketiga di jaringan Wi-Fi yang sama.',
          },
        ],
      },
      exercises: [
        {
          id: 'f01-m3-ex1',
          title: 'Pilih Method HTTP: GET vs POST',
          instruction:
            'Ganti tanda ??? pada tiga skenario TokoKarsa berikut dengan kata: GET atau POST.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan GET atau POST\nconsole.log("Membuka halaman katalog kopi:", "???");\nconsole.log("Mengirim form pesanan baru:", "???");\nconsole.log("Mengirim form login kasir:", "???");\n',
          expectedOutput: [
            'Membuka halaman katalog kopi: GET',
            'Mengirim form pesanan baru: POST',
            'Mengirim form login kasir: POST',
          ],
          hints: [
            'GET dipakai bila hanya membaca atau membuka halaman yang sudah ada.',
            'POST dipakai bila mengirim data baru seperti formulir pesanan atau login.',
          ],
          solution:
            'console.log("Membuka halaman katalog kopi:", "GET");\nconsole.log("Mengirim form pesanan baru:", "POST");\nconsole.log("Mengirim form login kasir:", "POST");',
        },
        {
          id: 'f01-m3-ex2',
          title: 'Cocokkan Status Code 200, 404, dan 500',
          instruction:
            'Ganti tanda ??? dengan angka status code yang sesuai: 200, 404, atau 500.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan 200, 404, atau 500\nconsole.log("Halaman berhasil dimuat:", "???");\nconsole.log("Alamat halaman tidak ditemukan:", "???");\nconsole.log("Server mengalami gangguan internal:", "???");\n',
          expectedOutput: [
            'Halaman berhasil dimuat: 200',
            'Alamat halaman tidak ditemukan: 404',
            'Server mengalami gangguan internal: 500',
          ],
          hints: [
            '200 adalah tanda sukses (OK), dan 404 adalah tanda Not Found (tidak ditemukan).',
            '500 adalah tanda Internal Server Error (gangguan di dalam server).',
          ],
          solution:
            'console.log("Halaman berhasil dimuat:", "200");\nconsole.log("Alamat halaman tidak ditemukan:", "404");\nconsole.log("Server mengalami gangguan internal:", "500");',
        },
        {
          id: 'f01-m3-ex3',
          title: 'Kelompokkan Kepala Angka Status Code',
          instruction:
            'Ganti tanda ??? dengan kelompok status code yang benar: 2xx, 4xx, atau 5xx.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan 2xx, 4xx, atau 5xx\nconsole.log("Permintaan berhasil diproses:", "???");\nconsole.log("Masalah di sisi pengirim atau alamat:", "???");\nconsole.log("Masalah di sisi server:", "???");\n',
          expectedOutput: [
            'Permintaan berhasil diproses: 2xx',
            'Masalah di sisi pengirim atau alamat: 4xx',
            'Masalah di sisi server: 5xx',
          ],
          hints: [
            'Status 200 termasuk kelompok 2xx (berhasil).',
            'Status 404 termasuk kelompok 4xx (masalah permintaan/alamat), sedangkan 500 termasuk kelompok 5xx (masalah server).',
          ],
          solution:
            'console.log("Permintaan berhasil diproses:", "2xx");\nconsole.log("Masalah di sisi pengirim atau alamat:", "4xx");\nconsole.log("Masalah di sisi server:", "5xx");',
        },
        {
          id: 'f01-m3-ex4',
          title: 'Pilih Jalur Aman HTTP vs HTTPS',
          instruction:
            'Ganti tanda ??? dengan HTTP atau HTTPS.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan HTTP atau HTTPS\nconsole.log("Halaman login kasir di Wi-Fi toko:", "???");\nconsole.log("Protokol polos tanpa enkripsi gembok:", "???");\n',
          expectedOutput: [
            'Halaman login kasir di Wi-Fi toko: HTTPS',
            'Protokol polos tanpa enkripsi gembok: HTTP',
          ],
          hints: [
            'Huruf S di akhir HTTPS menandakan jalur sudah terenkripsi (Secure).',
            'HTTP polos tidak mengacak pesan sehingga tidak aman untuk login.',
          ],
          solution:
            'console.log("Halaman login kasir di Wi-Fi toko:", "HTTPS");\nconsole.log("Protokol polos tanpa enkripsi gembok:", "HTTP");',
        },
      ],
      pitfalls: [
        {
          title: 'Menyalahkan server saat muncul error 404',
          mistake:
            'Menganggap server sedang mati ketika melihat tulisan 404 Not Found di layar.',
          industryFix:
            'Error 404 berarti server masih hidup dan merespons, hanya saja alamat URL yang diminta tidak tersedia. Periksa ejaan path URL terlebih dahulu.',
        },
        {
          title: 'Menganggap HTTPS membuat situs otomatis kebal dari penipuan',
          mistake:
            'Percaya begitu saja pada situs mencurigakan hanya karena ada ikon gembok / HTTPS di bilah alamat.',
          industryFix:
            'HTTPS hanya memastikan data terenkripsi selama di perjalanan—kamu tetap wajib memeriksa kebenaran nama domainnya.',
        },
        {
          title: 'Menghafal semua kode status sekaligus di hari pertama',
          mistake:
            'Merasa terbebani melihat daftar puluhan angka status HTTP di internet.',
          industryFix:
            'Di Fase 01 cukup kuasai tiga angka utama (200, 404, 500) beserta pola kepala angkanya (2xx, 4xx, 5xx).',
        },
      ],
    },
    {
      id: 'f01-m4',
      code: '01.4',
      title: 'Mengenal DevTools Browser (Elements, Console & Network)',
      summary:
        'Setelah sub-modul ini kamu bisa membuka DevTools di browser dan menggunakan tiga tab utamanya (Elements, Console, Network) untuk mengintip cara kerja situs nyata secara aman.',
      estimatedMinutes: 110,
      windowsPowerShellNote:
        'Di Chrome atau Edge pada Windows, buka DevTools dengan menekan tombol F12 (di beberapa laptop tekan Fn + F12), atau kombinasi Ctrl + Shift + I, atau klik kanan di mana saja pada halaman lalu pilih Inspect. Jika tab Network terlihat kosong, tekan Ctrl + R atau F5 agar browser memuat ulang halaman sambil merekam request.',
      paragraphs: [
        'Setiap browser modern seperti Chrome, Edge, dan Firefox sudah dilengkapi kotak perkakas bawaan bernama DevTools (Developer Tools). Kamu tidak perlu memasang aplikasi tambahan apa pun untuk memakainya. Anggap saja DevTools sebagai ruang rontgen untuk mengintip struktur halaman, melihat pesan error, dan merekam lalu lintas request nyata dari situs yang sedang kamu buka. Yang terpenting, DevTools sepenuhnya aman dipakai belajar: kalau kamu mengubah sebuah teks di sana, perubahan itu hanya bersifat sementara di browsermu dan tidak pernah merusak situs asli di server.',
        'Untuk pemula, ada tiga tab DevTools yang paling sering digunakan. Pertama, tab Elements (di Firefox tab ini bernama Inspector) untuk melihat susunan kerangka halaman (HTML) beserta gaya tampilannya—kamu juga bisa memakai ikon panah kecil di pojok kiri atas DevTools untuk menunjuk langsung elemen tertentu di layar. Kedua, tab Console untuk melihat catatan log maupun pesan error merah halaman serta mencoba hitungan sederhana seperti 1 + 1.',
        'Ketiga, tab Network yang menjadi bintang utama di Fase 01 ini. Tab Network memperlihatkan seluruh daftar HTTP request yang dikirim browser saat memuat halaman. Perhatikan empat kolom penting: Name (nama file atau alamat yang diminta), Status (angka balasan seperti 200 atau 404), Type (jenis file seperti document, stylesheet, script, atau png), dan Time (berapa lama waktu yang dibutuhkan sampai selesai). Centang kotak Disable cache di bagian atas tab Network lalu tekan Ctrl + R agar browser memuat ulang semua file secara jujur dari server.',
        'Coba sendiri: buka tab Network di DevTools pada halaman web belajar ini, centang Disable cache, lalu tekan Ctrl + R. Amati satu baris paling atas yang biasanya bertipe document dan berstatus 200—itulah file HTML pertama yang diterima browser.',
      ],
      analogy:
        'Bayangkan DevTools seperti kaca pembesar dan alat rontgen milik montir mobil. Montir bisa melihat bagian dalam kap mesin, mengecek lampu peringatan, dan memantau aliran bahan bakar tanpa mengubah pabrik mobil aslinya. Bila kamu iseng mengedit satu kata di tab Elements, itu sama seperti menempel catatan kecil di kaca mobil—begitu halaman di-refresh, semuanya kembali ke bentuk asli.',
      bullets: [
        'Buka DevTools dengan F12, Ctrl + Shift + I, atau klik kanan -> Inspect.',
        'Tab Elements menampilkan struktur HTML; perubahan di sini bersifat sementara dan kembali normal saat di-refresh.',
        'Tab Console menampilkan pesan log/error halaman serta tempat menguji hitungan sederhana.',
        'Tab Network merekam daftar request nyata lengkap dengan kolom Name, Status, Type, dan Time.',
        'Jika tab Network kosong, pastikan tab itu sudah terbuka lalu tekan Ctrl + R (muat ulang) dengan opsi Disable cache tercentang.',
      ],
      table: {
        caption: 'Tabel 1.4 — Tiga Tab Utama DevTools untuk Pemula',
        headers: ['Tab DevTools', 'Yang Dilihat', 'Kapan Dipakai Pemula', 'Catatan Penting'],
        rows: [
          ['Elements (Firefox: Inspector)', 'Susunan kerangka HTML & tampilan halaman', 'Mengintip struktur judul, tombol & gambar', 'Aman diutak-atik; kembali normal saat refresh'],
          ['Console', 'Pesan log, peringatan & error merah halaman', 'Mengecek apakah ada error di halaman web', 'Bisa mencoba hitungan dasar seperti 1 + 1'],
          ['Network', 'Daftar request HTTP (Name, Status, Type, Time)', 'Melihat file yang dimuat & angka 200/404/500', 'Harus dibuka dulu lalu refresh (Ctrl + R)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Contoh Baris Nyata pada Tab Network DevTools',
        language: 'text',
        caption:
          'Klik tiap baris untuk melatih mata membaca kolom Name | Status | Type | Time di tab Network.',
        lines: [
          {
            code: 'index.html     | 200 | document   | 45 ms',
            syntaxFocus: 'File kerangka HTML awal',
            explanation:
              'Request pertama yang berhasil (status 200). Tipe document berarti ini adalah dokumen halaman HTML utama.',
            whyUsed:
              'Selalu periksa baris document ini dulu untuk memastikan halaman utama berhasil dimuat dari server.',
          },
          {
            code: 'style.css      | 200 | stylesheet | 22 ms',
            syntaxFocus: 'File gaya tampilan (CSS)',
            explanation:
              'Browser meminta file style.css bertipe stylesheet (pengatur warna, font, dan tata letak) dan berhasil mendapat status 200.',
            whyUsed:
              'Jika halaman terlihat berantakan polos tanpa warna, cek apakah baris stylesheet gagal atau bernilai 404.',
          },
          {
            code: 'app.js         | 200 | script     | 30 ms',
            syntaxFocus: 'File interaksi (JavaScript)',
            explanation:
              'Browser memuat file JavaScript bertipe script dengan status 200 dalam waktu 30 milidetik.',
            whyUsed:
              'Menunjukkan skrip halaman berhasil sampai sebelum dijalankan oleh browser.',
          },
          {
            code: 'logo.png       | 200 | png        | 60 ms',
            syntaxFocus: 'File aset gambar',
            explanation:
              'Gambar logo berhasil diunduh dari server dan siap ditampilkan di pojok halaman.',
            whyUsed:
              'Ukuran gambar besar biasanya membuat kolom Time menjadi paling lama di antara baris lain.',
          },
          {
            code: 'halaman-salah  | 404 | document   | 18 ms',
            syntaxFocus: 'Request gagal karena alamat tidak ada',
            explanation:
              'Baris berwarna merah di DevTools! Server menjawab dengan status 404 karena alamat halaman-salah tidak tersedia.',
            whyUsed:
              'Memudahkanmu langsung menemukan tautan putus atau gambar yang salah nama file.',
          },
        ],
      },
      exercises: [
        {
          id: 'f01-m4-ex1',
          title: 'Cocokkan Tugas dengan Tab DevTools yang Tepat',
          instruction:
            'Ganti tanda ??? dengan nama tab DevTools yang benar: Elements, Console, atau Network.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Elements, Console, atau Network\nconsole.log("Melihat susunan struktur HTML halaman:", "???");\nconsole.log("Melihat pesan log atau error halaman:", "???");\nconsole.log("Melihat daftar request dan status code:", "???");\n',
          expectedOutput: [
            'Melihat susunan struktur HTML halaman: Elements',
            'Melihat pesan log atau error halaman: Console',
            'Melihat daftar request dan status code: Network',
          ],
          hints: [
            'Elements berhubungan dengan elemen/struktur HTML, dan Console berhubungan dengan pesan log/error.',
            'Network mencatat lalu lintas jaringan seperti request dan status code 200/404.',
          ],
          solution:
            'console.log("Melihat susunan struktur HTML halaman:", "Elements");\nconsole.log("Melihat pesan log atau error halaman:", "Console");\nconsole.log("Melihat daftar request dan status code:", "Network");',
        },
        {
          id: 'f01-m4-ex2',
          title: 'Solusi Saat Tab Network Masih Kosong',
          instruction:
            'Ganti tanda ??? dengan pilihan yang paling tepat:\n- Penyebab: Belum muat ulang / Server mati / Koneksi putus\n- Shortcut: Ctrl + R / Ctrl + C / Ctrl + S',
          difficulty: 1,
          starterCode:
            '// Tab Network hanya merekam sejak dibuka\nconsole.log("Penyebab tab Network kosong:", "???");\nconsole.log("Shortcut muat ulang halaman:", "???");\n',
          expectedOutput: [
            'Penyebab tab Network kosong: Belum muat ulang',
            'Shortcut muat ulang halaman: Ctrl + R',
          ],
          hints: [
            'DevTools tidak merekam request yang terjadi sebelum tab Network dibuka.',
            'Shortcut standar untuk memuat ulang halaman di browser Windows adalah Ctrl + R (atau F5).',
          ],
          solution:
            'console.log("Penyebab tab Network kosong:", "Belum muat ulang");\nconsole.log("Shortcut muat ulang halaman:", "Ctrl + R");',
        },
        {
          id: 'f01-m4-ex3',
          title: 'Baca Satu Baris Log Tab Network',
          instruction:
            'Perhatikan baris Network berikut: katalog.css | 200 | stylesheet — ganti tanda ??? dengan informasi yang sesuai (untuk baris ketiga pilih: Berhasil dimuat / Halaman tidak ada / Gangguan server).',
          difficulty: 2,
          starterCode:
            '// Baris Network: katalog.css | 200 | stylesheet\nconsole.log("Status request:", "???");\nconsole.log("Tipe file:", "???");\nconsole.log("Artinya:", "???");\n',
          expectedOutput: [
            'Status request: 200',
            'Tipe file: stylesheet',
            'Artinya: Berhasil dimuat',
          ],
          hints: [
            'Kolom kedua adalah angka Status (200), dan kolom ketiga adalah Tipe file (stylesheet).',
            'Angka status 200 menandakan file tersebut Berhasil dimuat.',
          ],
          solution:
            'console.log("Status request:", "200");\nconsole.log("Tipe file:", "stylesheet");\nconsole.log("Artinya:", "Berhasil dimuat");',
        },
        {
          id: 'f01-m4-ex4',
          title: 'Memahami Sifat Perubahan Sementara di Tab Elements',
          instruction:
            'Kamu iseng mengganti judul halaman di tab Elements DevTools. Ganti tanda ??? pertama dengan Tidak atau Ya, dan ??? kedua dengan pilihan: Kembali normal / Tersimpan di server / Halaman rusak.',
          difficulty: 2,
          starterCode:
            '// Mengubah teks lewat tab Elements di browser sendiri\nconsole.log("Apakah situs asli ikut berubah:", "???");\nconsole.log("Apa yang terjadi saat halaman di-refresh:", "???");\n',
          expectedOutput: [
            'Apakah situs asli ikut berubah: Tidak',
            'Apa yang terjadi saat halaman di-refresh: Kembali normal',
          ],
          hints: [
            'DevTools hanya memodifikasi salinan tampilan sementara di laptopmu sendiri.',
            'Begitu kamu menekan refresh, browser meminta ulang halaman asli sehingga tampilan Kembali normal.',
          ],
          solution:
            'console.log("Apakah situs asli ikut berubah:", "Tidak");\nconsole.log("Apa yang terjadi saat halaman di-refresh:", "Kembali normal");',
        },
      ],
      pitfalls: [
        {
          title: 'Membuka tab Network lalu bingung kenapa daftarnya kosong',
          mistake:
            'Membuka DevTools setelah halaman selesai dimuat lalu mengira tidak ada request yang terjadi.',
          industryFix:
            'Biarkan tab Network tetap terbuka, centang Disable cache, lalu tekan Ctrl + R atau F5 agar browser merekam ulang seluruh request.',
        },
        {
          title: 'Takut merusak situs asli saat mencoba DevTools',
          mistake:
            'Ragu mengklik tab Elements atau mengedit teks karena khawatir mengubah website milik orang lain di internet.',
          industryFix:
            'Ingat bahwa perubahan di DevTools hanya terjadi sementara di layar laptopmu dan langsung hilang begitu halaman dimuat ulang.',
        },
      ],
    },
    {
      id: 'f01-m5',
      code: '01.5',
      title: 'Apa yang Terjadi Saat Mengetik URL Hingga Halaman Tampil',
      summary:
        'Setelah sub-modul ini kamu bisa merangkum urutan lengkap dari saat mengetik URL sampai halaman tampil (DNS, TCP, TLS, HTML, CSS/JS/gambar, render) dan menebak tahap mana yang bermasalah saat terjadi error.',
      estimatedMinutes: 90,
      paragraphs: [
        'Sekarang saatnya menyatukan seluruh potongan materi Fase 01 menjadi satu cerita utuh. Setiap kali kamu mengetik https://tokokarsa.id di bilah alamat lalu menekan Enter, browser menjalankan enam tahap berurutan hanya dalam hitungan sepersekian detik.',
        'Tiga tahap pertama adalah persiapan jalur. Tahap 1 adalah DNS: browser menerjemahkan nama domain tokokarsa.id menjadi alamat IP server. Tahap 2 adalah TCP (Transmission Control Protocol): browser dan server membuka jalur koneksi yang andal agar urutan potongan data tidak hilang atau terbalik. Tahap 3 adalah TLS (Transport Layer Security, bagian dari HTTPS): browser memeriksa sertifikat keamanan server (kartu identitas digital resmi milik situs web) lalu menyepakati enkripsi agar seluruh komunikasi terlindungi selama perjalanan.',
        'Tiga tahap berikutnya adalah pengambilan dan penampilan halaman. Tahap 4 adalah HTTP Request dan Response HTML: browser mengirim permintaan GET dan menerima file HTML sebagai kerangka awal halaman. Tahap 5 adalah mengambil file pendukung: sambil membaca HTML, browser otomatis mengirim beberapa request tambahan secara paralel (hampir bersamaan) untuk mengambil file CSS (gaya), JavaScript (interaksi), dan gambar. Tahap 6 adalah Render: browser menggabungkan kerangka HTML, gaya CSS, dan interaksi JavaScript lalu menggambar halaman utuh di layarmu.',
        'Menguasai alur enam tahap ini membuatmu tidak lagi menebak-nebak saat melihat error di browser. Jika nama domain salah ketik atau internet terputus (offline) tanpa cache, masalah umumnya sudah gagal sejak tahap DNS. Jika server tujuan sedang mati atau tidak merespons (timeout), koneksi gagal di tahap TCP. Jika muncul peringatan sertifikat tidak aman, masalah ada di tahap TLS. Jika alamat path keliru, server membalas 404; jika program server sedang bermasalah, server membalas 500. Coba sendiri: saat nanti membuka situs di tab Network, urutkan berdasarkan waktu mulai dan lihat bagaimana file document (HTML) selalu hadir paling awal sebelum CSS, JS, dan gambar.',
      ],
      analogy:
        'Bayangkan memesan hidangan resmi dari kantor pusat TokoKarsa. Pertama cari nomor alamat gedung di buku kontak (DNS). Kedua pastikan kurir dan penerima sudah siap terhubung (TCP). Ketiga kunci kotak pengiriman agar aman di jalan (TLS). Keempat terima daftar kerangka hidangan utama (HTML). Kelima ambil bumbu, saus, dan hiasan pelengkap (CSS, JS, gambar). Keenam tata semuanya rapi di atas meja siap dinikmati (Render).',
      bullets: [
        'Tiga tahap pembuka jalur: DNS (cari IP) -> TCP (buka jalur andal) -> TLS (pasang enkripsi HTTPS).',
        'Tiga tahap pengisian layar: HTTP GET HTML -> ambil CSS, JS, dan gambar -> Render halaman utuh.',
        'File HTML selalu diterima lebih dulu agar browser tahu file pendukung apa saja yang perlu diminta berikutnya.',
        'Mengenali urutan ini membantu mendiagnosis masalah: salah domain (DNS), halaman tidak ada (404), gangguan server (500).',
      ],
      table: {
        caption: 'Tabel 1.5 — Peta Lengkap 6 Tahap & Gejala Jika Gagal',
        headers: ['Tahap', 'Aktivitas Utama', 'Jika Gagal / Gejala Umum'],
        rows: [
          ['1. DNS', 'Menerjemahkan domain ke alamat IP', 'Salah ketik domain atau internet terputus (offline)'],
          ['2. TCP', 'Membuka jalur koneksi yang andal', 'Server tujuan mati/tidak merespons atau timeout'],
          ['3. TLS (HTTPS)', 'Memverifikasi sertifikat & mengunci enkripsi', 'Peringatan koneksi tidak aman di browser'],
          ['4. HTTP HTML', 'Kirim GET & terima file HTML kerangka awal', 'Status 404 (alamat tidak ada) atau 500 (server error)'],
          ['5. Aset Pendukung', 'Ambil file CSS, JavaScript & gambar', 'Tampilan polos tanpa warna atau gambar pecah'],
          ['6. Render', 'Menggabungkan HTML + CSS + JS di layar', 'Halaman selesai muncul dan siap digunakan'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Kronologi 6 Tahap Saat Mengetik https://tokokarsa.id',
        language: 'text',
        caption:
          'Klik tiap baris untuk mengikuti perjalanan satu alamat web dari keyboard hingga tampil utuh di layar.',
        lines: [
          {
            code: 'Tahap 1 [DNS]    tokokarsa.id -> 203.0.113.10',
            syntaxFocus: 'Pencarian alamat IP',
            explanation:
              'Browser menerjemahkan nama domain ramah manusia menjadi alamat IP tujuan memakai buku telepon DNS.',
            whyUsed:
              'Komputer di internet wajib tahu alamat angka server sebelum bisa mengirim pesan.',
          },
          {
            code: 'Tahap 2 [TCP]    Buka jalur koneksi ke server',
            syntaxFocus: 'Koneksi andal',
            explanation:
              'Browser dan server memastikan keduanya siap bertukar paket data secara utuh dan berurutan.',
            whyUsed:
              'Mencegah file halaman datang terpotong atau berantakan di tengah jalan.',
          },
          {
            code: 'Tahap 3 [TLS]    Cek sertifikat & pasang enkripsi HTTPS',
            syntaxFocus: 'Keamanan jalur',
            explanation:
              'Keduanya menyepakati kunci sandi sehingga seluruh percakapan berikutnya aman dari penyadapan.',
            whyUsed:
              'Wajib untuk menjaga privasi dan keamanan pengguna di jaringan internet publik.',
          },
          {
            code: 'Tahap 4 [HTML]   GET / -> HTTP 200 (terima kerangka HTML)',
            syntaxFocus: 'Permintaan dokumen utama',
            explanation:
              'Melalui jalur aman, browser mengirim GET dan menerima file HTML pertama sebagai cetak biru isi halaman.',
            whyUsed:
              'HTML menjadi panduan pertama yang memberi tahu isi teks serta daftar aset lain yang dibutuhkan.',
          },
          {
            code: 'Tahap 5 [Aset]   Ambil file CSS, JS & gambar produk',
            syntaxFocus: 'Request tambahan otomatis',
            explanation:
              'Browser membaca penunjuk di HTML lalu meminta file gaya (CSS), interaksi (JS), dan foto secara paralel (hampir bersamaan).',
            whyUsed:
              'Memisahkan kerangka, tampilan, dan interaksi agar halaman lebih terstruktur dan cepat dirawat.',
          },
          {
            code: 'Tahap 6 [Render] Gabungkan & gambar halaman di layar',
            syntaxFocus: 'Penyajian akhir',
            explanation:
              'Browser memproses HTML, menerapkan aturan CSS, dan menjalankan JS hingga halaman tampil rapi di depan mata.',
            whyUsed:
              'Mengubah kode teks menjadi antarmuka visual yang bisa dibaca dan diklik pengguna.',
          },
        ],
      },
      exercises: [
        {
          id: 'f01-m5-ex1',
          title: 'Urutkan 3 Tahap Pembuka Jalur Koneksi',
          instruction:
            'Ganti tanda ??? dengan urutan tahap yang benar: DNS, TCP, atau TLS.',
          difficulty: 1,
          starterCode:
            '// Susun urutan 3 tahap sebelum HTTP berjalan\nconsole.log("Tahap 1 (cari alamat IP):", "???");\nconsole.log("Tahap 2 (buka jalur koneksi):", "???");\nconsole.log("Tahap 3 (pasang enkripsi aman):", "???");\n',
          expectedOutput: [
            'Tahap 1 (cari alamat IP): DNS',
            'Tahap 2 (buka jalur koneksi): TCP',
            'Tahap 3 (pasang enkripsi aman): TLS',
          ],
          hints: [
            'Browser harus tahu alamat angka server dulu (DNS) sebelum membuka jalur.',
            'Setelah jalur koneksi andal terbuka (TCP), keamanan enkripsi dipasang oleh TLS.',
          ],
          solution:
            'console.log("Tahap 1 (cari alamat IP):", "DNS");\nconsole.log("Tahap 2 (buka jalur koneksi):", "TCP");\nconsole.log("Tahap 3 (pasang enkripsi aman):", "TLS");',
        },
        {
          id: 'f01-m5-ex2',
          title: 'Urutan File yang Diambil & Tahap Akhir',
          instruction:
            'Lengkapi tiga baris berikut. Ganti ??? dengan pilihan yang tepat (daftar diacak):\n- Render\n- HTML\n- CSS, JS, gambar',
          difficulty: 2,
          starterCode:
            '// Setelah jalur aman terbuka\nconsole.log("File kerangka yang diterima pertama:", "???");\nconsole.log("File pendukung setelah HTML dibaca:", "???");\nconsole.log("Tahap menggambar halaman ke layar:", "???");\n',
          expectedOutput: [
            'File kerangka yang diterima pertama: HTML',
            'File pendukung setelah HTML dibaca: CSS, JS, gambar',
            'Tahap menggambar halaman ke layar: Render',
          ],
          hints: [
            'Dokumen pertama bertipe document adalah file HTML.',
            'Setelah HTML selesai dibaca, browser mengambil CSS, JS, gambar lalu melakukan tahap Render.',
          ],
          solution:
            'console.log("File kerangka yang diterima pertama:", "HTML");\nconsole.log("File pendukung setelah HTML dibaca:", "CSS, JS, gambar");\nconsole.log("Tahap menggambar halaman ke layar:", "Render");',
        },
        {
          id: 'f01-m5-ex3',
          title: 'Diagnosis Gejala Error ke Tahap yang Bermasalah',
          instruction:
            'Ganti tanda ??? dengan penyebab atau kode yang paling tepat (daftar diacak): 500, DNS, atau 404.',
          difficulty: 3,
          starterCode:
            '// Petakan gejala di browser ke tahap / kode status\nconsole.log("Nama domain salah ketik:", "???");\nconsole.log("Alamat halaman tidak tersedia:", "???");\nconsole.log("Server gagal memproses permintaan:", "???");\n',
          expectedOutput: [
            'Nama domain salah ketik: DNS',
            'Alamat halaman tidak tersedia: 404',
            'Server gagal memproses permintaan: 500',
          ],
          hints: [
            'Salah ketik nama situs gagal sejak pencarian alamat IP (DNS).',
            'Halaman tidak ditemukan bernilai 404, sedangkan gangguan di dalam server bernilai 500.',
          ],
          solution:
            'console.log("Nama domain salah ketik:", "DNS");\nconsole.log("Alamat halaman tidak tersedia:", "404");\nconsole.log("Server gagal memproses permintaan:", "500");',
        },
      ],
      pitfalls: [
        {
          title: 'Melompati urutan saat menjelaskan cara kerja web',
          mistake:
            'Mengira browser langsung menggambar CSS dan gambar sebelum menerima file HTML atau tanpa mencari alamat IP lewat DNS.',
          industryFix:
            'Ingat rantai logisnya: cari alamat (DNS) -> sambung (TCP) -> enkripsi (TLS) -> terima HTML -> ambil CSS/JS/gambar -> Render.',
        },
        {
          title: 'Tidak mengaitkan pesan error dengan tahapnya',
          mistake:
            'Langsung panik dan me-restart router setiap kali melihat status 404 atau 500 di layar.',
          industryFix:
            'Gunakan Tabel 1.5: jika 404, periksa alamat URL; jika 500, masalah ada di server; jika domain tak ditemukan, periksa ejaan atau DNS.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Anatomi URL & Percakapan HTTP Ringan TokoKarsa',
    fileName: 'bedah-http-tokokarsa.http',
    language: 'http',
    context:
      'Lengkapi 6 bagian kosong pada skenario URL dan pesan HTTP versi ringan berikut: protokol aman, method baca katalog, status sukses, method kirim pesanan baru, status halaman tidak ditemukan, serta status gangguan server.',
    lines: [
      {
        lineNumber: 1,
        parts: [{ type: 'text', value: '# 1. URL lengkap TokoKarsa dengan protokol aman' }],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '://tokokarsa.id/katalog?kategori=kopi' },
        ],
      },
      {
        lineNumber: 3,
        parts: [{ type: 'text', value: '# 2. Request membaca katalog & balasan sukses' }],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' /katalog?kategori=kopi HTTP/1.1' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'HTTP/1.1 ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' OK' },
        ],
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: '# 3. Request mengirim formulir pesanan baru' }],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' /pesanan HTTP/1.1' },
        ],
      },
      {
        lineNumber: 8,
        parts: [{ type: 'text', value: '# 4. Contoh status tidak ditemukan & gangguan server' }],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: 'HTTP/1.1 ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' Not Found' },
        ],
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: 'HTTP/1.1 ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' Internal Server Error' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'protokol',
        acceptedAnswers: ['https'],
        hint: 'Protokol web yang dilengkapi enkripsi gembok keamanan (5 huruf).',
        widthCh: 8,
      },
      b2: {
        id: 'b2',
        placeholder: 'method',
        acceptedAnswers: ['GET', 'get'],
        hint: 'Method HTTP untuk meminta atau membaca halaman/data.',
        widthCh: 7,
      },
      b3: {
        id: 'b3',
        placeholder: 'status',
        acceptedAnswers: ['200'],
        hint: 'Angka status code kelompok 2xx untuk berhasil (OK).',
        widthCh: 6,
      },
      b4: {
        id: 'b4',
        placeholder: 'method',
        acceptedAnswers: ['POST', 'post'],
        hint: 'Method HTTP untuk mengirim data baru dari formulir.',
        widthCh: 7,
      },
      b5: {
        id: 'b5',
        placeholder: 'status',
        acceptedAnswers: ['404'],
        hint: 'Angka status code ketika alamat halaman tidak ditemukan.',
        widthCh: 6,
      },
      b6: {
        id: 'b6',
        placeholder: 'status',
        acceptedAnswers: ['500'],
        hint: 'Angka status code ketika terjadi gangguan di dalam server.',
        widthCh: 6,
      },
    },
    expectedOutput: [
      'URL aman memakai protokol https://',
      'Pembacaan katalog memakai GET dan dibalas status 200 OK.',
      'Pengiriman pesanan baru memakai POST.',
      'Halaman tidak ditemukan bernilai 404, gangguan server bernilai 500.',
    ],
  },
  scratchMission: {
    title: 'Susun Laporan Investigasi Situs Nyata di DevTools',
    milestoneName: 'Milestone 01 · Laporan Investigasi Situs Nyata di DevTools',
    scenario:
      'Tulis laporan singkat hasil investigasi 1 situs nyata (atau contoh TokoKarsa) yang mencatat URL berprotokol aman, peran DNS, catatan request pembacaan data (GET), arti status 200, 404, dan 500, serta tab DevTools yang dipakai memeriksa request tersebut.',
    fileName: 'laporan-investigasi-devtools.txt',
    requirements: [
      'Cantumkan URL lengkap yang memakai protokol aman https://.',
      'Jelaskan singkat peran DNS menerjemahkan domain ke alamat IP.',
      'Catat minimal 1 request pembacaan data (misal: GET /) beserta status 200.',
      'Catat arti status 404 dan status 500.',
      'Sebutkan tab Network di DevTools sebagai tempat melihat daftar request tersebut.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Catat URL Target & Peran DNS',
        instruction:
          'Tuliskan URL situs yang diamati dengan awalan https:// serta satu kalimat tentang peran DNS menerjemahkan nama domain ke alamat IP.',
        whyItMatters:
          'Setiap investigasi jaringan dimulai dari memastikan alamat tujuan yang benar dan bagaimana browser menemukannya.',
        syntaxTip: 'URL target: "https://example.com"\nDNS menerjemahkan domain menjadi alamat IP server.',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Catat Nama Tab DevTools & Request GET Sukses',
        instruction:
          'Sebutkan bahwa pengamatan dilakukan di tab Network, lalu tulis contoh baris request pembacaan data (GET /) dengan status 200.',
        whyItMatters:
          'Membiasakan mencatat method, path, dan status code nyata seperti saat debugging di pekerjaan sesungguhnya.',
        syntaxTip: 'Diamati lewat tab Network DevTools.\nRequest 1: GET / -> status 200 (document)',
        ruleIds: ['r3', 'r4', 'r7'],
      },
      {
        stepNumber: 3,
        title: 'Lengkapi Arti Status 404 & 500',
        instruction:
          'Tambahkan catatan singkat kapan status 404 muncul dan kapan status 500 muncul.',
        whyItMatters:
          'Memahami perbedaan 404 dan 500 membuatmu langsung tahu apakah masalah ada di alamat yang diminta atau di sisi server.',
        syntaxTip: 'Status 404: halaman tidak ditemukan.\nStatus 500: gangguan di sisi server.',
        ruleIds: ['r5', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Rangkum Alur Lengkap Singkat',
        instruction:
          'Tambahkan satu kalimat penutup mengenai urutan DNS -> TCP -> TLS -> HTML -> CSS/JS/gambar -> Render.',
        whyItMatters:
          'Menyatukan seluruh materi Fase 01 dalam bahasamu sendiri memastikan konsep benar-benar menempel.',
        syntaxTip: 'Alur: DNS -> TCP -> TLS -> HTML -> CSS/JS/gambar -> Render.',
        ruleIds: ['r8'],
      },
    ],
    starterCode:
      '# Laporan Investigasi Situs Nyata\n# Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.\n# Tuliskan catatanmu dengan kata-katamu sendiri di bawah baris ini.\n',
    solutionCode:
      '# Laporan Investigasi Situs Nyata\nURL target: "https://tokokarsa.id/katalog"\nPeran DNS: menerjemahkan domain tokokarsa.id ke alamat IP (contoh: 203.0.113.10).\n\nHasil pengamatan pada tab Network di DevTools:\n1. GET /katalog -> status 200 (document)\n2. GET /style.css -> status 200 (stylesheet)\n3. GET /app.js -> status 200 (script)\n4. GET /logo.png -> status 200 (png)\n5. GET /halaman-salah -> status 404 (document)\n\nCatatan arti status code:\n- Status 200: permintaan berhasil diproses.\n- Status 404: halaman atau alamat tidak ditemukan.\n- Status 500: terjadi gangguan di sisi server.\n\nRingkasan alur: DNS -> TCP -> TLS -> HTML -> CSS, JS, gambar -> Render.',
    rules: [
      {
        id: 'r1',
        label: 'Menyertakan URL berprotokol aman (https://)',
        anyPatterns: ['https://', 'https:'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan peran DNS menerjemahkan domain ke IP',
        anyPatterns: ['dns'],
      },
      {
        id: 'r3',
        label: 'Mencatat request pembacaan data (GET / atau method GET)',
        anyPatterns: ['get /', 'get ', 'method: get', 'method get', 'metode: get'],
      },
      {
        id: 'r4',
        label: 'Mencatat status code sukses (200)',
        anyPatterns: ['200'],
      },
      {
        id: 'r5',
        label: 'Mencatat arti status tidak ditemukan (404)',
        anyPatterns: ['404'],
      },
      {
        id: 'r6',
        label: 'Mencatat arti status gangguan server (500)',
        anyPatterns: ['500'],
      },
      {
        id: 'r7',
        label: 'Menyebutkan tab Network pada DevTools',
        anyPatterns: ['network'],
      },
      {
        id: 'r8',
        label: 'Merangkum alur lengkap (TCP, TLS, HTML hingga Render)',
        anyPatterns: ['render'],
        allPatterns: ['tcp', 'tls', 'html', 'render'],
      },
    ],
    expectedOutput: [
      'Laporan investigasi situs nyata lengkap:',
      '  - URL berprotokol aman (https://) & peran DNS',
      '  - Pengamatan tab Network DevTools dengan request GET & status 200',
      '  - Penjelasan status 404 (tidak ditemukan) & 500 (gangguan server)',
      '  - Ringkasan alur DNS -> TCP -> TLS -> HTML -> aset -> Render',
    ],
  },
  quiz: [
    {
      id: 'f01-q1',
      question:
        'Dalam pola komunikasi Client–Server saat kasir membuka katalog TokoKarsa POS, manakah pernyataan yang paling tepat?',
      options: [
        'Browser (Client) mengirim Request, lalu komputer pusat (Server) membalas dengan Response',
        'Server menebak kebutuhan pengguna dan mengirim halaman tanpa diminta',
        'Browser adalah Server, sedangkan komputer di pusat data adalah Client',
        'Request dan Response dikirim sekaligus tanpa pernah menunggu',
      ],
      correctIndex: 0,
      explanation:
        'Komunikasi web selalu berpasangan: browser sebagai Client memulai dengan mengirim Request, lalu Server menyiapkan jawaban dan mengirim balik Response.',
    },
    {
      id: 'f01-q2',
      question:
        'Kasir membuka katalog TokoKarsa POS dan muncul status 500 Internal Server Error. Apa artinya?',
      options: [
        'Browser lupa memasang ekstensi Prettier',
        'Permintaan sampai ke server, tetapi terjadi gangguan di dalam program server saat mengolahnya',
        'Alamat URL pasti salah ketik di bagian domain',
        'Kabel Wi-Fi di rumah kasir harus diganti baru',
      ],
      correctIndex: 1,
      explanation:
        'Kelompok status 5xx seperti 500 Internal Server Error menandakan masalah berada di sisi server (bukan salah ketik alamat oleh pengguna seperti pada 404).',
    },
    {
      id: 'f01-q3',
      question:
        'Perhatikan URL: https://tokokarsa.id/katalog/kopi?kategori=arabika&halaman=2#promo — bagian mana yang TIDAK dikirim ke server?',
      options: [
        'tokokarsa.id',
        '/katalog/kopi',
        '?kategori=arabika&halaman=2',
        '#promo',
      ],
      correctIndex: 3,
      explanation:
        'Bagian fragment atau hash (#promo) hanya dibaca secara lokal oleh browser untuk menggulir ke bagian halaman tertentu dan tidak pernah dikirim ke server.',
    },
    {
      id: 'f01-q4',
      question: 'Apa fungsi utama DNS (Domain Name System) dalam cara kerja internet?',
      options: [
        'Mewarnai halaman web supaya rapi',
        'Menghapus pesan error 404 secara otomatis',
        'Menerjemahkan nama domain ramah manusia (seperti tokokarsa.id) menjadi alamat IP numerik',
        'Menyimpan foto produk agar tidak pecah',
      ],
      correctIndex: 2,
      explanation:
        'DNS berperan seperti buku telepon internet yang menerjemahkan nama domain menjadi deretan angka alamat IP sehingga browser tahu ke komputer mana request harus dikirim.',
    },
    {
      id: 'f01-q5',
      question:
        'Saat seorang pelanggan menekan tombol kirim pada formulir pesanan baru di TokoKarsa, method HTTP mana yang lebih tepat digunakan?',
      options: [
        'POST, karena mengirim data baru untuk diproses atau disimpan di server',
        'GET, karena hanya membaca halaman katalog',
        'DNS, karena mencari alamat IP',
        'TCP, karena menggambar tampilan layar',
      ],
      correctIndex: 0,
      explanation:
        'GET dipakai untuk membaca/meminta data, sedangkan POST dipakai ketika mengirim data baru seperti formulir pesanan atau login.',
    },
    {
      id: 'f01-q6',
      question:
        'Seorang pengunjung mengetik alamat https://tokokarsa.id/halaman-keliru lalu muncul angka 404 Not Found. Apa artinya?',
      options: [
        'Koneksi Wi-Fi rumah pasti mati total',
        'Server TokoKarsa meledak dan harus dibeli ulang',
        'Server berhasil dihubungi, tetapi alamat halaman yang diminta tidak ditemukan',
        'Halaman tersebut terlalu aman sehingga tidak boleh dibuka',
      ],
      correctIndex: 2,
      explanation:
        'Status 404 termasuk kelompok 4xx yang menandakan permintaan sampai ke server, tetapi path halaman yang diminta tidak tersedia.',
    },
    {
      id: 'f01-q7',
      question:
        'Mengapa halaman login kasir wajib memakai protokol HTTPS dan bukan HTTP polos?',
      options: [
        'Supaya ukuran huruf menjadi lebih besar',
        'Karena HTTPS mengenkripsi pesan sehingga password dan data transaksi tidak mudah diintip di jaringan Wi-Fi publik',
        'Karena HTTP polos tidak bisa menampilkan gambar',
        'Supaya tab DevTools tidak bisa dibuka oleh siapa pun',
      ],
      correctIndex: 1,
      explanation:
        'HTTPS menambahkan lapisan keamanan enkripsi (TLS) di atas HTTP agar isi percakapan aman selama melewati jaringan internet publik.',
    },
    {
      id: 'f01-q8',
      question:
        'Kamu ingin melihat daftar lengkap file yang diminta browser beserta kolom status 200 atau 404. Tab DevTools mana yang harus dibuka?',
      options: [
        'Tab Elements',
        'Tab Console',
        'Menu Pengaturan Windows',
        'Tab Network (lalu tekan Ctrl + R untuk muat ulang)',
      ],
      correctIndex: 3,
      explanation:
        'Tab Network merekam setiap HTTP request lengkap dengan nama file, status code, tipe file, dan waktu muat. Jangan lupa muat ulang halaman agar daftarnya terisi.',
    },
    {
      id: 'f01-q9',
      question:
        'Jika seorang pemula mengubah teks judul sebuah website lewat tab Elements (Inspector di Firefox) pada DevTools, apa yang terjadi pada situs aslinya?',
      options: [
        'Situs asli di server langsung berubah untuk semua orang di dunia',
        'Situs asli rusak permanen',
        'Tidak ada yang berubah di server; perubahan hanya sementara di browser sendiri dan kembali normal saat di-refresh',
        'Akun pemilik situs otomatis menerima pesan peringatan',
      ],
      correctIndex: 2,
      explanation:
        'DevTools hanya memodifikasi salinan tampilan lokal di komputer pengguna, sehingga aman dipakai untuk bereksperimen.',
    },
    {
      id: 'f01-q10',
      question:
        'Manakah urutan lengkap yang benar sejak mengetik URL berprotokol HTTPS sampai halaman tampil di layar?',
      options: [
        'Render -> CSS -> DNS -> HTML -> TCP -> TLS',
        'DNS -> TCP -> TLS -> terima HTML -> ambil CSS/JS/gambar -> Render',
        'HTML -> DNS -> Render -> TLS -> TCP',
        'TCP -> Render -> ambil gambar -> DNS',
      ],
      correctIndex: 1,
      explanation:
        'Browser mencari alamat IP dulu (DNS), membuka jalur andal (TCP), memasang enkripsi (TLS), mengambil kerangka HTML, mengunduh aset pendukung (CSS, JS, gambar), lalu menggambar halaman (Render).',
    },
  ],
};
