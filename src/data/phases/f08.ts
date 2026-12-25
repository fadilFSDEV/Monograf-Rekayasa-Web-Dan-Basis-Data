import type { RawPhaseModule } from '../../types';

export const PHASE_F08: RawPhaseModule = {
  id: 8,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'Git, GitHub & Online Pertama Kali',
  shortTitle: 'Git & Deploy Statis',
  subtitle:
    'Menguasai version control Git dari nol: instalasi & konfigurasi, siklus init/status/add/commit/log/diff, membatalkan kesalahan & .gitignore, branch/merge & menyelesaikan conflict, GitHub (remote, push, pull, clone, README.md), hingga deploy statis pertama di GitHub Pages dan Git sebagai sabuk pengaman kerja bersama AI.',
  estimatedMinutes: 720,
  posMilestone:
    'Website Toko Karsa (landing page responsif F04 + kasir interaktif F07) online dengan URL publik',
  objectives: [
    'Menjelaskan perbedaan Git (lokal) dan GitHub (online), menginstal Git, lalu mengatur identitas global (user.name, user.email, init.defaultBranch main).',
    'Menjalankan siklus dasar Git: init, status, add selektif, commit atomik, log --oneline, serta membaca perbandingan diff sebelum menyimpan.',
    'Membatalkan perubahan dengan aman memakai restore, reset --soft/--mixed, revert, stash, dan melindungi file tidak perlu lewat .gitignore.',
    'Membuat cabang kerja (branch), menggabungkannya kembali (merge), serta menyelesaikan merge conflict tanpa panik.',
    'Menghubungkan folder lokal ke repositori GitHub lewat remote origin, melakukan push, pull, clone, serta menulis README.md yang jelas.',
    'Menayangkan situs statis Toko Karsa ke internet publik lewat GitHub Pages dan memakai Git sebagai sabuk pengaman saat berkolaborasi dengan AI.',
  ],
  submodules: [
    {
      id: 'f08-m1',
      code: '08.1',
      title: 'Kenapa Version Control, Instal & Konfigurasi Git',
      summary:
        'Setelah sub-modul ini kamu bisa menjelaskan fungsi version control, membedakan Git dan GitHub, menginstal Git di laptop, serta mengatur identitas awalmu lewat perintah git config.',
      estimatedMinutes: 100,
      architectureBlueprint: {
        whatWeBuild:
          'Persiapan alat pencatat riwayat kode di laptop: memastikan Git terpasang dengan benar dan mengisi nama serta email agar setiap perubahan punya pemilik yang jelas.',
        whyArchitecturally:
          'Tanpa pencatat riwayat versi, kamu terpaksa menggandakan folder seperti toko-karsa-final, toko-karsa-final-revisi2, dan toko-karsa-beneran-final. Git mengganti kekacauan itu dengan satu folder rapi yang menyimpan seluruh riwayat titik simpan.',
        componentsNeeded: [
          {
            component: 'Git (Lokal / Offline di Laptop)',
            purpose:
              'Program version control yang mencatat riwayat perubahan file di komputermu sendiri tanpa wajib terkoneksi internet.',
          },
          {
            component: 'GitHub (Remote / Online)',
            purpose:
              'Layanan web untuk menyimpan cadangan repositori Git, berbagi portofolio, dan nanti menayangkan situs statis ke URL publik.',
          },
          {
            component: 'git config --global',
            purpose:
              'Menyimpan nama, email, dan nama cabang utama bawaan (main) sekali saja untuk seluruh proyek di laptop.',
          },
        ],
      },
      paragraphs: [
        'Pernahkah kamu selesai mengerjakan file tugas atau halaman Toko Karsa, lalu mencoba mengubah beberapa baris untuk bereksperimen—tiba-tiba tampilannya berantakan dan kamu lupa apa saja yang tadi dihapus? Banyak pemula mengakalinya dengan menyalin folder berkali-kali: `toko-karsa-v1`, `toko-karsa-final`, `toko-karsa-final-fix`. Cara ini cepat membuat bingung file mana yang paling benar.',
        'Solusi standarnya disebut **version control** (sistem pengontrol versi), dan alat paling populer di dunia saat ini adalah **Git**. Penting untuk membedakan dua istilah yang sering tertukar: **Git** adalah aplikasi yang terpasang di laptopmu dan bekerja penuh secara offline untuk mencatat riwayat file; sedangkan **GitHub** adalah situs web di internet tempat kamu menyimpan salinan repositori Git secara online dan menunjukkannya ke orang lain.',
        'Untuk menginstal Git di Windows, unduh pemasangnya dari situs resmi `https://git-scm.com`. Saat muncul pilihan pengaturan di installer, kamu cukup mempertahankan sebagian besar nilai bawaan dengan beberapa pilihan penting: pilih **Visual Studio Code** sebagai editor bawaan, atur nama cabang awal menjadi **`main`**, dan pastikan **Git Credential Manager** tetap aktif agar nanti proses masuk ke GitHub berlangsung aman melalui browser.',
        'Coba sendiri: setelah selesai instalasi, tutup lalu buka ulang terminal VS Code (PowerShell). Ketik `git --version`, lalu jalankan tiga perintah konfigurasi identitas di bawah dengan nama dan email milikmu sendiri, lalu periksa hasilnya dengan `git config --list`.',
      ],
      analogy:
        'Bayangkan **Git** seperti fitur *save slot* di dalam game: sebelum melawan bos besar (mengubah banyak kode), kamu menyimpan titik aman. Kalau kalah atau salah langkah, kamu tinggal memuat ulang titik aman sebelumnya. Sementara **GitHub** seperti penyimpanan *cloud save* supaya titik aman itu juga tersimpan aman di luar laptop.',
      bullets: [
        'Git bekerja di laptop secara lokal (bisa offline); GitHub adalah layanan web online untuk menyimpan cadangan dan berkolaborasi.',
        'Setelah instal Git di Windows, tutup dan buka ulang terminal agar perintah `git` dikenali sistem.',
        'Cek keberhasilan instalasi dengan perintah `git --version`.',
        'Isi `user.name` dan `user.email` satu kali memakai `--global` agar setiap titik simpan mencatat identitasmu.',
        'Atur `init.defaultBranch main` agar setiap repositori baru otomatis memakai cabang utama bernama `main`.',
      ],
      table: {
        caption: 'Perbedaan Git vs GitHub & Perintah Konfigurasi Awal',
        headers: ['Istilah / Perintah', 'Berjalan Di Mana', 'Fungsi Utama'],
        rows: [
          ['Git', 'Lokal (laptop sendiri)', 'Mencatat riwayat perubahan file dan mengelola titik simpan'],
          ['GitHub', 'Online (cloud web)', 'Menyimpan cadangan repositori Git, portofolio, dan hosting statis'],
          ['git --version', 'Terminal', 'Memastikan Git sudah terpasang dan mengecek versinya'],
          ['git config --global user.name', 'Terminal', 'Mengatur nama pemilik pada setiap catatan riwayat'],
          ['git config --global user.email', 'Terminal', 'Mengatur email (samakan dengan email akun GitHub)'],
          ['git config --global init.defaultBranch main', 'Terminal', 'Menjadikan `main` sebagai nama cabang utama bawaan'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Verifikasi & Konfigurasi Identitas Git',
        language: 'bash',
        caption: 'Jalankan satu baris per Enter di Windows PowerShell (tanpa &&). Cukup dilakukan sekali saat pertama kali memasang Git.',
        lines: [
          {
            code: 'git --version',
            syntaxFocus: 'Cek instalasi program Git',
            explanation: 'Meminta terminal mencetak nomor versi Git yang terpasang, misalnya `git version 2.47.1.windows.1`.',
            whyUsed: 'Membuktikan Git sudah siap dipakai sebelum melanjutkan langkah konfigurasi.',
          },
          {
            code: 'git config --global user.name "Budi Santoso"',
            syntaxFocus: 'Atur nama global (--global)',
            explanation: 'Menyimpan nama penulis yang akan tertera pada setiap titik simpan di seluruh proyek laptopmu.',
            whyUsed: 'Agar riwayat perubahan jelas siapa yang membuatnya (bukan anonim).',
          },
          {
            code: 'git config --global user.email "budi@contoh.id"',
            syntaxFocus: 'Atur email global',
            explanation: 'Menyimpan alamat email penulis; gunakan email yang sama dengan akun GitHub (atau email noreply GitHub untuk privasi).',
            whyUsed: 'Menghubungkan catatan riwayat di laptop dengan profil akun GitHub milikmu.',
          },
          {
            code: 'git config --global init.defaultBranch main',
            syntaxFocus: 'Standar nama cabang utama',
            explanation: 'Mengatur agar repositori baru nanti otomatis memakai nama cabang `main` (bukan nama lama `master`).',
            whyUsed: 'Selaras dengan standar bawaan GitHub modern sehingga tidak bingung saat menyinkronkan nanti.',
          },
          {
            code: 'git config --list',
            syntaxFocus: 'Periksa daftar konfigurasi aktif',
            explanation: 'Menampilkan seluruh pengaturan Git yang aktif beserta nilai yang baru saja kamu simpan.',
            whyUsed: 'Memastikan tidak ada salah ketik nama atau email sebelum mulai mencatat proyek Toko Karsa.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m1-ex1',
          title: 'Bedakan Git (Lokal) vs GitHub (Online)',
          instruction:
            'Ganti tanda ??? pada dua baris berikut dengan Git atau GitHub sesuai tempat kerjanya.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan Git atau GitHub\nconsole.log("Alat pencatat riwayat lokal di laptop:", "???");\nconsole.log("Layanan web online penyimpan repositori:", "???");\n',
          expectedOutput: [
            'Alat pencatat riwayat lokal di laptop: Git',
            'Layanan web online penyimpan repositori: GitHub',
          ],
          hints: [
            'Aplikasi yang terpasang di komputermu dan bisa dipakai tanpa internet adalah Git.',
            'Situs web di internet untuk menyimpan cadangan proyek dan portofolio adalah GitHub.',
          ],
          solution:
            'console.log("Alat pencatat riwayat lokal di laptop:", "Git");\nconsole.log("Layanan web online penyimpan repositori:", "GitHub");',
        },
        {
          id: 'f08-m1-ex2',
          title: 'Perintah Cek Versi & Nama Cabang Utama',
          instruction:
            'Lengkapi perintah untuk mengecek versi Git dan nama cabang utama standar modern. Ganti masing-masing ??? dengan jawaban yang tepat.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah/nilai yang tepat\nconsole.log("Perintah cek versi Git:", "???");\nconsole.log("Nama cabang utama standar modern:", "???");\n',
          expectedOutput: [
            'Perintah cek versi Git: git --version',
            'Nama cabang utama standar modern: main',
          ],
          hints: [
            'Perintah pengecekan versi memakai tanda hubung ganda: git --version.',
            'GitHub modern memakai nama cabang utama empat huruf: main.',
          ],
          solution:
            'console.log("Perintah cek versi Git:", "git --version");\nconsole.log("Nama cabang utama standar modern:", "main");',
        },
        {
          id: 'f08-m1-ex3',
          title: 'Lengkapi Perintah Konfigurasi Email Global',
          instruction:
            'Lengkapi opsi pada git config agar pengaturan email berlaku untuk semua proyek di laptopmu. Ganti ??? dengan satu kata opsi yang dimulai tanda hubung ganda.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan opsi konfigurasi untuk seluruh proyek di laptop\nconsole.log("Opsi seluruh proyek:", "???");\nconsole.log("Perintah melihat semua setting aktif:", "git config --list");\n',
          expectedOutput: [
            'Opsi seluruh proyek: --global',
            'Perintah melihat semua setting aktif: git config --list',
          ],
          hints: [
            'Opsi yang berarti berlaku menyeluruh di seluruh proyek adalah --global.',
          ],
          solution:
            'console.log("Opsi seluruh proyek:", "--global");\nconsole.log("Perintah melihat semua setting aktif:", "git config --list");',
        },
      ],
      pitfalls: [
        {
          title: 'Perintah git tidak dikenali tepat setelah selesai instalasi',
          mistake:
            'Langsung mengetik git --version di jendela terminal yang sudah terbuka sebelum installer Git selesai.',
          industryFix:
            'Tutup seluruh jendela terminal (atau tutup ulang VS Code) agar daftar PATH sistem yang baru dimuat ulang.',
        },
        {
          title: 'Salah mengira Git harus selalu tersambung ke internet',
          mistake:
            'Menunda mencatat riwayat proyek karena sedang offline, mengira Git tidak bekerja tanpa GitHub.',
          industryFix:
            'Git tetap mencatat seluruh riwayat secara lokal di laptop. Koneksi internet hanya dibutuhkan saat menyinkronkan ke GitHub nanti.',
        },
      ],
    },
    {
      id: 'f08-m2',
      code: '08.2',
      title: 'Siklus Dasar Git: init, status, add, commit, log & diff',
      summary:
        'Setelah sub-modul ini kamu bisa memulai pencatatan Git di folder proyek, memeriksa perubahan dengan status dan diff, memilih file secara selektif dengan add, menyimpan commit atomik, serta membaca riwayat memakai log --oneline.',
      estimatedMinutes: 120,
      architectureBlueprint: {
        whatWeBuild:
          'Alur penyimpanan riwayat harian di dalam folder belajar-web/toko-karsa/ menggunakan 3 zona resmi Git.',
        whyArchitecturally:
          'Memahami 3 zona (Working Directory → Staging Area → Local Repository) mencegah kebiasaan buruk memasukkan semua file sembarangan ke dalam satu titik simpan besar.',
        componentsNeeded: [
          {
            component: 'Working Directory',
            purpose: 'Folder kerja biasa tempat kamu mengedit index.html, styles.css, atau kasir.js di VS Code.',
          },
          {
            component: 'Staging Area (Index)',
            purpose: 'Meja seleksi sementara tempat kamu menaruh file yang benar-benar siap disimpan (via git add).',
          },
          {
            component: 'Local Repository (.git)',
            purpose: 'Arsip permanen berisi rangkaian titik simpan (commit) lengkap dengan pesan dan waktu.',
          },
        ],
      },
      paragraphs: [
        'Untuk mulai mencatat riwayat sebuah folder proyek (misalnya `belajar-web/toko-karsa/`), jalankan **`git init`** tepat di dalam folder tersebut. Git akan membuat folder tersembunyi bernama **`.git`**—folder ini adalah kotak hitam tempat seluruh riwayat disimpan. Jangan pernah menghapus atau mengedit isi `.git` secara manual.',
        'Selama bekerja dengan Git, file milikmu berpindah melewati **tiga zona**. Pertama, **Working Directory** (folder kerja biasa tempat kamu mengedit file). Kedua, **Staging Area** (meja seleksi sementara: kamu memilih file mana yang siap masuk catatan lewat **`git add <nama-file>`**). Ketiga, **Local Repository** (arsip titik simpan permanen setelah kamu menjalankan **`git commit -m "pesan jelas"`**).',
        'Dua perintah pengawas yang wajib kamu biasakan sebelum menyimpan adalah **`git status`** (melihat file mana yang baru, berubah, atau sudah di Staging Area) dan **`git diff`** (melihat perbandingan baris demi baris: tanda `+` berarti baris ditambahkan, tanda `-` berarti baris dihapus). Setelah file dimasukkan dengan `git add`, `git diff` biasa akan tampak kosong—untuk mengintip perubahan yang sudah masuk Staging Area, gunakan **`git diff --staged`**.',
        'Biasakan menulis **commit atomik**: satu commit mewakili satu perubahan kecil yang utuh dan masuk akal, bukan menumpuk 30 perubahan acak dengan judul `"update"`. Pola pesan rapi yang sering dipakai insinyur disebut *Conventional Commits* sederhana: **`feat:`** untuk fitur baru, **`fix:`** untuk perbaikan bug, **`style:`** untuk perapian tampilan CSS, dan **`docs:`** untuk dokumentasi. Kamu juga boleh menambahkan *scope* (area fitur) di dalam tanda kurung—misalnya **`feat(kasir): ...`** atau **`style(kasir): ...`**—agar pembaca langsung tahu bagian aplikasi mana yang diubah.',
        'Coba sendiri: nanti di tab **04 Praktik di Laptop**, kamu akan menjalankan `git init` di `belajar-web/toko-karsa/`, mengecek daftar file lewat `git status`, menambahkan file satu per satu, lalu melihat commit pertamamu lewat `git log --oneline`.',
      ],
      analogy:
        'Tiga zona Git seperti berkemas kardus pindahan: **Working Directory** adalah barang-barang yang masih berserakan di kamar; **Staging Area** (`git add`) adalah barang yang sudah dipilih masuk ke dalam kardus terbuka; **Local Repository** (`git commit`) adalah kardus yang sudah dilakban rapat dan diberi label isi yang jelas.',
      bullets: [
        'Jalankan `git init` hanya sekali di folder induk proyek (`toko-karsa/`), bukan di setiap subfolder.',
        'Selalu jalankan `git status` sebelum dan sesudah `git add` agar tidak ada file rahasia atau sampah ikut terbawa.',
        'Utamakan `git add <nama-file>` secara selektif dibandingkan `git add .` secara membabi buta.',
        'Gunakan `git diff` untuk memeriksa perubahan sebelum staging, dan `git diff --staged` untuk perubahan yang sudah di staging.',
        'Tulis pesan commit pendek namun bermakna, misalnya `feat(kasir): tambah tombol kosongkan keranjang`, lalu pantau riwayat dengan `git log --oneline`.',
      ],
      table: {
        caption: 'Enam Perintah Siklus Dasar Git',
        headers: ['Perintah', 'Fungsi', 'Contoh Hasil / Catatan'],
        rows: [
          ['git init', 'Mengaktifkan Git di folder saat ini', 'Membuat folder tersembunyi `.git`'],
          ['git status', 'Mengecek kondisi file saat ini', 'Untracked (merah), Staged (hijau), Clean'],
          ['git add index.html', 'Memilih file ke Staging Area', 'Lebih aman daripada `git add .` tanpa cek'],
          ['git diff / --staged', 'Membaca baris `+` dan `-` yang berubah', 'Wajib dicek sebelum menyimpan commit'],
          ['git commit -m "feat: ..."', 'Menyimpan titik aman permanen', 'Satu commit = satu perubahan logis (atomik)'],
          ['git log --oneline', 'Melihat daftar commit ringkas', 'Menampilkan kode hash pendek & pesan commit'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Menyimpan Commit Pertama yang Rapi',
        language: 'bash',
        caption: 'Urutan kerja harian setiap kali satu bagian kecil Toko Karsa selesai dibuat atau diperbaiki.',
        lines: [
          {
            code: 'git init',
            syntaxFocus: 'Inisialisasi repositori lokal',
            explanation: 'Mengubah folder `toko-karsa/` menjadi repositori Git baru dengan cabang utama `main`.',
            whyUsed: 'Hanya dijalankan satu kali pada awal proyek.',
          },
          {
            code: 'git status',
            syntaxFocus: 'Cek daftar file',
            explanation: 'Menampilkan file mana yang belum terlacak (*untracked*) atau baru saja dimodifikasi.',
            whyUsed: 'Mencegah kamu salah memasukkan file yang belum siap atau tidak relevan.',
          },
          {
            code: 'git diff',
            syntaxFocus: 'Audit baris berubah',
            explanation: 'Menampilkan baris hijau (`+`) yang ditambah dan baris merah (`-`) yang dihapus sebelum di-add.',
            whyUsed: 'Memastikan tidak ada sisa kode percobaan atau salah ketik sebelum disimpan.',
          },
          {
            code: 'git add index.html styles.css',
            syntaxFocus: 'Staging selektif',
            explanation: 'Hanya memindahkan `index.html` dan `styles.css` ke meja seleksi Staging Area.',
            whyUsed: 'Lebih terkendali daripada memasukkan seluruh folder secara otomatis.',
          },
          {
            code: 'git diff --staged',
            syntaxFocus: 'Pratinjau isi commit',
            explanation: 'Memperlihatkan tepat perubahan apa yang akan ikut terekam ke dalam commit berikutnya.',
            whyUsed: 'Pemeriksaan terakhir sebelum lakban kardus ditutup.',
          },
          {
            code: 'git commit -m "feat: simpan halaman awal toko karsa"',
            syntaxFocus: 'Commit atomik dengan pesan jelas',
            explanation: 'Menyimpan snapshot permanen lengkap dengan pesan berawalan tipe perubahan (`feat:`).',
            whyUsed: 'Memudahkan pelacakan sejarah saat fitur bertambah banyak.',
          },
          {
            code: 'git log --oneline',
            syntaxFocus: 'Lihat riwayat ringkas',
            explanation: 'Menampilkan satu baris per commit berisi kode hash unik pendek dan pesannya.',
            whyUsed: 'Memastikan titik simpan baru sudah tercatat rapi di sejarah.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m2-ex1',
          title: 'Urutkan 3 Perintah Siklus Simpan Git',
          instruction:
            'Lengkapi urutan menyimpan perubahan satu file `kasir.js` ke riwayat Git. Ganti masing-masing ??? dengan perintah yang sesuai.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git yang tepat (pakai kutip tunggal)\nconsole.log("1. Mulai Git di folder baru:", \'???\');\nconsole.log("2. Masukkan kasir.js ke Staging Area:", \'???\');\nconsole.log("3. Simpan permanen berpesan feat: tambah keranjang:", \'???\');\n',
          expectedOutput: [
            '1. Mulai Git di folder baru: git init',
            '2. Masukkan kasir.js ke Staging Area: git add kasir.js',
            '3. Simpan permanen berpesan feat: tambah keranjang: git commit -m "feat: tambah keranjang"',
          ],
          alternativeExpectedOutputs: [
            [
              '1. Mulai Git di folder baru: git init',
              '2. Masukkan kasir.js ke Staging Area: git add kasir.js',
              "3. Simpan permanen berpesan feat: tambah keranjang: git commit -m 'feat: tambah keranjang'",
            ],
          ],
          hints: [
            'Mulai dengan git init, lalu git add diikuti nama file.',
            'Untuk menyimpan permanen dengan pesan langsung, gunakan git commit -m "feat: tambah keranjang".',
          ],
          solution:
            'console.log("1. Mulai Git di folder baru:", \'git init\');\nconsole.log("2. Masukkan kasir.js ke Staging Area:", \'git add kasir.js\');\nconsole.log("3. Simpan permanen berpesan feat: tambah keranjang:", \'git commit -m "feat: tambah keranjang"\');',
        },
        {
          id: 'f08-m2-ex2',
          title: 'Beda git diff vs git diff --staged',
          instruction:
            'File `styles.css` sudah kamu masukkan memakai `git add styles.css`. Ganti ??? dengan perintah untuk melihat isi perubahan yang sudah ada di Staging Area, dan perintah ringkas melihat daftar commit.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git yang tepat\nconsole.log("Lihat perubahan di Staging Area:", "???");\nconsole.log("Lihat riwayat commit satu baris per item:", "???");\n',
          expectedOutput: [
            'Lihat perubahan di Staging Area: git diff --staged',
            'Lihat riwayat commit satu baris per item: git log --oneline',
          ],
          alternativeExpectedOutputs: [
            [
              'Lihat perubahan di Staging Area: git diff --cached',
              'Lihat riwayat commit satu baris per item: git log --oneline',
            ],
          ],
          hints: [
            'Tambahkan bendera --staged (atau padanannya --cached) di belakang git diff.',
            'Untuk riwayat satu baris ringkas, gunakan git log --oneline.',
          ],
          solution:
            'console.log("Lihat perubahan di Staging Area:", "git diff --staged");\nconsole.log("Lihat riwayat commit satu baris per item:", "git log --oneline");',
        },
        {
          id: 'f08-m2-ex3',
          title: 'Pilih Pesan Commit Atomik yang Baik',
          instruction:
            'Pilih awalan commit yang tepat untuk perbaikan bug harga dan perapian warna CSS. Ganti ??? dengan feat:, fix:, atau style:.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan feat:, fix:, atau style:\nconsole.log("Perbaikan salah hitung total keranjang:", "???");\nconsole.log("Perapian jarak kartu produk di CSS:", "???");\nconsole.log("Penambahan fitur tombol kosongkan keranjang:", "???");\n',
          expectedOutput: [
            'Perbaikan salah hitung total keranjang: fix:',
            'Perapian jarak kartu produk di CSS: style:',
            'Penambahan fitur tombol kosongkan keranjang: feat:',
          ],
          hints: [
            'fix: untuk perbaikan kesalahan atau bug.',
            'style: untuk perapian tampilan visual tanpa mengubah logika; feat: untuk fitur baru.',
          ],
          solution:
            'console.log("Perbaikan salah hitung total keranjang:", "fix:");\nconsole.log("Perapian jarak kartu produk di CSS:", "style:");\nconsole.log("Penambahan fitur tombol kosongkan keranjang:", "feat:");',
        },
      ],
      pitfalls: [
        {
          title: 'Menjalankan git add . tanpa mengecek git status',
          mistake:
            'Langsung memasukkan seluruh isi folder secara membabi buta sehingga file catatan pribadi atau file sampah ikut masuk commit.',
          industryFix:
            'Selalu jalankan `git status` terlebih dahulu, lalu pilih file yang memang ingin disimpan dengan `git add <nama-file>`.',
        },
        {
          title: 'Menulis pesan commit asal-asalan seperti "update" atau "fix lagi"',
          mistake:
            'Menggabungkan 10 perubahan berbeda dalam satu commit berjudul samar yang mustahil dicari saat ada bug minggu depan.',
          industryFix:
            'Buat commit kecil yang fokus (atomik) dan tulis alasan singkat dengan awalan jelas seperti `feat:`, `fix:`, `style:`, atau `docs:`.',
        },
      ],
    },
    {
      id: 'f08-m3',
      code: '08.3',
      title: 'Membatalkan Kesalahan & .gitignore (restore, reset Aman, revert & stash)',
      summary:
        'Setelah sub-modul ini kamu bisa membatalkan perubahan dengan cara yang aman sesuai kondisinya, menyimpan sementara pekerjaan memakai stash, dan mencegah file sampah terlacak lewat .gitignore.',
      estimatedMinutes: 120,
      architectureBlueprint: {
        whatWeBuild:
          'Peralatan darurat saat terjadi salah edit atau salah commit, sekaligus pagar penyaring `.gitignore` di folder `toko-karsa/`.',
        whyArchitecturally:
          'Kesalahan paling mahal di Git bukan salah edit, melainkan memakai perintah penghapus riwayat yang salah pada commit yang sudah dibagikan ke tempat lain.',
        componentsNeeded: [
          {
            component: 'git restore & git restore --staged',
            purpose: 'Membatalkan edit file yang belum di-commit atau mengeluarkannya kembali dari Staging Area.',
          },
          {
            component: 'git reset (--soft / --mixed) vs git revert',
            purpose: 'Membatalkan commit lokal yang belum dibagikan (reset) atau membuat commit kebalikan yang aman (revert).',
          },
          {
            component: 'File .gitignore & git stash',
            purpose: 'Menyaring file sistem/sementara agar tidak pernah terlacak, dan menyimpan sementara editan setengah jadi.',
          },
        ],
      },
      paragraphs: [
        'Salah satu manfaat terbesar Git adalah kamu boleh membuat kesalahan tanpa panik. Namun, pilih perintah penyelamat sesuai **posisi** perubahannya. Kalau file baru diedit di Working Directory dan belum di-`add`, jalankan **`git restore nama-file`** untuk mengembalikannya ke kondisi commit terakhir. Kalau sudah terlanjur di-`add` ke Staging Area, keluarkan dulu dengan **`git restore --staged nama-file`** (isi kodemu tidak hilang!).',
        'Kalau sudah terlanjur menjadi **commit**, bedakan dua situasi. Pertama, jika commit itu masih lokal (belum dibagikan ke siapa pun), kamu bisa memakai **`git reset --soft HEAD~1`** (membatalkan commit tetapi semua perubahan tetap aman di Staging Area) atau **`git reset --mixed HEAD~1`** (kembali ke Working Directory). Sebagai catatan, **`HEAD`** adalah penunjuk posisi commit terbaru tempat kamu sedang bekerja saat ini, sehingga `HEAD~1` berarti satu commit tepat sebelum posisi sekarang. Hindari **`git reset --hard`** jika belum benar-benar yakin, karena perintah itu membuang editan tanpa ampun. Kedua, jika commit itu sudah pernah dibagikan atau diunggah ke server bersama, JANGAN menulis ulang sejarah dengan `reset`: gunakan **`git revert <kode-hash>`** yang membuat commit baru berisi kebalikan dari commit bermasalah secara aman.',
        'Kadang kamu baru mengedit setengah jalan lalu mendadak harus mengecek hal lain tanpa mau membuat commit setengah matang. Pakai **`git stash`** untuk menyimpan sementara pekerjaan ke "laci darurat" sehingga folder kerjamu kembali bersih, dan ambil lagi kapan saja memakai **`git stash pop`**.',
        'Terakhir, buat file teks bernama **`.gitignore`** di folder utama proyek untuk memberi tahu Git file mana yang **harus diabaikan** selamanya, misalnya `.DS_Store`, `Thumbs.db`, `*.log`, `catatan-pribadi.txt`, atau `.vscode/`. Catatan penting: `.gitignore` hanya mencegah file **baru** ikut terlacak. Jika suatu file sudah terlanjur masuk commit sebelumnya, keluarkan dari pengawasan Git tanpa menghapus file aslinya di laptop memakai **`git rm --cached <nama-file>`**.',
        'Coba sendiri: nanti di tab **04 Praktik di Laptop**, kamu akan membuat file `.gitignore` nyata di dalam `belajar-web/toko-karsa/` sebelum commit awal.',
      ],
      analogy:
        'Anggap **`git revert`** seperti menulis baris koreksi baru di buku kasir bertinta permanen ("koreksi salah catat baris 3")—jejak sejarahnya tetap jujur dan rapi. Sebaliknya, **`git reset --hard`** seperti merobek halaman buku langsung sehingga isi aslinya lenyap tak bersisa.',
      bullets: [
        'Editan belum di-add yang ingin dibuang: `git restore <file>` (hati-hati, editan yang belum pernah di-commit tidak kembali).',
        'File terlanjur di-add tapi batal di-commit: `git restore --staged <file>` (file tetap utuh di folder).',
        'Membatalkan 1 commit lokal terbaru tanpa kehilangan kode: `git reset --soft HEAD~1`.',
        'Membatalkan commit yang sudah dibagikan: selalu pilih `git revert <kode-hash>` (bukan `reset --hard`).',
        'Catat file sampah/lokal di `.gitignore`; bila sudah terlanjur terlacak, cabut pelacakannya dengan `git rm --cached <file>`.',
      ],
      table: {
        caption: 'Panduan Memilih Perintah Pembatalan Git yang Aman',
        headers: ['Situasi', 'Perintah Aman', 'Apakah Kode Hilang?'],
        rows: [
          ['Salah edit, belum git add', 'git restore kasir.js', 'Ya, kembali ke commit terakhir'],
          ['Salah git add, belum commit', 'git restore --staged kasir.js', 'Tidak (keluar dari Staging Area saja)'],
          ['Salah commit lokal terakhir', 'git reset --soft HEAD~1', 'Tidak (kode tetap di Staging Area)'],
          ['Salah commit yang sudah di-push', 'git revert <kode-hash>', 'Tidak (riwayat tercatat rapi)'],
          ['Mau simpan sementara editan', 'git stash / git stash pop', 'Tidak (masuk laci sementara)'],
          ['File sampah sudah terlanjur terlacak', 'git rm --cached catatan-pribadi.txt', 'Tidak di laptop (dihapus dari pelacakan Git)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Isi File .gitignore untuk Proyek Web Statis Toko Karsa',
        language: 'bash',
        caption: 'Setiap baris di file .gitignore adalah pola nama file atau folder yang tidak boleh masuk ke repositori Git.',
        lines: [
          {
            code: '# File sistem operasi otomatis',
            syntaxFocus: 'Komentar pada .gitignore (#)',
            explanation: 'Baris diawali tanda `#` adalah catatan penjelasan manusia yang diabaikan oleh Git.',
            whyUsed: 'Membantu kamu mengingat alasan mengapa pola tertentu disembunyikan.',
          },
          {
            code: '.DS_Store',
            syntaxFocus: 'Abaikan file metadata macOS',
            explanation: 'macOS otomatis membuat file tersembunyi `.DS_Store` di tiap folder yang dibuka lewat Finder.',
            whyUsed: 'Mencegah file sampah sistem mengotori riwayat commit.',
          },
          {
            code: 'Thumbs.db',
            syntaxFocus: 'Abaikan cache gambar Windows',
            explanation: 'Windows Explorer kadang membuat file tersembunyi berisi pratinjau gambar di dalam folder aset.',
            whyUsed: 'Menjaga repositori tetap bersih dan fokus pada kode proyek.',
          },
          {
            code: '*.log',
            syntaxFocus: 'Pola wildcard (*)',
            explanation: 'Tanda bintang `*` berarti cocok dengan semua nama file berakhiran `.log`.',
            whyUsed: 'File catatan log lokal bisa sangat besar dan tidak perlu dibagikan.',
          },
          {
            code: 'catatan-pribadi.txt',
            syntaxFocus: 'Nama file spesifik',
            explanation: 'Mengecualikan file draf catatan pribadi di folder proyek agar tidak ikut terunggah.',
            whyUsed: 'Menghindari data pribadi atau coretan sementara masuk ke repositori publik.',
          },
          {
            code: '.vscode/',
            syntaxFocus: 'Abaikan satu folder (diakhiri /)',
            explanation: 'Tanda garis miring di akhir menandakan seluruh isi folder pengaturan lokal VS Code diabaikan.',
            whyUsed: 'Mencegah perbedaan pengaturan editor pribadi mengacaukan proyek.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m3-ex1',
          title: 'Keluarkan File dari Staging Area Tanpa Menghapus Kode',
          instruction:
            'Kamu tidak sengaja menjalankan `git add catatan-pribadi.txt` padahal belum mau di-commit. Ganti ??? dengan perintah untuk mengeluarkannya dari Staging Area tanpa menghapus isinya.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah membatalkan staging\nconsole.log("Keluarkan dari Staging Area:", "???");\nconsole.log("Simpan sementara editan setengah jadi:", "git stash");\n',
          expectedOutput: [
            'Keluarkan dari Staging Area: git restore --staged catatan-pribadi.txt',
            'Simpan sementara editan setengah jadi: git stash',
          ],
          hints: [
            'Gunakan git restore disertai opsi --staged lalu nama filenya.',
          ],
          solution:
            'console.log("Keluarkan dari Staging Area:", "git restore --staged catatan-pribadi.txt");\nconsole.log("Simpan sementara editan setengah jadi:", "git stash");',
        },
        {
          id: 'f08-m3-ex2',
          title: 'Pilih Perintah Aman untuk Membatalkan Commit Bersama',
          instruction:
            'Bedakan perintah yang aman untuk membatalkan commit yang sudah dibagikan vs perintah untuk mengambil kembali simpanan dari `git stash`. Ganti masing-masing ???.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah yang tepat\nconsole.log("Batalkan commit yang sudah dibagikan secara aman:", "???");\nconsole.log("Ambil kembali editan dari laci stash:", "???");\n',
          expectedOutput: [
            'Batalkan commit yang sudah dibagikan secara aman: git revert <kode-hash>',
            'Ambil kembali editan dari laci stash: git stash pop',
          ],
          alternativeExpectedOutputs: [
            [
              'Batalkan commit yang sudah dibagikan secara aman: git revert <hash>',
              'Ambil kembali editan dari laci stash: git stash pop',
            ],
          ],
          hints: [
            'Untuk membuat commit kebalikan yang aman tanpa menghapus sejarah, pakai git revert <kode-hash> (atau git revert <hash>).',
            'Pasangan dari git stash untuk mengembalikan pekerjaan adalah git stash pop.',
          ],
          solution:
            'console.log("Batalkan commit yang sudah dibagikan secara aman:", "git revert <kode-hash>");\nconsole.log("Ambil kembali editan dari laci stash:", "git stash pop");',
        },
        {
          id: 'f08-m3-ex3',
          title: 'Lepas Pelacakan File yang Terlanjur Masuk Git',
          instruction:
            'File `rahasia.log` sudah terlanjur di-commit sebelumnya sehingga menulisnya di `.gitignore` saja tidak cukup. Ganti ??? dengan perintah untuk melepasnya dari pelacakan Git tanpa menghapus file aslinya di laptop.',
          difficulty: 3,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah melepas tracking tanpa menghapus file lokal\nconsole.log("Hentikan pelacakan tanpa hapus file:", "???");\nconsole.log("Nama file daftar pengecualian Git:", ".gitignore");\n',
          expectedOutput: [
            'Hentikan pelacakan tanpa hapus file: git rm --cached rahasia.log',
            'Nama file daftar pengecualian Git: .gitignore',
          ],
          hints: [
            'Gunakan git rm disertai opsi --cached sebelum nama filenya.',
          ],
          solution:
            'console.log("Hentikan pelacakan tanpa hapus file:", "git rm --cached rahasia.log");\nconsole.log("Nama file daftar pengecualian Git:", ".gitignore");',
        },
      ],
      pitfalls: [
        {
          title: 'Menjalankan git reset --hard padahal masih butuh kode yang diubah',
          mistake:
            'Panik ingin membatalkan 1 kesalahan lalu mengetik `git reset --hard`, akibatnya seluruh editan baru ikut hilang permanen.',
          industryFix:
            'Selalu coba `git reset --soft HEAD~1` atau `git stash` dulu agar editanmu tidak pernah hilang sebelum diperiksa.',
        },
        {
          title: 'Mengira .gitignore langsung menghapus file yang sudah terlanjur di-commit',
          mistake:
            'Menambahkan nama file ke `.gitignore` lalu heran mengapa Git masih mencatat setiap kali file tersebut diubah.',
          industryFix:
            '`.gitignore` hanya berlaku untuk file baru. Jalankan `git rm --cached <file>` lalu commit agar pelacakannya berhenti.',
        },
      ],
    },
    {
      id: 'f08-m4',
      code: '08.4',
      title: 'Branch, Merge & Menyelesaikan Merge Conflict',
      summary:
        'Setelah sub-modul ini kamu bisa membuat cabang kerja terpisah untuk bereksperimen dengan aman, menggabungkannya kembali ke branch main memakai merge, serta menyelesaikan merge conflict langkah demi langkah.',
      estimatedMinutes: 120,
      architectureBlueprint: {
        whatWeBuild:
          'Alur kerja bercabang di `toko-karsa/`: branch `main` selalu stabil, sementara perubahan baru dikerjakan aman di branch fitur seperti `feat/banner-promo`.',
        whyArchitecturally:
          'Mengerjakan fitur langsung di `main` membuat situs utamamu rawan rusak saat eksperimen belum selesai. Branch mengisolasi perubahan sampai benar-benar lulus cek di browser.',
        componentsNeeded: [
          {
            component: 'git switch -c feat/...',
            purpose: 'Membuat cabang fitur baru sekaligus langsung berpindah ke sana (padanan modern dari `git checkout -b`).',
          },
          {
            component: 'git merge <nama-branch>',
            purpose: 'Menggabungkan hasil kerja dari cabang fitur kembali ke cabang `main` setelah selesai diuji.',
          },
          {
            component: 'Resolusi Merge Conflict',
            purpose: 'Memilih versi baris yang benar saat dua cabang mengubah baris yang persis sama, menghapus penanda konflik, lalu commit.',
          },
        ],
      },
      paragraphs: [
        '**Branch** (cabang) adalah jalur sejarah paralel di dalam satu repositori yang sama. Bayangkan cabang **`main`** sebagai jalur utama yang harus selalu bersih dan siap dipakai. Ketika kamu ingin mencoba menambahkan fitur baru—misalnya banner promo di halaman Toko Karsa—buat cabang baru dengan **`git switch -c feat/banner-promo`** (pada tutorial lama kamu juga akan melihat padanan yang sama fungsinya: **`git checkout -b feat/banner-promo`**).',
        'Selama berada di cabang `feat/banner-promo`, semua perubahan dan commit yang kamu buat **tidak mengganggu** cabang `main`. Kamu bisa mengecek daftar cabang dan posisi aktifmu lewat **`git branch`** (cabang aktif ditandai bintang `*`). Begitu fitur barunya sudah jalan mulus di Live Server, pindah kembali ke `main` dengan **`git switch main`**, lalu gabungkan hasilnya memakai **`git merge feat/banner-promo`**. Setelah tergabung rapi, kamu boleh menghapus label cabang fitur yang sudah selesai dengan **`git branch -d feat/banner-promo`**.',
        'Bagaimana jika cabang `main` dan cabang fitur sama-sama mengubah **baris yang persis sama** di sebuah file? Git tidak mau menebak sembarangan, jadi ia berhenti dan memunculkan **merge conflict** (bentrok penggabungan). Jangan panik—ini kejadian sangat normal! Saat dibuka di VS Code, Git menandai baris bentrok dengan tiga pembatas jelas: `<<<<<<< HEAD` (versi cabang saat ini), `=======` (garis pemisah), dan `>>>>>>> feat/banner-promo` (versi cabang yang digabung).',
        'Cara menyelesaikannya sederhana: (1) pilih baris yang benar (atau gabungkan keduanya dengan rapi), (2) **hapus ketiga penanda** `<<<<<<<`, `=======`, dan `>>>>>>>`, (3) simpan file lalu tes sebentar di browser, dan (4) jalankan `git add <file>` diikuti `git commit` untuk mengakhiri penggabungan.',
        'Coba sendiri: nanti di tab **04 Praktik di Laptop**, kamu akan membuat cabang `feat/banner-promo`, menambahkan banner sederhana di halaman Toko Karsa, memeriksa `git diff`, lalu menggabungkannya kembali ke `main`.',
      ],
      analogy:
        'Branch seperti membuat **fotokopi naskah** buku Toko Karsa untuk mencoret-coret ide bab baru. Naskah asli di meja (`main`) tetap rapi dan bisa dibaca siapa saja. Setelah ide barumu mantap, barulah kamu menyalin bagian yang disetujui kembali ke naskah asli (`git merge`).',
      bullets: [
        'Jaga cabang `main` tetap stabil; buat cabang baru setiap mulai eksperimen atau fitur kecil.',
        '`git switch -c nama-branch` adalah perintah modern untuk membuat & pindah cabang (`git checkout -b nama-branch` juga masih valid).',
        'Untuk menggabungkan cabang fitur ke `main`: pindah dulu ke `main`, baru jalankan `git merge nama-branch`.',
        'Hapus cabang yang sudah digabung dengan `git branch -d nama-branch` agar daftar cabang tetap rapi.',
        'Saat muncul merge conflict, selalu pastikan tidak ada sisa tanda `<<<<<<<`, `=======`, atau `>>>>>>>` sebelum commit.',
      ],
      table: {
        caption: 'Perintah Branch & Merge yang Paling Sering Dipakai',
        headers: ['Perintah', 'Fungsi', 'Kapan Dipakai'],
        rows: [
          ['git branch', 'Melihat daftar branch & tanda `*` branch aktif', 'Saat lupa sedang berada di cabang mana'],
          ['git switch -c feat/nama', 'Membuat & langsung pindah ke branch baru', 'Sebelum mulai membuat fitur baru'],
          ['git checkout -b feat/nama', 'Padanan lama membuat & pindah branch', 'Masih banyak ditemui di dokumentasi & tutorial'],
          ['git switch main', 'Kembali ke cabang utama', 'Sebelum melakukan merge atau mengecek versi stabil'],
          ['git merge feat/nama', 'Menggabungkan branch fitur ke branch aktif', 'Saat berada di `main` dan fitur sudah lolos uji'],
          ['git branch -d feat/nama', 'Menghapus label branch yang sudah digabung', 'Merapikan daftar cabang setelah merge selesai'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Anatomi Merge Conflict di HTML',
        language: 'html',
        caption: 'Inilah penanda asli yang dibuat Git saat dua cabang mengubah baris judul yang sama.',
        lines: [
          {
            code: '<<<<<<< HEAD',
            syntaxFocus: 'Awal versi cabang aktif (HEAD)',
            explanation: 'Menandakan isi tepat di bawah garis ini berasal dari cabang tempat kamu berada sekarang (biasanya `main`).',
            whyUsed: 'Membantu kamu mengenali mana perubahan lama yang sedang berjalan di cabang utama.',
          },
          {
            code: '<h1>Toko Karsa</h1>',
            syntaxFocus: 'Isi versi cabang main',
            explanation: 'Judul asli yang sebelumnya tersimpan di cabang `main`.',
            whyUsed: 'Opsi pertama yang bisa kamu pertahankan atau gabungkan.',
          },
          {
            code: '=======',
            syntaxFocus: 'Garis pemisah dua versi',
            explanation: 'Memisahkan versi cabang saat ini (atas) dari versi cabang yang sedang digabung (bawah).',
            whyUsed: 'Agar mata kamu langsung melihat perbedaan kedua baris dengan jelas.',
          },
          {
            code: '<h1>Toko Karsa — Promo Kopi</h1>',
            syntaxFocus: 'Isi versi cabang fitur',
            explanation: 'Judul baru yang diedit di dalam cabang fitur `feat/banner-promo`.',
            whyUsed: 'Opsi kedua yang ditawarkan oleh cabang yang sedang di-merge.',
          },
          {
            code: '>>>>>>> feat/banner-promo',
            syntaxFocus: 'Akhir blok conflict',
            explanation: 'Menunjukkan nama cabang sumber yang membawa perubahan versi kedua.',
            whyUsed: 'Wajib ikut dihapus bersama `<<<<<<<` dan `=======` setelah kamu memilih hasil akhir.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m4-ex1',
          title: 'Buat & Pindah ke Branch Fitur Baru',
          instruction:
            'Lengkapi perintah modern untuk membuat cabang baru bernama `feat/promo` sekaligus langsung berpindah ke sana, dan perintah kembali ke `main`.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git modern\nconsole.log("Buat & pindah ke feat/promo:", "???");\nconsole.log("Kembali ke cabang utama:", "???");\n',
          expectedOutput: [
            'Buat & pindah ke feat/promo: git switch -c feat/promo',
            'Kembali ke cabang utama: git switch main',
          ],
          alternativeExpectedOutputs: [
            [
              'Buat & pindah ke feat/promo: git checkout -b feat/promo',
              'Kembali ke cabang utama: git checkout main',
            ],
            [
              'Buat & pindah ke feat/promo: git checkout -b feat/promo',
              'Kembali ke cabang utama: git switch main',
            ],
          ],
          hints: [
            'Gunakan git switch -c feat/promo (atau padanan lamanya git checkout -b feat/promo).',
            'Untuk kembali ke cabang utama yang sudah ada, cukup git switch main.',
          ],
          solution:
            'console.log("Buat & pindah ke feat/promo:", "git switch -c feat/promo");\nconsole.log("Kembali ke cabang utama:", "git switch main");',
        },
        {
          id: 'f08-m4-ex2',
          title: 'Gabungkan & Rapikan Branch yang Sudah Selesai',
          instruction:
            'Kamu sudah kembali berada di cabang `main`. Ganti ??? dengan perintah menggabungkan `feat/promo` ke `main`, lalu menghapus label cabang `feat/promo`.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git yang tepat\nconsole.log("Gabungkan feat/promo ke main:", "???");\nconsole.log("Hapus label cabang feat/promo:", "???");\n',
          expectedOutput: [
            'Gabungkan feat/promo ke main: git merge feat/promo',
            'Hapus label cabang feat/promo: git branch -d feat/promo',
          ],
          hints: [
            'Perintah menggabungkan cabang adalah git merge diikuti nama cabangnya.',
            'Untuk menghapus cabang yang sudah digabung secara aman, pakai git branch -d diikuti nama cabang.',
          ],
          solution:
            'console.log("Gabungkan feat/promo ke main:", "git merge feat/promo");\nconsole.log("Hapus label cabang feat/promo:", "git branch -d feat/promo");',
        },
        {
          id: 'f08-m4-ex3',
          title: 'Langkah Akhir Menyelesaikan Merge Conflict',
          instruction:
            'Setelah memilih baris yang benar dan menghapus ketiga penanda konflik (`<<<<<<<`, `=======`, `>>>>>>>`) lalu menyimpan file, dua perintah apa yang wajib dijalankan agar merge tuntas? Untuk langkah 2, tulis perintah commit tanpa `-m` (pesan merge otomatis sudah disiapkan Git). Ganti ???.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git (file konflik: index.html)\nconsole.log("Langkah 1 setelah simpan file:", "???");\nconsole.log("Langkah 2 menutup penggabungan:", "???");\n',
          expectedOutput: [
            'Langkah 1 setelah simpan file: git add index.html',
            'Langkah 2 menutup penggabungan: git commit',
          ],
          alternativeExpectedOutputs: [
            [
              'Langkah 1 setelah simpan file: git add index.html',
              'Langkah 2 menutup penggabungan: git merge --continue',
            ],
          ],
          hints: [
            'Tandai file yang sudah rapi di Staging Area memakai git add index.html.',
            'Akhiri status merge dengan git commit tanpa -m (atau padanannya git merge --continue); pesan otomatis merge sudah disiapkan Git.',
          ],
          solution:
            'console.log("Langkah 1 setelah simpan file:", "git add index.html");\nconsole.log("Langkah 2 menutup penggabungan:", "git commit");',
        },
      ],
      pitfalls: [
        {
          title: 'Salah arah saat menjalankan git merge',
          mistake:
            'Masih berada di branch `feat/promo` lalu mengetik `git merge feat/promo`, sehingga cabang `main` tidak ikut menerima perubahan.',
          industryFix:
            'Selalu pastikan kamu pindah dulu ke cabang penerima (`git switch main`), cek dengan `git branch`, baru jalankan `git merge feat/promo`.',
        },
        {
          title: 'Lupa menghapus penanda konflik dari file HTML atau JS',
          mistake:
            'Langsung commit sementara tanda `<<<<<<< HEAD` atau `>>>>>>>` masih tertinggal, membuat teks aneh muncul di halaman web.',
          industryFix:
            'Hapus seluruh ketiga baris penanda konflik, simpan file, cek sebentar di browser, baru `git add` dan `git commit`.',
        },
      ],
    },
    {
      id: 'f08-m5',
      code: '08.5',
      title: 'GitHub: Remote, Push, Pull, Clone & README.md',
      summary:
        'Setelah sub-modul ini kamu bisa menyambungkan repositori lokal ke GitHub memakai remote origin, mengirim perubahan dengan push, mengambil pembaruan dengan pull atau clone, dan menulis README.md yang informatif.',
      estimatedMinutes: 130,
      architectureBlueprint: {
        whatWeBuild:
          'Jembatan antara folder `toko-karsa/` di laptopmu dan repositori publik di `github.com/<username>/toko-karsa` lengkap dengan halaman sampul `README.md`.',
        whyArchitecturally:
          'Jika laptopmu rusak atau hilang, repositori lokal ikut lenyap. Menyinkronkan ke remote GitHub memberi cadangan cloud sekaligus etalase portofolio yang mudah dibagikan lewat satu tautan.',
        componentsNeeded: [
          {
            component: 'Remote origin',
            purpose: 'Nama panggilan standar untuk alamat URL repositori GitHub milikmu di internet.',
          },
          {
            component: 'push / pull / clone',
            purpose: 'Tiga arah sinkronisasi: unggah commit baru (push), tarik pembaruan terbaru (pull), atau unduh proyek utuh ke komputer lain (clone).',
          },
          {
            component: 'README.md (Markdown)',
            purpose: 'Halaman sampul otomatis yang langsung tampil di bawah daftar file pada halaman GitHub repositorimu.',
          },
        ],
      },
      paragraphs: [
        'Sejauh ini semua riwayat Git-mu masih tersimpan di laptop sendiri. Sekarang saatnya menyambungkannya ke **GitHub**. Buat repositori baru di GitHub (misalnya bernama `toko-karsa`, pilih **Public** supaya nanti mudah diaktifkan ke GitHub Pages dan ditunjukkan sebagai portofolio). Karena di laptop kita sudah punya commit awal, biarkan opsi "Add a README file" dan ".gitignore" di halaman GitHub **kosong** agar riwayatnya langsung cocok.',
        'Hubungkan folder lokal dengan alamat GitHub memakai **`git remote add origin https://github.com/<username>/toko-karsa.git`**. Kata **`origin`** hanyalah nama alias standar untuk alamat URL tersebut. Periksa hasilnya lewat **`git remote -v`**. Lalu unggah cabang `main` untuk pertama kali memakai **`git push -u origin main`**—opsi **`-u`** (*upstream*) mengikat cabang `main` lokal dengan `origin/main` agar di lain waktu kamu cukup mengetik **`git push`** saja.',
        'Saat pertama kali melakukan `git push`, GitHub **tidak lagi menerima password akun biasa** lewat terminal. Di Windows, **Git Credential Manager (GCM)** akan otomatis membuka jendela login browser yang jauh lebih aman—cukup ikuti proses masuk dan otorisasi sekali saja. Sebagai alternatif (misalnya bila jendela browser GCM tidak muncul atau kamu bekerja di terminal tanpa browser), kamu bisa membuat **Personal Access Token (PAT)** di menu **Settings → Developer settings → Personal access tokens** di GitHub lalu memasukkannya saat diminta password—ingat, simpan PAT dengan aman dan jangan pernah menuliskannya di dalam kode proyek atau `README.md`. Sementara untuk menarik pembaruan dari GitHub ke laptopmu pakai **`git pull`**, dan untuk mengunduh salinan penuh proyek ke komputer lain pakai **`git clone <url>`**.',
        'Jangan lupa menambahkan file **`README.md`** di folder utama proyek. Ekstensi `.md` berarti **Markdown**—bahasa teks sederhana memakai `#` untuk judul, `-` untuk daftar poin, dan `[teks](url)` untuk tautan. GitHub otomatis merender `README.md` menjadi halaman sampul proyek yang enak dibaca pengunjung.',
        'Coba sendiri: nanti di tab **04 Praktik di Laptop**, kamu akan benar-benar membuat repositori `toko-karsa` di GitHub, menghubungkan `origin`, melakukan `push`, dan membuka halaman proyekmu langsung di browser.',
      ],
      analogy:
        'Anggap repositori lokal di laptopmu seperti **folder kerja di meja rumah**, sedangkan **GitHub (`origin`)** seperti **brankas penyimpanan di bank**: `git push` menyetor salinan hasil kerjamu ke brankas, `git pull` mengambil pembaruan terbaru ke meja, dan `git clone` membuat meja kerja kembar lengkap saat kamu pindah ke laptop baru.',
      bullets: [
        'Saat membuat repositori GitHub untuk proyek yang sudah di-`git init` di laptop, biarkan centang README & .gitignore kosong dulu.',
        '`origin` adalah nama panggilan standar untuk URL repositori utama di GitHub; periksa dengan `git remote -v`.',
        'Unggahan pertama memakai `git push -u origin main`; setelah itu cukup ketik `git push`.',
        'Gunakan login browser via Git Credential Manager (jangan pernah menulis token/password langsung di dalam kode atau README).',
        'Selalu lengkapi proyek dengan `README.md` berisi nama proyek, ringkasan fitur, dan tautan demo.',
      ],
      table: {
        caption: 'Perintah Sinkronisasi Lokal ↔ GitHub',
        headers: ['Perintah', 'Arah Data', 'Kapan Dipakai'],
        rows: [
          ['git remote add origin <url>', 'Mendaftarkan alamat', 'Sekali di awal untuk menghubungkan folder ke GitHub'],
          ['git remote -v', 'Cek alamat', 'Memastikan URL `origin` tidak salah ketik'],
          ['git push -u origin main', 'Laptop → GitHub', 'Unggahan pertama cabang `main` agar terikat'],
          ['git push', 'Laptop → GitHub', 'Mengunggah commit baru berikutnya'],
          ['git pull', 'GitHub → Laptop', 'Mengambil pembaruan terbaru ke folder yang sudah ada'],
          ['git clone <url>', 'GitHub → Folder baru', 'Mengunduh repositori penuh ke komputer baru'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Contoh File README.md untuk Toko Karsa',
        language: 'markdown',
        caption: 'Markdown ringan ini akan otomatis tampil rapi sebagai halaman depan di repositori GitHub milikmu.',
        lines: [
          {
            code: '# Toko Karsa — Web Statis & Kasir Mini',
            syntaxFocus: 'Heading 1 Markdown (#)',
            explanation: 'Tanda satu pagar `#` membuat judul besar paling atas di halaman repositori GitHub.',
            whyUsed: 'Langsung menjelaskan identitas proyek dalam satu detik pertama.',
          },
          {
            code: 'Proyek belajar web dari nol: landing page responsif dan keranjang kasir lokal.',
            syntaxFocus: 'Paragraf ringkas',
            explanation: 'Teks biasa otomatis tampil sebagai paragraf deskripsi proyek.',
            whyUsed: 'Membantu pengunjung memahami tujuan aplikasi tanpa membuka satu per satu file.',
          },
          {
            code: '## Fitur Utama',
            syntaxFocus: 'Heading 2 Markdown (##)',
            explanation: 'Membuat subjudul bagian di bawah judul utama.',
            whyUsed: 'Menjaga struktur README mudah dipindai.',
          },
          {
            code: '- Landing page responsif (HTML5 & CSS)',
            syntaxFocus: 'Daftar poin (-)',
            explanation: 'Tanda hubung di awal baris otomatis diubah menjadi bullet point.',
            whyUsed: 'Merangkum kemampuan proyek secara padat dan jelas.',
          },
          {
            code: '- Keranjang belanja tersimpan di localStorage',
            syntaxFocus: 'Poin fitur kedua',
            explanation: 'Menyebutkan fitur interaktif dari proyek mini Fase 07.',
            whyUsed: 'Menunjukkan perkembangan nyata dari halaman statis ke interaktif.',
          },
          {
            code: '## Demo Live',
            syntaxFocus: 'Subjudul tautan online',
            explanation: 'Tempat menaruh tautan publik setelah GitHub Pages diaktifkan di sub-modul 08.6.',
            whyUsed: 'Pengunjung bisa langsung mencoba website tanpa mengunduh kode.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m5-ex1',
          title: 'Daftarkan Remote GitHub & Cek Alamatnya',
          instruction:
            'Lengkapi perintah untuk mendaftarkan URL `https://github.com/budi/toko-karsa.git` ke nama alias remote standar GitHub, serta perintah untuk memverifikasi daftar URL remote yang aktif.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git yang tepat\nconsole.log("Daftarkan remote utama:", "???");\nconsole.log("Cek daftar URL remote:", "???");\n',
          expectedOutput: [
            'Daftarkan remote utama: git remote add origin https://github.com/budi/toko-karsa.git',
            'Cek daftar URL remote: git remote -v',
          ],
          hints: [
            'Gunakan git remote add diikuti nama alias standar GitHub dan URL https://github.com/budi/toko-karsa.git.',
            'Tambahkan opsi -v (verbose) di belakang git remote.',
          ],
          solution:
            'console.log("Daftarkan remote utama:", "git remote add origin https://github.com/budi/toko-karsa.git");\nconsole.log("Cek daftar URL remote:", "git remote -v");',
        },
        {
          id: 'f08-m5-ex2',
          title: 'Perintah Unggah Pertama & Tarik Pembaruan',
          instruction:
            'Lengkapi perintah untuk mengunggah cabang `main` pertama kali (sekaligus mengikatnya) serta perintah untuk mengambil pembaruan terbaru dari GitHub.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah Git yang tepat\nconsole.log("Push pertama cabang main:", "???");\nconsole.log("Tarik update terbaru ke folder lokal:", "???");\n',
          expectedOutput: [
            'Push pertama cabang main: git push -u origin main',
            'Tarik update terbaru ke folder lokal: git pull',
          ],
          hints: [
            'Sertakan opsi -u sebelum origin main agar cabang lokal terikat.',
            'Kebalikan dari git push adalah git pull.',
          ],
          solution:
            'console.log("Push pertama cabang main:", "git push -u origin main");\nconsole.log("Tarik update terbaru ke folder lokal:", "git pull");',
        },
        {
          id: 'f08-m5-ex3',
          title: 'Bedakan git clone vs git pull',
          instruction:
            'Kamu pindah ke laptop baru yang belum punya folder `toko-karsa` sama sekali. Ganti ??? dengan nama perintah (`git clone` atau `git pull`) yang tepat untuk tiap situasi.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan git clone atau git pull\nconsole.log("Laptop baru belum punya folder proyek:", "???");\nconsole.log("Laptop lama sudah punya folder, mau ambil update:", "???");\n',
          expectedOutput: [
            'Laptop baru belum punya folder proyek: git clone',
            'Laptop lama sudah punya folder, mau ambil update: git pull',
          ],
          hints: [
            'Untuk menyalin repositori pertama kali ke folder baru, gunakan git clone.',
            'Untuk memperbarui folder proyek yang sudah ada di laptop, gunakan git pull.',
          ],
          solution:
            'console.log("Laptop baru belum punya folder proyek:", "git clone");\nconsole.log("Laptop lama sudah punya folder, mau ambil update:", "git pull");',
        },
      ],
      pitfalls: [
        {
          title: 'Mencoba memasukkan password akun GitHub biasa di terminal',
          mistake:
            'Mengira login Git di terminal sama seperti login situs biasa sehingga selalu gagal ditolak autentikasi.',
          industryFix:
            'Biarkan Git Credential Manager membuka jendela login browser untuk otorisasi aman (bukan mengetik password biasa di prompt).',
        },
        {
          title: 'Membuat README otomatis di GitHub padahal lokal sudah punya commit',
          mistake:
            'Mencentang "Add a README file" saat membuat repo kosong di GitHub sehingga `git push` ditolak karena kedua riwayat tidak saling terhubung.',
          industryFix:
            'Buat repositori GitHub benar-benar kosong terlebih dulu, lalu lakukan `git push -u origin main` dari laptop.',
        },
      ],
    },
    {
      id: 'f08-m6',
      code: '08.6',
      title: 'Deploy Statis Pertama & Git sebagai Sabuk Pengaman Kerja Bersama AI',
      summary:
        'Setelah sub-modul ini kamu bisa menayangkan website Toko Karsa ke internet publik lewat GitHub Pages, menghindari bug path/huruf kapital saat online, serta memakai Git sebagai sabuk pengaman saat meminta bantuan AI.',
      estimatedMinutes: 130,
      architectureBlueprint: {
        whatWeBuild:
          'Peluncuran publik pertama `toko-karsa/` di `https://<username>.github.io/toko-karsa/` sekaligus kebiasaan kerja aman bersama asisten AI.',
        whyArchitecturally:
          'Online sejak awal memberi motivasi nyata sekaligus mengajarkan perbedaan penting antara laptop Windows (tidak peka huruf besar/kecil) dan server web Linux (peka huruf besar/kecil).',
        componentsNeeded: [
          {
            component: 'GitHub Pages (Hosting Statis Gratis)',
            purpose: 'Menayangkan file HTML, CSS, JS, dan gambar langsung dari cabang `main` GitHub menjadi URL publik HTTPS.',
          },
          {
            component: 'Path Relatif Aman (./styles.css)',
            purpose: 'Menjamin file CSS/JS/gambar tetap ketemu ketika situs berada di subpath `/toko-karsa/`.',
          },
          {
            component: 'Sabuk Pengaman AI (Branch + Diff)',
            purpose: 'Mencegah perubahan besar dari AI merusak kode sehat tanpa jejak atau titik kembali.',
          },
        ],
      },
      paragraphs: [
        'Inilah momen besar penutup Blok B: **menayangkan website Toko Karsa agar bisa dibuka lewat URL publik dari HP siapa pun!** Karena proyek `toko-karsa/` hanya terdiri dari file statis (`index.html`, `kasir.html`, `styles.css`, `kasir.js`, dan folder `gambar/`), kamu bisa menayangkannya gratis memakai **GitHub Pages**. Caranya: buka repositori GitHub → **Settings** → **Pages** → pada bagian *Build and deployment* pilih *Source: Deploy from a branch* → pilih **`main`** dan folder **`/ (root)`** → klik **Save**. Tunggu 1–2 menit lalu buka `https://<username>.github.io/toko-karsa/`.',
        'Selain GitHub Pages, ada juga layanan hosting statis populer lain seperti **Netlify** dan **Vercel** yang sama-sama terhubung ke GitHub dan otomatis memperbarui tampilan situs setiap kali kamu menjalankan `git push`. Untuk proyek belajar HTML/CSS/JS pertama, GitHub Pages adalah pilihan paling sederhana karena tidak perlu akun tambahan.',
        'Dua jebakan paling sering saat pertama kali online: Pertama, **server web Linux bersifat *case-sensitive*** (membedakan huruf besar dan kecil). Di Windows `Styles.css` dan `styles.css` dianggap sama, tetapi saat online gambar atau CSS bisa gagal dimuat dengan error `404`! Biasakan seluruh nama file dan folder memakai huruf kecil semua (terutama **`index.html`**). Kedua, **jangan memakai garis miring di depan path** (seperti `/styles.css`); gunakan path relatif **`./styles.css`** atau tautan halaman **`<a href="./kasir.html">`** agar tetap ditemukan di dalam alamat `.../toko-karsa/`.',
        'Terakhir, jadikan Git sebagai **sabuk pengaman nomor satu saat bekerja bersama AI**. AI dapat mengubah banyak file sekaligus dengan cepat, namun kadang perubahan itu diam-diam merusak fitur lain yang kemarin sudah berjalan baik. Selalu ikuti alur aman: pastikan `git status` bersih → buat cabang eksperimen (`git switch -c feat/nama`) → minta bantuan AI → periksa **`git diff --stat`** dan **`git diff`** baris demi baris → tes ulang di browser → baru `git add` selektif dan `git commit` atomik. Jika hasil eksperimen berantakan, kamu selalu bisa kembali ke kondisi aman dalam satu detik!',
        'Coba sendiri: nanti di tab **04 Praktik di Laptop**, kamu akan mengaktifkan GitHub Pages, membuka URL publik dari laptop atau HP, dan mengecek tab Network DevTools agar 0 error 404.',
      ],
      analogy:
        'Deploy statis seperti **membuka etalase toko ke jalan raya umum**: sebelumnya website Toko Karsa cuma ada di meja belakang kamarmu (laptop). Begitu GitHub Pages dinyalakan, siapa pun di seluruh dunia bisa mampir lewat satu alamat URL resmi—sementara Git tetap menjadi kamera CCTV sekaligus tombol *undo* di belakang layar.',
      bullets: [
        'Aktifkan GitHub Pages di **Settings → Pages → Branch `main` / `/ (root)`**, lalu tunggu 1–2 menit.',
        'Pastikan file utama bernama **`index.html`** huruf kecil semua karena server hosting membedakan huruf besar dan kecil (*case-sensitive*).',
        'Selalu gunakan path relatif **`./styles.css`**, **`./kasir.js`**, dan **`./gambar/...`** agar tidak error `404` di subpath GitHub Pages.',
        'Alternatif hosting statis gratis selain GitHub Pages: **Netlify** dan **Vercel** (keduanya juga otomatis update saat `git push`).',
        'Saat bekerja bersama AI, selalu buat branch baru sebelum perubahan besar dan audit **`git diff --stat`** serta **`git diff`** sebelum commit.',
      ],
      table: {
        caption: 'Alur Kerja Aman Deploy Statis & Kolaborasi AI',
        headers: ['Langkah / Alat', 'Fungsi', 'Hal yang Wajib Dicek'],
        rows: [
          ['GitHub Pages', 'Hosting statis gratis dari repo GitHub', 'Pilih branch `main` dan folder `/ (root)`'],
          ['Netlify / Vercel', 'Alternatif hosting statis otomatis', 'Cocok untuk perbandingan di proyek berikutnya'],
          ['Path `./styles.css`', 'Alamat relatif aman subpath', 'Jangan pakai `/styles.css` di awal'],
          ['Huruf kecil semua', 'Mencegah 404 di server Linux', '`index.html` bukan `Index.html`'],
          ['git diff --stat', 'Ringkasan file yang tersentuh AI', 'Langsung ketahuan bila file tak diminta ikut berubah'],
          ['Commit atomik', 'Titik kembali bersih tiap langkah', 'Simpan satu perubahan utuh yang sudah dites di browser'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Siklus Git Aman Sebelum & Sesudah Menerima Perubahan AI',
        language: 'bash',
        caption: 'Urutan perintah harian agar eksperimenmu (sendiri maupun dibantu AI) selalu aman dan mudah dilacak.',
        lines: [
          {
            code: 'git status',
            syntaxFocus: 'Cek kebersihan workspace',
            explanation: 'Memastikan tidak ada editan lama yang masih menggantung sebelum memulai eksperimen baru.',
            whyUsed: 'Mencegah perubahan lama dan eksperimen baru tercampur menjadi satu.',
          },
          {
            code: 'git switch -c feat/rapikan-struk',
            syntaxFocus: 'Isolasi cabang fitur',
            explanation: 'Membuat cabang baru dari `main` agar situs online di GitHub Pages tetap aman stabil.',
            whyUsed: 'Kalau eksperimen gagal total, cabang `main` tidak ikut rusak.',
          },
          {
            code: '# Lakukan editan mandiri atau minta bantuan AI di cabang ini',
            syntaxFocus: 'Zona eksperimen terkendali',
            explanation: 'Baris diawali `#` adalah komentar panduan langkah di terminal.',
            whyUsed: 'Memberi kebebasan bereksperimen tanpa takut kehilangan proyek sehat.',
          },
          {
            code: 'git diff --stat',
            syntaxFocus: 'Audit daftar file yang disentuh',
            explanation: 'Menampilkan daftar ringkas file mana saja yang berubah beserta jumlah baris tambah/hapus.',
            whyUsed: 'Langsung ketahuan bila AI diam-diam mengubah file yang tidak pernah diminta.',
          },
          {
            code: 'git diff kasir.js',
            syntaxFocus: 'Review perubahan baris demi baris',
            explanation: 'Memperlihatkan tanda `+` (baru) dan `-` (lama) di dalam file penting `kasir.js`.',
            whyUsed: 'Kamu tetap menjadi pengambil keputusan yang paham setiap perubahan sebelum disimpan.',
          },
          {
            code: 'git add kasir.js',
            syntaxFocus: 'Staging selektif',
            explanation: 'Memilih secara sadar hanya file yang sudah selesai dicek di browser.',
            whyUsed: 'Menghindari file tidak terkait ikut masuk ke titik simpan.',
          },
          {
            code: 'git commit -m "style(kasir): rapikan tampilan ringkasan struk"',
            syntaxFocus: 'Commit atomik jelas',
            explanation: 'Menyimpan perubahan yang sudah diuji sebagai satu titik aman rapi.',
            whyUsed: 'Mudah ditelusuri dan mudah di-revert jika suatu saat muncul masalah.',
          },
        ],
      },
      exercises: [
        {
          id: 'f08-m6-ex1',
          title: 'Pilih Path Relatif styles.css yang Aman untuk GitHub Pages',
          instruction:
            'Situsmu tayang di `https://budi.github.io/toko-karsa/`. Pilih penulisan path relatif untuk file `styles.css` dan nama file halaman utama huruf kecil yang aman di server Linux.',
          difficulty: 1,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan pilihan yang aman untuk GitHub Pages\nconsole.log("Path relatif untuk styles.css:", "???");\nconsole.log("Nama file halaman utama huruf kecil:", "???");\n',
          expectedOutput: [
            'Path relatif untuk styles.css: ./styles.css',
            'Nama file halaman utama huruf kecil: index.html',
          ],
          hints: [
            'Gunakan awalan titik-garis miring (./) diikuti nama file styles.css.',
            'Halaman utama wajib ditulis huruf kecil seluruhnya: index.html.',
          ],
          solution:
            'console.log("Path relatif untuk styles.css:", "./styles.css");\nconsole.log("Nama file halaman utama huruf kecil:", "index.html");',
        },
        {
          id: 'f08-m6-ex2',
          title: 'Perintah Audit Sebelum Commit Perubahan dari AI',
          instruction:
            'Setelah menerima saran perubahan kode dari AI, perintah apa yang menampilkan ringkasan daftar file yang berubah dan berapa baris yang tersentuh? Ganti ???.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? dengan perintah ringkasan daftar file berubah\nconsole.log("Cek daftar file & jumlah baris berubah:", "???");\nconsole.log("Cek detail perubahan satu file kasir.js:", "git diff kasir.js");\n',
          expectedOutput: [
            'Cek daftar file & jumlah baris berubah: git diff --stat',
            'Cek detail perubahan satu file kasir.js: git diff kasir.js',
          ],
          hints: [
            'Tambahkan opsi --stat di belakang git diff.',
          ],
          solution:
            'console.log("Cek daftar file & jumlah baris berubah:", "git diff --stat");\nconsole.log("Cek detail perubahan satu file kasir.js:", "git diff kasir.js");',
        },
        {
          id: 'f08-m6-ex3',
          title: 'Pengaturan Cabang & Folder di GitHub Pages',
          instruction:
            'Lengkapi pilihan di menu Settings → Pages agar website statis `toko-karsa` bisa langsung tayang publik.',
          difficulty: 2,
          hideExpectedOutput: true,
          starterCode:
            '// Ganti ??? sesuai pengaturan standar GitHub Pages\nconsole.log("Branch sumber:", "???");\nconsole.log("Folder sumber:", "???");\n',
          expectedOutput: [
            'Branch sumber: main',
            'Folder sumber: / (root)',
          ],
          alternativeExpectedOutputs: [
            [
              'Branch sumber: main',
              'Folder sumber: /',
            ],
          ],
          hints: [
            'Gunakan cabang utama yang sudah kita dorong: main.',
            'Karena index.html berada langsung di folder paling atas proyek, pilih / (root).',
          ],
          solution:
            'console.log("Branch sumber:", "main");\nconsole.log("Folder sumber:", "/ (root)");',
        },
      ],
      pitfalls: [
        {
          title: 'Tampilan situs polos tanpa CSS saat online di GitHub Pages',
          mistake:
            'Menulis `href="/styles.css"` (dengan garis miring di depan) atau `Styles.css` dengan huruf besar, padahal URL GitHub Pages berada di subpath `/toko-karsa/` di server Linux.',
          industryFix:
            'Gunakan nama file huruf kecil semua dan path relatif `./styles.css`, `./kasir.js`, serta `./gambar/...`.',
        },
        {
          title: 'Langsung meminta AI mengubah 5 file sekaligus di cabang main',
          mistake:
            'Tidak membuat branch baru atau commit pengaman sebelumnya, sehingga saat tampilan rusak sulit mengembalikan versi sehat kemarin.',
          industryFix:
            'Biasakan selalu: `git status` bersih → `git switch -c feat/nama` → cek `git diff --stat` & `git diff` → tes di browser → baru commit.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Alur Git Aman & Deploy Toko Karsa',
    fileName: 'alur-git-tokokarsa.ps1',
    language: 'bash',
    context:
      'Lengkapi 6 bagian perintah Git berurutan di PowerShell (tanpa &&) mulai dari inisialisasi repo, commit awal di main, daftarkan remote origin, buat cabang fitur, audit perubahan, commit, merge ke main, hingga push ke GitHub.',
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: '# 1. Mulai Git, commit awal di main & daftarkan remote origin' }] },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'git ' },
          { type: 'blank', blankId: 'b1' },
        ],
      },
      { lineNumber: 3, parts: [{ type: 'text', value: 'git add index.html styles.css' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: 'git commit -m "feat: simpan versi awal toko karsa"' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: 'git remote add origin https://github.com/budi-belajar/toko-karsa.git' }] },
      { lineNumber: 6, parts: [{ type: 'text', value: '# 2. Buat & pindah ke branch fitur baru' }] },
      {
        lineNumber: 7,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' feat/banner-promo' },
        ],
      },
      { lineNumber: 8, parts: [{ type: 'text', value: '# 3. Audit daftar file yang berubah' }] },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: 'git diff ' },
          { type: 'blank', blankId: 'b3' },
        ],
      },
      { lineNumber: 10, parts: [{ type: 'text', value: '# 4. Masukkan index.html ke Staging Area secara selektif' }] },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: 'git ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' index.html' },
        ],
      },
      { lineNumber: 12, parts: [{ type: 'text', value: '# 5. Simpan commit atomik lalu gabungkan ke main' }] },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: 'git ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' -m "feat: tambah banner promo"' },
        ],
      },
      { lineNumber: 14, parts: [{ type: 'text', value: 'git switch main' }] },
      { lineNumber: 15, parts: [{ type: 'text', value: 'git merge feat/banner-promo' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '# 6. Unggah cabang main ke remote origin (pertama kali)' }] },
      {
        lineNumber: 17,
        parts: [
          { type: 'text', value: 'git ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' -u origin main' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'mulai repo',
        acceptedAnswers: ['init'],
        hint: 'Perintah 4 huruf untuk membuat folder .git pertama kali.',
        widthCh: 12,
      },
      b2: {
        id: 'b2',
        placeholder: 'buat & pindah branch',
        acceptedAnswers: ['git switch -c', 'git checkout -b'],
        hint: 'Gunakan git switch -c (atau padanan lama git checkout -b).',
        widthCh: 22,
      },
      b3: {
        id: 'b3',
        placeholder: 'opsi ringkas',
        acceptedAnswers: ['--stat'],
        hint: 'Opsi tanda hubung ganda untuk melihat daftar file & jumlah baris berubah.',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        placeholder: 'staging',
        acceptedAnswers: ['add'],
        hint: 'Perintah 3 huruf untuk memasukkan file ke Staging Area.',
        widthCh: 10,
      },
      b5: {
        id: 'b5',
        placeholder: 'simpan',
        acceptedAnswers: ['commit'],
        hint: 'Perintah menyimpan titik aman permanen sebelum -m.',
        widthCh: 10,
      },
      b6: {
        id: 'b6',
        placeholder: 'unggah',
        acceptedAnswers: ['push'],
        hint: 'Perintah mengirim commit lokal ke remote GitHub.',
        widthCh: 10,
      },
    },
    expectedOutput: [
      '[GIT] Repositori lokal diinisialisasi (cabang main)',
      '[BRANCH] Beralih ke feat/banner-promo & audit diff --stat selesai',
      '[REMOTE] Commit atomik berhasil diunggah ke origin/main',
    ],
  },
  scratchMission: {
    title: 'Susun Skrip Alur Rilis Toko Karsa dari Nol',
    milestoneName: 'Milestone 08 · Website Toko Karsa Online Pertama Kali',
    scenario:
      'Tulis urutan perintah Git lengkap di file `alur-rilis-tokokarsa.ps1` (satu perintah per baris tanpa &&) dari inisialisasi folder sampai push ke GitHub.',
    fileName: 'alur-rilis-tokokarsa.ps1',
    requirements: [
      'Inisialisasi repositori dengan `git init` lalu periksa kondisi file dengan `git status`.',
      'Pilih file proyek secara selektif dengan `git add` (misalnya `index.html` atau `kasir.js`) dan simpan dengan `git commit -m "..."`.',
      'Buat cabang fitur (`git switch -c` atau `git checkout -b`), lalu gabungkan kembali ke `main` dengan `git merge`.',
      'Daftarkan remote GitHub `git remote add origin https://github.com/...` dan unggah dengan `git push -u origin main`.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Mulai Repositori & Cek Kondisi File',
        instruction: 'Tulis perintah untuk mengaktifkan Git di folder proyek dan mengecek daftar file.',
        whyItMatters: 'Memastikan kamu tahu persis file mana yang ada sebelum mulai menyimpan.',
        syntaxTip: 'git init\ngit status',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Pilih File & Simpan Commit Pertama',
        instruction: 'Tambahkan file utama secara selektif (mis. `index.html`, `styles.css`, `kasir.js`) lalu simpan dengan pesan commit yang jelas.',
        whyItMatters: 'Staging selektif mencegah file pribadi atau file sampah ikut terbawa.',
        syntaxTip: 'git add index.html styles.css kasir.js\ngit commit -m "feat: simpan versi awal toko karsa"',
        ruleIds: ['r3', 'r4'],
      },
      {
        stepNumber: 3,
        title: 'Latihan Cabang Fitur & Merge',
        instruction: 'Buat cabang fitur baru, pindah kembali ke `main`, lalu gabungkan cabang tersebut.',
        whyItMatters: 'Membiasakan eksperimen aman tanpa merusak cabang utama `main`.',
        syntaxTip: 'git switch -c feat/banner-promo\ngit switch main\ngit merge feat/banner-promo',
        ruleIds: ['r5', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Sambungkan GitHub & Push Pertama',
        instruction: 'Tambahkan remote `origin` yang mengarah ke URL `https://github.com/...` lalu unggah cabang `main`.',
        whyItMatters: 'Menyimpan cadangan aman di cloud dan menyiapkan sumber publikasi GitHub Pages.',
        syntaxTip: 'git remote add origin https://github.com/username/toko-karsa.git\ngit push -u origin main',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode:
      '# Milestone 08: Alur Rilis Toko Karsa ke GitHub\n# Tulis satu perintah per baris (tanpa &&). Ikuti Langkah 1–4.\n',
    solutionCode:
      'git init\ngit status\ngit add .gitignore README.md index.html tentang.html kasir.html kasir.js styles.css gambar/kopi-arabika.svg\ngit commit -m "feat: simpan versi awal toko karsa"\ngit switch -c feat/banner-promo\ngit switch main\ngit merge feat/banner-promo\ngit remote add origin https://github.com/budi-belajar/toko-karsa.git\ngit push -u origin main\n',
    rules: [
      {
        id: 'r1',
        label: 'Menginisialisasi repositori dengan git init',
        anyPatterns: ['git init'],
      },
      {
        id: 'r2',
        label: 'Memeriksa kondisi workspace dengan git status',
        anyPatterns: ['git status'],
      },
      {
        id: 'r3',
        label: 'Staging file selektif dengan git add <file>',
        anyPatterns: [
          'git add index.html',
          'git add kasir.js',
          'git add styles.css',
          'git add .gitignore',
          'git add readme.md',
          'git add tentang.html',
          'git add kasir.html',
        ],
      },
      {
        id: 'r4',
        label: 'Menyimpan titik aman dengan git commit -m',
        anyPatterns: ['git commit -m'],
      },
      {
        id: 'r5',
        label: 'Membuat branch fitur baru (git switch -c atau git checkout -b)',
        anyPatterns: ['git switch -c', 'git checkout -b'],
      },
      {
        id: 'r6',
        label: 'Menggabungkan branch kembali dengan git merge',
        anyPatterns: ['git merge'],
      },
      {
        id: 'r7',
        label: 'Menambahkan remote origin ke URL GitHub',
        anyPatterns: ['git remote add origin'],
        allPatterns: ['git remote add origin', 'https://github.com/'],
      },
      {
        id: 'r8',
        label: 'Mengunggah cabang main dengan git push -u origin main',
        anyPatterns: ['git push -u origin main'],
      },
    ],
    expectedOutput: [
      '[OK] Siklus init -> status -> add -> commit lengkap',
      '[OK] Cabang fitur dibuat dan digabung kembali ke main',
      '[OK] Remote origin GitHub terhubung & siap diaktifkan di GitHub Pages',
    ],
  },
  quiz: [
    {
      id: 'f08-q1',
      question: 'Manakah pernyataan yang paling tepat mengenai perbedaan Git dan GitHub?',
      options: [
        'Git bekerja lokal di laptop untuk mencatat riwayat file, sedangkan GitHub adalah layanan web online untuk menyimpan cadangan repositori Git',
        'Git hanya bisa berjalan jika laptop tersambung Wi-Fi',
        'GitHub adalah pengganti browser untuk membuka file HTML',
        'Keduanya adalah nama lain dari editor teks',
      ],
      correctIndex: 0,
      explanation:
        'Git adalah program version control yang berjalan lokal (bisa offline). GitHub adalah platform web di internet untuk menyimpan, membagikan, dan mempublikasikan repositori Git.',
    },
    {
      id: 'f08-q2',
      question: 'Perintah mana yang digunakan untuk mengatur nama cabang utama bawaan menjadi `main` secara global?',
      options: [
        'git --version main',
        'git config --global init.defaultBranch main',
        'git init --name main',
        'git branch -d main',
      ],
      correctIndex: 1,
      explanation:
        'Opsi `init.defaultBranch main` dengan `--global` memastikan setiap repositori baru yang kamu buat dengan `git init` otomatis menggunakan cabang utama `main`.',
    },
    {
      id: 'f08-q3',
      question: 'Kamu sudah menjalankan `git add kasir.js`. Perintah mana yang menampilkan isi perubahan yang sudah ada di Staging Area?',
      options: [
        'git status --oneline',
        'git log --staged',
        'git diff --staged',
        'git init --diff',
      ],
      correctIndex: 2,
      explanation:
        'Setelah file masuk ke Staging Area, `git diff` biasa tidak menampilkan perubahannya lagi. Gunakan `git diff --staged` untuk mengintip isi commit berikutnya.',
    },
    {
      id: 'f08-q4',
      question: 'Mengapa disarankan memakai `git add <nama-file>` secara selektif dibandingkan langsung `git add .`?',
      options: [
        'Supaya commit berukuran jauh lebih besar',
        'Agar Git otomatis membuat branch baru',
        'Supaya file yang belum selesai atau file pribadi tidak ikut terbawa ke commit',
        'Karena `git add .` tidak jalan di Windows',
      ],
      correctIndex: 2,
      explanation:
        'Staging selektif bersama `git status` membuat kamu sadar 100% file mana saja yang benar-benar akan masuk ke titik simpan.',
    },
    {
      id: 'f08-q5',
      question: 'Commit tertentu sudah terlanjur dibagikan (di-push) ke GitHub, lalu ditemukan bug. Perintah pembatalan mana yang paling aman?',
      options: [
        'git reset --hard HEAD~1',
        'Hapus folder .git lalu buat ulang',
        'git restore --staged .',
        'git revert <kode-hash>',
      ],
      correctIndex: 3,
      explanation:
        '`git revert <hash>` menciptakan commit baru berisi kebalikan dari commit bermasalah tanpa menghapus riwayat yang sudah dibagikan.',
    },
    {
      id: 'f08-q6',
      question: 'File `catatan-pribadi.txt` sudah terlanjur di-commit sebelumnya. Langkah mana yang menghentikan pelacakan Git tanpa menghapus file aslinya di laptop?',
      options: [
        'Menjalankan `git rm --cached catatan-pribadi.txt`, menulisnya di `.gitignore`, lalu commit',
        'Cukup menulis namanya di `.gitignore` tanpa perintah lain',
        'Menjalankan `git stash` sekali',
        'Mengubah namanya menjadi huruf besar',
      ],
      correctIndex: 0,
      explanation:
        '`.gitignore` hanya mengabaikan file baru yang belum terlacak. Untuk file lama yang sudah masuk riwayat, lepas pelacakannya memakai `git rm --cached`.',
    },
    {
      id: 'f08-q7',
      question: 'Saat menyelesaikan merge conflict di file `index.html`, apa yang wajib dilakukan terhadap baris `<<<<<<< HEAD`, `=======`, dan `>>>>>>>`?',
      options: [
        'Dibiarkan saja agar Git tahu riwayatnya',
        'Dipindahkan ke bagian paling bawah file HTML',
        'Pilih isi yang benar lalu hapus ketiga penanda konflik tersebut sebelum menyimpan, `git add`, dan `git commit`',
        'Diganti menjadi komentar `#` di dalam file HTML',
      ],
      correctIndex: 2,
      explanation:
        'Ketiga penanda itu hanyalah penunjuk lokasi bentrok. Bila tidak dihapus, teksnya akan tampil rusak di halaman website.',
    },
    {
      id: 'f08-q8',
      question: 'Apa fungsi opsi `-u` pada perintah `git push -u origin main` saat pertama kali mengunggah ke GitHub?',
      options: [
        'Menghapus seluruh file lokal setelah selesai unggah',
        'Mengikat cabang `main` lokal dengan `origin/main` agar lain kali cukup mengetik `git push`',
        'Mengaktifkan GitHub Pages secara otomatis',
        'Menyembunyikan repositori agar tidak terlihat siapa pun',
      ],
      correctIndex: 1,
      explanation:
        'Opsi `-u` (*upstream*) menyimpan pasangan cabang lokal dan remote sebagai default untuk `git push` dan `git pull` berikutnya.',
    },
    {
      id: 'f08-q9',
      question: 'Website Toko Karsa tampil bagus di laptop Windows, tetapi saat tayang di GitHub Pages file CSS gagal dimuat (`404`). Penyebab paling umum adalah...',
      options: [
        'GitHub Pages tidak mendukung file CSS sama sekali',
        'Tidak memakai `git clone` di browser pengunjung',
        'README.md tidak memiliki huruf kapital',
        'Menulis path diawali `/styles.css` (bukan `./styles.css`) atau salah huruf besar/kecil pada nama file',
      ],
      correctIndex: 3,
      explanation:
        'Server hosting Linux membedakan huruf besar dan kecil (*case-sensitive*), dan URL GitHub Pages berada di subpath `/toko-karsa/` sehingga path relatif `./styles.css` wajib dipakai.',
    },
    {
      id: 'f08-q10',
      question: 'Saat meminta bantuan AI mengubah banyak file pada proyek Toko Karsa, kebiasaan Git mana yang paling aman?',
      options: [
        'Selalu menonaktifkan Git agar AI bekerja lebih cepat',
        'Buat branch fitur baru dulu, lalu periksa `git diff --stat` dan `git diff` sebelum melakukan commit atomik',
        'Langsung `git push` tanpa membuka website di browser',
        'Menggabungkan semua perubahan ke satu commit berjudul "update"',
      ],
      correctIndex: 1,
      explanation:
        'Cabang fitur melindungi `main` yang sudah stabil, sedangkan `git diff --stat` dan `git diff` memastikan kamu memverifikasi setiap file yang disentuh AI sebelum disimpan.',
    },
  ],
};
