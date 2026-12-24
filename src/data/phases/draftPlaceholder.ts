import type {
  CodeChallenge,
  HandsOnLab,
  QuizQuestion,
  ScratchMission,
  SubModule,
} from '../../types';
import { formatPhaseCode, formatPhaseId, formatQuizId, formatSubmoduleId } from '../../utils/curriculumIds';

export function createDraftSubmodule(
  phaseId: number,
  phaseTitle: string,
  roadmapSessionHint: string
): SubModule {
  const code = formatPhaseCode(phaseId);
  return {
    id: formatSubmoduleId(phaseId, 1),
    code: `${code}.1`,
    title: `Segera Hadir: ${phaseTitle}`,
    summary:
      `Fase ${code} masih dalam antrean penulisan materi baru dari nol (dijadwalkan pada sesi ${roadmapSessionHint}).`,
    estimatedMinutes: 10,
    paragraphs: [
      `Halaman ini adalah placeholder sementara untuk Fase ${code} (${phaseTitle}). Struktur kurikulum 24 fase sudah disiapkan agar navigasi, penyimpanan progres, dan pemisahan file berjalan rapi.`,
      `Materi lengkap beserta analogi bahasa awam, bedah kode baris demi baris, 3–5 latihan kecil per sub-modul, proyek mini, dan kuis akan ditambahkan pada sesi ${roadmapSessionHint}.`,
    ],
    dissectedCode: {
      title: `Status Fase ${code} (Placeholder)`,
      language: 'text',
      lines: [
        {
          code: `Fase ${code}: ${phaseTitle}`,
          syntaxFocus: 'Judul fase baru',
          explanation: 'Nama fase resmi sesuai peta kurikulum 24 fase TokoKarsa POS.',
          whyUsed: 'Menjaga urutan belajar dari nol sampai produksi tetap utuh.',
        },
        {
          code: `Status: Segera hadir (${roadmapSessionHint})`,
          syntaxFocus: 'Penanda jadwal penulisan',
          explanation: 'Materi lengkap fase ini belum ditulis pada sesi renumbering S05.',
          whyUsed: 'Mencegah pengguna mengira halaman kosong adalah error aplikasi.',
        },
      ],
    },
  };
}

export function createDraftChallenge(
  phaseId: number,
  phaseTitle: string
): CodeChallenge {
  const code = formatPhaseCode(phaseId);
  return {
    title: `Segera Hadir — Tantangan Kode Fase ${code}`,
    fileName: `f${code}-draft.txt`,
    language: 'text',
    context: `Tantangan kode untuk "${phaseTitle}" segera hadir pada sesi penulisan fase ini. Ketik nama studi kasus kita (TokoKarsa) sebagai penanda sementara.`,
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'Studi kasus kurikulum: ' },
          { type: 'blank', blankId: `f${code}-draft-b1` },
        ],
      },
    ],
    blanks: {
      [`f${code}-draft-b1`]: {
        id: `f${code}-draft-b1`,
        placeholder: 'TokoKarsa',
        acceptedAnswers: ['TokoKarsa'],
        hint: 'Ketik: TokoKarsa',
        widthCh: 14,
      },
    },
    expectedOutput: ['Studi kasus kurikulum: TokoKarsa'],
  };
}

export function createDraftScratchMission(
  phaseId: number,
  phaseTitle: string
): ScratchMission {
  const code = formatPhaseCode(phaseId);
  return {
    title: `Segera Hadir — Misi Buat dari Nol Fase ${code}`,
    milestoneName: `Placeholder Fase ${code}`,
    scenario: `Misi praktik "Buat dari Nol" untuk Fase ${code} (${phaseTitle}) sedang disiapkan dan akan ditulis bersama sub-modul barunya.`,
    fileName: `f${code}-draft-notes.txt`,
    requirements: ['Catat satu hal yang ingin Anda kuasai di fase ini (segera hadir).'],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Catatan Persiapan (Placeholder)',
        instruction: 'Tulis kata TokoKarsa pada kotak catatan di bawah.',
        whyItMatters: 'Hanya penanda sementara sampai misi asli fase ini selesai ditulis.',
        syntaxTip: 'TokoKarsa',
        ruleIds: [`f${code}-draft-r1`],
      },
    ],
    starterCode: `Catatan persiapan Fase ${code} — segera hadir.\n`,
    solutionCode: `Catatan persiapan Fase ${code} — TokoKarsa POS.\n`,
    rules: [
      {
        id: `f${code}-draft-r1`,
        label: 'Menyebut TokoKarsa sebagai placeholder sementara',
        anyPatterns: ['tokokarsa'],
      },
    ],
    expectedOutput: [`Catatan persiapan Fase ${code} — TokoKarsa POS.`],
  };
}

export function createDraftHandsOnLab(
  phaseId: number,
  phaseTitle: string
): HandsOnLab {
  const code = formatPhaseCode(phaseId);
  const fId = formatPhaseId(phaseId);
  return {
    title: `Segera Hadir — Praktik Laptop Fase ${code}`,
    subtitle: `Panduan praktik langsung di laptop untuk Fase ${code} (${phaseTitle}) sedang disiapkan.`,
    projectFolderStatus: `Fase ${code} · Segera hadir`,
    folderTree: `tokokarsa-pos/\n└── (langkah praktik Fase ${code} segera hadir)`,
    prerequisites: ['Tidak ada prasyarat — halaman ini adalah placeholder sementara.'],
    steps: [
      {
        id: `${fId}-lab-1`,
        title: `Praktik Fase ${code} Segera Hadir`,
        goal: 'Langkah praktik di laptop untuk fase ini akan ditambahkan pada sesi penulisan kurikulum berikutnya.',
        verification: 'Anda dapat melewati langkah ini sampai materi lengkap Fase ini dirilis.',
      },
    ],
    troubleshooting: [],
  };
}

export function createDraftQuiz(
  phaseId: number,
  phaseTitle: string
): QuizQuestion[] {
  const code = formatPhaseCode(phaseId);
  return [
    {
      id: formatQuizId(phaseId, 1),
      question: `Fase ${code} (${phaseTitle}) saat ini berstatus placeholder. Apa artinya?`,
      options: [
        'Struktur fase sudah disiapkan dan materi lengkap/kuisnya segera hadir di sesi berikutnya.',
        'Aplikasi sedang rusak dan harus diinstal ulang.',
      ],
      correctIndex: 0,
      explanation:
        'Pada sesi S05, seluruh materi lama dipindahkan ke nomor fase barunya. Fase baru yang belum ditulis diberi penanda "Segera hadir" agar struktur 24 fase tetap utuh dan aman digunakan.',
    },
  ];
}
