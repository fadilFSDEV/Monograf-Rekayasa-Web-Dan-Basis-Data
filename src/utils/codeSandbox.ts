export interface SandboxRunResult {
  ok: boolean;
  logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }>;
  errorMessage?: string;
  beginnerTip?: string;
  durationMs: number;
}

/**
 * Menghapus komentar // dan /* ... *\/ di luar string literal
 * agar komentar tidak dianggap memenuhi rubrik penulisan kode.
 */
export function stripCommentsForRubric(code: string): string {
  let result = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];

    if (inSingle) {
      result += ch;
      if (ch === '\\' && i + 1 < code.length) {
        result += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }

    if (inDouble) {
      result += ch;
      if (ch === '\\' && i + 1 < code.length) {
        result += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }

    if (inTemplate) {
      result += ch;
      if (ch === '\\' && i + 1 < code.length) {
        result += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }

    if (ch === '/' && next === '/') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }

    if (ch === '/' && next === '*') {
      i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
      continue;
    }

    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;

    result += ch;
    i++;
  }

  return result;
}

export function normalizeChallengeToken(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),.;:{}[\]])\s*/g, '$1')
    .replace(/'/g, '"')
    .toLowerCase();
}

/**
 * Memberikan diagnosis ramah pemula saat jawaban tantangan kode belum tepat.
 */
export function diagnoseChallengeMismatch(
  userInput: string,
  acceptedAnswers: string[]
): string | null {
  const raw = userInput.trim();
  if (!raw) return 'Kotak ini masih kosong.';

  const target = acceptedAnswers[0] ?? '';
  const lowerRaw = raw.toLowerCase();
  const lowerTarget = target.toLowerCase();

  if (lowerTarget.includes('await ') && !lowerRaw.includes('await')) {
    return 'Sepertinya kamu lupa menulis kata kunci `await` di depan pemanggilan fungsi async.';
  }
  if (lowerTarget.includes('===') && lowerRaw.includes('=') && !lowerRaw.includes('===')) {
    return 'Perhatikan perbedaan `=` (mengisi nilai) dan `===` (membandingkan sama persis).';
  }
  if (
    (lowerTarget.startsWith('"') || lowerTarget.startsWith("'")) &&
    !raw.startsWith('"') &&
    !raw.startsWith("'")
  ) {
    return 'Nilai teks (string) harus dibungkus tanda kutip, misalnya `' + target + '`.';
  }
  if (lowerRaw.replace(/\s+/g, '') === lowerTarget.replace(/\s+/g, '')) {
    return 'Isinya hampir benar, periksa kembali spasi atau tanda baca di dalamnya.';
  }
  if (target.length >= 4 && lowerTarget.includes(lowerRaw) && raw.length < target.length) {
    return 'Jawaban masih kurang lengkap. Coba cek bagian akhir sintaksnya.';
  }

  return 'Belum cocok dengan pola sintaks yang diharapkan. Cek "Lihat Petunjuk" untuk bantuan.';
}

export function isRunnableJsFile(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return (
    (lower.endsWith('.js') || lower.endsWith('.mjs') || lower.endsWith('.ts')) &&
    !lower.endsWith('.d.ts')
  );
}

function stripBasicTypeScript(code: string): string {
  return code
    .replace(/^\s*export\s+/gm, '')
    .replace(/^\s*import\s+type\s+[\s\S]*?;\s*$/gm, '')
    .replace(/^\s*interface\s+\w+\s*\{[\s\S]*?\}\s*$/gm, '')
    .replace(/^\s*type\s+\w+\s*=\s*[^;]+;\s*$/gm, '')
    .replace(/\b(const|let|var)\s+(\w+)\s*:\s*[^=;\n]+(?==)/g, '$1 $2 ')
    .replace(/(\w+\??)\s*:\s*[A-Za-z0-9_<>\[\]\s|&.'"]+(?=[,)])/g, '$1')
    .replace(/\)\s*:\s*[A-Za-z0-9_<>\[\]\s|&.'"]+\s*\{/g, ') {')
    .replace(/\s+as\s+[A-Za-z0-9_<>\[\]|&.\s]+(?=[;,)\n])/g, '');
}

function explainRuntimeError(errText: string): string {
  if (errText.includes('SyntaxError')) {
    return 'Tips Pemula (SyntaxError): Ada kesalahan penulisan tata bahasa kode — biasanya kurung (), {}, kutip, atau koma yang belum ditutup.';
  }
  if (errText.includes('ReferenceError')) {
    return 'Tips Pemula (ReferenceError): Kamu memanggil nama variabel atau fungsi yang belum dideklarasikan atau salah eja huruf besar/kecil.';
  }
  if (errText.includes('TypeError')) {
    return 'Tips Pemula (TypeError): Tipe data tidak sesuai, misalnya memanggil properti dari nilai `undefined` atau `null`.';
  }
  return 'Tips Pemula: Periksa baris kode terakhir yang kamu tulis dan pastikan semua variabel sudah terdefinisi.';
}

export async function runJavaScriptInSandbox(
  code: string,
  timeoutMs = 2000
): Promise<SandboxRunResult> {
  const startedAt = performance.now();

  if (typeof Worker === 'undefined') {
    return {
      ok: false,
      logs: [],
      errorMessage: 'Browser tidak mendukung Web Worker untuk menjalankan sandbox.',
      durationMs: 0,
    };
  }

  const transpiled = stripBasicTypeScript(code);
  const workerSource = `
    self.onmessage = async (event) => {
      const logs = [];
      const formatArg = (arg) => {
        if (typeof arg === 'string') return arg;
        try { return JSON.stringify(arg); } catch { return String(arg); }
      };
      const console = {
        log: (...args) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
        info: (...args) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
        warn: (...args) => logs.push({ level: 'warn', text: args.map(formatArg).join(' ') }),
        error: (...args) => logs.push({ level: 'error', text: args.map(formatArg).join(' ') }),
      };
      try {
        const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        const fn = new AsyncFunction('console', event.data);
        await fn(console);
        self.postMessage({ ok: true, logs });
      } catch (err) {
        const msg = err && err.name ? err.name + ': ' + err.message : String(err);
        self.postMessage({ ok: false, logs, errorMessage: msg });
      }
    };
  `;

  const blob = new Blob([workerSource], { type: 'application/javascript' });
  const blobUrl = URL.createObjectURL(blob);

  return new Promise((resolve) => {
    const worker = new Worker(blobUrl);
    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      resolve({
        ok: false,
        logs: [],
        errorMessage: `TimeoutError: Eksekusi melebihi ${timeoutMs}ms (kemungkinan ada infinite loop).`,
        beginnerTip:
          'Tips Pemula: Periksa kondisi perulangan `while` atau `for` agar pasti berhenti.',
        durationMs: Math.round(performance.now() - startedAt),
      });
    }, timeoutMs);

    worker.onmessage = (e) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      const data = e.data as {
        ok: boolean;
        logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }>;
        errorMessage?: string;
      };
      resolve({
        ok: data.ok,
        logs: data.logs ?? [],
        errorMessage: data.errorMessage,
        beginnerTip: data.errorMessage ? explainRuntimeError(data.errorMessage) : undefined,
        durationMs: Math.round(performance.now() - startedAt),
      });
    };

    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(blobUrl);
      const msg = err.message || 'Runtime error di sandbox.';
      resolve({
        ok: false,
        logs: [],
        errorMessage: msg,
        beginnerTip: explainRuntimeError(msg),
        durationMs: Math.round(performance.now() - startedAt),
      });
    };

    worker.postMessage(transpiled);
  });
}
