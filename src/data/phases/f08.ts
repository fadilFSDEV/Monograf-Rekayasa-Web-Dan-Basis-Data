import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "Git, GitHub & Online Pertama Kali";

export const PHASE_F08: RawPhaseModule = {
  id: 8,
  blockId: "B",
  status: 'partial',
  layer: "Blok B · Frontend Dasar",
  title: TITLE,
  shortTitle: "Git & Deploy Statis",
  subtitle: "Version control Git, siklus commit, branch & merge, GitHub, dan deploy situs statis pertama. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 720,
  posMilestone: "Website Toko Karsa online pertama kali dengan URL publik",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S14.",
  ],
  submodules: [
  {
    "id": "f08-m1",
    "code": "08.1",
    "title": "Git Workflow Harian sebagai Sabuk Pengaman Kerja Bersama AI",
    "summary": "Mengapa Git jauh lebih penting di era AI daripada sebelumnya: branch fitur terisolasi, membaca git diff sebelum commit, commit atomik, stash, dan penyelamatan dengan git revert.",
    "estimatedMinutes": 23,
    "paragraphs": [
      "Banyak pemula menganggap Git hanya sekadar tempat mengunggah kode ke GitHub. Padahal, di era AI coding, Git adalah SABUK PENGAMAN NOMOR SATU Anda! AI bisa sangat cepat mengubah 12 file sekaligus, dan kadang-kadang \"perbaikan\" AI di satu fitur secara diam-diam merusak 3 fitur lama yang kemarin sudah jalan sempurna. Tanpa Git commit kecil sebelum memberi prompt baru, Anda akan kehilangan titik kembali yang bersih.",
      "Aturan emas kerja profesional: JANGAN PERNAH mengedit langsung di branch main untuk eksperimen besar. Buat branch fitur terpisah (`git checkout -b feat/pos-discount`), lakukan perubahan kecil, lalu WAJIB jalankan `git status` dan `git diff` untuk membaca baris demi baris apa saja yang benar-benar berubah sebelum menjalankan `git commit`. Jika hasil eksperimen AI kacau total, cukup satu perintah `git checkout -- .` (atau `git reset --hard HEAD`) untuk kembali ke kondisi suci 5 menit lalu dalam 1 detik!",
      "Biasakan menulis Commit Atomik: satu commit mewakili satu perubahan logis yang utuh (misalnya `feat(orders): add idempotency key validation` atau `fix(stock): lock product rows with FOR UPDATE`). Jangan membuat satu commit raksasa berjudul `\"update banyak\"` berisi 45 file yang mustahil dilacak ketika muncul bug seminggu kemudian.",
      "Pahami juga perbedaan vital antara `git revert` vs `git reset --hard`: pada branch bersama (seperti `main` yang sudah di-push ke server), JANGAN gunakan `git reset --hard` + force push karena akan merusak riwayat tim. Gunakan `git revert <commit-hash>` yang menciptakan commit baru berisi kebalikan dari commit bermasalah secara aman dan tercatat di audit."
    ],
    "table": {
      "caption": "Perintah Git Harian yang Wajib Dikuasai Insinyur Web",
      "headers": [
        "Perintah Git",
        "Fungsi Nyata",
        "Kapan Dipakai"
      ],
      "rows": [
        [
          "git checkout -b feat/nama",
          "Membuat & pindah ke branch fitur baru",
          "Sebelum memulai fitur baru atau sesi prompt AI besar"
        ],
        [
          "git status & git diff",
          "Melihat file berubah & bedah baris tambah/hapus",
          "WAJIB sebelum setiap git add / git commit"
        ],
        [
          "git commit -m \"feat: ...\"",
          "Menyimpan titik simpan (checkpoint) permanen",
          "Setiap 1 tugas kecil selesai dan terverifikasi"
        ],
        [
          "git stash / git stash pop",
          "Menyimpan sementara pekerjaan setengah jadi",
          "Saat harus mendadak pindah branch untuk perbaikan darurat"
        ],
        [
          "git revert <hash>",
          "Membatalkan commit bermasalah tanpa menghapus sejarah",
          "Rollback aman jika deploy produksi membawa bug"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Siklus Git Aman Sebelum & Sesudah Menerima Kode AI",
      "language": "bash",
      "caption": "Urutan 8 perintah yang menyelamatkan proyek Anda dari kerusakan tak terduga saat iterasi cepat.",
      "lines": [
        {
          "code": "git status",
          "syntaxFocus": "Cek kebersihan workspace",
          "explanation": "Memastikan tidak ada perubahan lama yang belum tersimpan sebelum memulai eksperimen baru.",
          "whyUsed": "Mencegah perubahan fitur baru tercampur aduk dengan file eksperimen kemarin."
        },
        {
          "code": "git checkout -b feat/pos-stock-lock",
          "syntaxFocus": "Isolasi Branch Fitur",
          "explanation": "Membuat cabang baru dari main sehingga branch main tetap selalu dalam keadaan stabil siap deploy.",
          "whyUsed": "Jika eksperimen gagal total, tinggal hapus branch tanpa menyentuh kode produksi."
        },
        {
          "code": "# ... Minta AI / tulis kode fitur penguncian stok di branch ini ...",
          "syntaxFocus": "Zona Eksperimen Terkendali",
          "explanation": "Seluruh modifikasi terjadi aman di dalam branch fitur.",
          "whyUsed": "Memberi kebebasan bereksperimen tanpa rasa takut menghancurkan proyek."
        },
        {
          "code": "git diff --stat",
          "syntaxFocus": "Audit Daftar File Tersentuh",
          "explanation": "Menampilkan ringkasan file mana saja yang diubah dan berapa baris ditambah/dihapus.",
          "whyUsed": "Langsung ketahuan jika AI diam-diam menyentuh file keamanan atau package.json yang tidak diminta!"
        },
        {
          "code": "git diff server/services/checkout.ts",
          "syntaxFocus": "Review Baris demi Baris",
          "explanation": "Menampilkan tanda + (hijau) dan - (merah) untuk setiap baris perubahan pada file kritis.",
          "whyUsed": "Anda tetap menjadi arsitek yang memverifikasi setiap baris sebelum disahkan."
        },
        {
          "code": "npm test\nnpm run build",
          "syntaxFocus": "Gerbang Verifikasi Otomatis (Per Baris Aman PowerShell)",
          "explanation": "Menjalankan seluruh tes otomatis lalu memastikan proyek dapat dikompilasi tanpa error TypeScript sebelum di-commit (ditulis dua baris tanpa \"&&\" agar jalan mulus di Windows PowerShell 5.1).",
          "whyUsed": "Menghindari commit kode rusak yang membuat rekan setim atau server deploy gagal."
        },
        {
          "code": "git add server/services/checkout.ts tests/checkout.test.ts",
          "syntaxFocus": "Staging Selektif (Bukan git add . buta)",
          "explanation": "Memilih secara sadar hanya file yang memang milik fitur ini agar file sementara/.env tidak ikut terbawa.",
          "whyUsed": "Mencegah kebocoran rahasia atau file sampah masuk ke riwayat Git."
        },
        {
          "code": "git commit -m \"fix(pos): lock product rows with FOR UPDATE during checkout\"",
          "syntaxFocus": "Conventional Commit Atomik",
          "explanation": "Menyimpan checkpoint dengan judul jelas: tipe(lingkup): penjelasan ringkas alasan perubahan.",
          "whyUsed": "Memudahkan pencarian riwayat bug 6 bulan kemudian lewat git log."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menjalankan git add . tanpa memeriksa git status terlebih dahulu",
        "mistake": "File .env berisi password database atau file sementara raksasa ikut ter-commit ke repositori.",
        "industryFix": "Selalu cek git status dan pastikan .env serta node_modules tercatat di .gitignore."
      }
    ]
  }
],
  challenge: createDraftChallenge(8, TITLE),
  scratchMission: createDraftScratchMission(8, TITLE),
  handsOnLab: createDraftHandsOnLab(8, TITLE),
  quiz: createDraftQuiz(8, TITLE),
};
