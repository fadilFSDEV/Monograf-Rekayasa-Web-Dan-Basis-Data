import type { ScratchRubricRule } from '../types';

export interface SandboxRunResult {
  ok: boolean;
  logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }>;
  errorMessage?: string;
  beginnerTip?: string;
  durationMs: number;
}

function isUrlSchemePrefix(outputSoFar: string): boolean {
  return /(?:https?|ftp|file|wss?|postgres(?:ql)?):$/i.test(outputSoFar);
}

/**
 * Menghapus komentar sesuai jenis file (JS/TS, HTML, Shell/PS1, CSS, teks polos)
 * di luar string literal dan tanpa memotong "//" pada URL (http://, https://, dll.),
 * agar komentar tidak dianggap memenuhi rubrik penulisan kode.
 */
export function stripCommentsForRubric(code: string, fileName?: string): string {
  const lowerName = (fileName ?? '').toLowerCase();
  const isHtml =
    lowerName.endsWith('.html') ||
    lowerName.endsWith('.htm') ||
    lowerName.endsWith('.xml') ||
    lowerName.endsWith('.svg');
  const isPs1 = lowerName.endsWith('.ps1');
  const isShell =
    isPs1 ||
    lowerName.endsWith('.sh') ||
    lowerName.endsWith('.bash') ||
    lowerName.endsWith('.yml') ||
    lowerName.endsWith('.yaml') ||
    lowerName.endsWith('.env') ||
    lowerName.endsWith('dockerfile');
  const isCss = lowerName.endsWith('.css');
  const isPlainText =
    lowerName.endsWith('.txt') || lowerName.endsWith('.md') || lowerName.endsWith('.http');

  if (isHtml) {
    const withoutHtmlComments = code.replace(/<!--[\s\S]*?-->/g, '');
    return withoutHtmlComments.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
      (_match, openTag: string, body: string, closeTag: string) =>
        `${openTag}${stripCommentsForRubric(body, 'inline.js')}${closeTag}`
    );
  }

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

    if (inTemplate && !isShell && !isPlainText && !isCss) {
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

    if (isShell) {
      if (isPs1 && ch === '<' && next === '#') {
        i += 2;
        while (i < code.length && !(code[i] === '#' && code[i + 1] === '>')) i++;
        i += 2;
        continue;
      }
      if (ch === '#') {
        while (i < code.length && code[i] !== '\n') i++;
        continue;
      }
      if (ch === "'") inSingle = true;
      else if (ch === '"') inDouble = true;
      result += ch;
      i++;
      continue;
    }

    if (isCss) {
      if (ch === '/' && next === '*') {
        i += 2;
        while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++;
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = true;
      else if (ch === '"') inDouble = true;
      result += ch;
      i++;
      continue;
    }

    if (isPlainText) {
      if (ch === '/' && next === '*') {
        i += 2;
        while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++;
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = true;
      else if (ch === '"') inDouble = true;
      result += ch;
      i++;
      continue;
    }

    // Default: JS / TS / file tanpa ekstensi
    if (ch === '/' && next === '/' && !isUrlSchemePrefix(result)) {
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

export function evaluateScratchRule(
  codeWithoutCommentsLower: string,
  rule: ScratchRubricRule
): boolean {
  const anyOk =
    rule.anyPatterns.length === 0 ||
    rule.anyPatterns.some((p) => codeWithoutCommentsLower.includes(p.toLowerCase()));
  const allOk =
    !rule.allPatterns ||
    rule.allPatterns.length === 0 ||
    rule.allPatterns.every((p) => codeWithoutCommentsLower.includes(p.toLowerCase()));
  const forbiddenOk =
    !rule.forbiddenPatterns ||
    rule.forbiddenPatterns.length === 0 ||
    rule.forbiddenPatterns.every((p) => !codeWithoutCommentsLower.includes(p.toLowerCase()));
  const groupsOk =
    !rule.patternGroups ||
    rule.patternGroups.every(
      (group) =>
        group.length === 0 ||
        group.some((p) => codeWithoutCommentsLower.includes(p.toLowerCase()))
    );
  return anyOk && allOk && forbiddenOk && groupsOk;
}

export function normalizeChallengeToken(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),;:{}[\]])\s*/g, '$1')
    .replace(/([a-z0-9_)\]])\s*\.\s*([a-z_$])/gi, '$1.$2')
    .replace(/([a-z0-9_)\]])\s*([+*/])\s*([a-z0-9_(\[])/gi, '$1$2$3')
    .replace(/([a-z0-9_)\]])\s+-\s+([a-z0-9_(\[])/gi, '$1-$2')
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

export interface OutputComparisonResult {
  passed: boolean;
  actualLines: string[];
  expectedLines: string[];
  mismatchSummary?: string;
  firstMismatchIndex?: number;
}

export interface PracticeRunResult {
  sandbox: SandboxRunResult;
  comparison: OutputComparisonResult;
  passed: boolean;
}

export function extractConsoleOutputLines(
  logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }>
): string[] {
  return logs
    .filter((entry) => entry.level === 'log')
    .flatMap((entry) => entry.text.replace(/\r\n/g, '\n').split('\n'))
    .map((line) => line.trim());
}

function compareSingleExpectedOutput(
  actualLines: string[],
  expectedOutput: readonly string[]
): OutputComparisonResult {
  const expectedLines = expectedOutput
    .flatMap((line) => line.replace(/\r\n/g, '\n').split('\n'))
    .map((line) => line.trim());

  if (actualLines.length === 0 && expectedLines.length > 0) {
    return {
      passed: false,
      actualLines,
      expectedLines,
      firstMismatchIndex: 0,
      mismatchSummary:
        'Belum ada output di console. Pastikan kamu memanggil console.log(...) untuk mencetak hasil.',
    };
  }

  const minLen = Math.min(actualLines.length, expectedLines.length);
  for (let i = 0; i < minLen; i++) {
    if (actualLines[i] !== expectedLines[i]) {
      return {
        passed: false,
        actualLines,
        expectedLines,
        firstMismatchIndex: i,
        mismatchSummary: `Baris ${i + 1} belum cocok: diharapkan "${expectedLines[i]}", tetapi output kamu "${actualLines[i]}".`,
      };
    }
  }

  if (actualLines.length < expectedLines.length) {
    return {
      passed: false,
      actualLines,
      expectedLines,
      firstMismatchIndex: actualLines.length,
      mismatchSummary: `Jumlah baris output kurang: diharapkan ${expectedLines.length} baris, baru muncul ${actualLines.length} baris.`,
    };
  }

  if (actualLines.length > expectedLines.length) {
    return {
      passed: false,
      actualLines,
      expectedLines,
      firstMismatchIndex: expectedLines.length,
      mismatchSummary: `Jumlah baris output kelebihan: diharapkan ${expectedLines.length} baris, tetapi muncul ${actualLines.length} baris.`,
    };
  }

  return {
    passed: true,
    actualLines,
    expectedLines,
  };
}

export function compareExpectedOutput(
  logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }>,
  expectedOutput: readonly string[],
  alternativeExpectedOutputs?: ReadonlyArray<readonly string[]>
): OutputComparisonResult {
  const actualLines = extractConsoleOutputLines(logs);
  const primary = compareSingleExpectedOutput(actualLines, expectedOutput);
  if (primary.passed || !alternativeExpectedOutputs || alternativeExpectedOutputs.length === 0) {
    return primary;
  }

  for (const alt of alternativeExpectedOutputs) {
    const altResult = compareSingleExpectedOutput(actualLines, alt);
    if (altResult.passed) {
      return altResult;
    }
  }

  return primary;
}

function findMatchingDelim(code: string, start: number, openCh: string, closeCh: string): number {
  let depth = 0;
  let i = start;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  while (i < code.length) {
    const ch = code[i];
    if (inSingle) {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      i++;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      i++;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function splitTopLevelCommas(text: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inSingle) {
      if (ch === '\\') i++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') i++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') i++;
      else if (ch === '`') inTemplate = false;
      continue;
    }
    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;
    else if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '<' && text[i - 1] !== '=' && text[i + 1] !== '=') angle++;
    else if (ch === '>' && text[i - 1] !== '=' && angle > 0) angle--;
    else if (ch === ',' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

function findTopLevelChar(text: string, target: string, fromIndex = 0): number {
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  for (let i = fromIndex; i < text.length; i++) {
    const ch = text[i];
    if (inSingle) {
      if (ch === '\\') i++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') i++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') i++;
      else if (ch === '`') inTemplate = false;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      continue;
    }
    if (
      ch === target &&
      paren === 0 &&
      brace === 0 &&
      bracket === 0 &&
      angle === 0 &&
      !(target === '=' && (text[i - 1] === '=' || text[i - 1] === '!' || text[i + 1] === '=' || text[i + 1] === '>'))
    ) {
      return i;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '<' && text[i + 1] !== '=') angle++;
    else if (ch === '>' && text[i - 1] !== '=' && angle > 0) angle--;
  }
  return -1;
}

function findArrowOperator(text: string, fromIndex = 0): number {
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  for (let i = fromIndex; i < text.length; i++) {
    const ch = text[i];
    if (inSingle) {
      if (ch === '\\') i++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') i++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') i++;
      else if (ch === '`') inTemplate = false;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      continue;
    }
    if (
      ch === '=' &&
      text[i + 1] === '>' &&
      paren === 0 &&
      brace === 0 &&
      bracket === 0 &&
      angle === 0
    ) {
      return i;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '<' && text[i + 1] !== '=') angle++;
    else if (ch === '>' && text[i - 1] !== '=' && angle > 0) angle--;
    else if (ch === ';' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      return -1;
    }
  }
  return -1;
}

function stripParamTypes(paramList: string): string {
  const trimmed = paramList.trim();
  if (!trimmed) return paramList;

  const params = splitTopLevelCommas(paramList);
  const cleaned = params.map((raw) => {
    const leadingWs = raw.match(/^\s*/)?.[0] ?? '';
    const trailingWs = raw.match(/\s*$/)?.[0] ?? '';
    let p = raw.trim();
    if (!p) return raw;

    // Strip parameter modifiers like readonly/public/private/protected
    p = p.replace(/^(?:readonly|public|private|protected)\s+/, '');

    // Handle destructured param: ({ name, price }: Product) = ...
    if (p.startsWith('{') || p.startsWith('[')) {
      const closeIdx = findMatchingDelim(p, 0, p[0], p[0] === '{' ? '}' : ']');
      if (closeIdx !== -1) {
        const pattern = p.slice(0, closeIdx + 1);
        const rest = p.slice(closeIdx + 1);
        const colonIdx = findTopLevelChar(rest, ':');
        if (colonIdx !== -1) {
          const eqIdx = findTopLevelChar(rest, '=', colonIdx + 1);
          const defaultPart = eqIdx !== -1 ? ` ${rest.slice(eqIdx).trim()}` : '';
          return `${leadingWs}${pattern}${defaultPart}${trailingWs}`;
        }
      }
      return raw;
    }

    // Handle rest param (...args: number[]) and normal param (name?: Type = default)
    const eqIdx = findTopLevelChar(p, '=');
    const leftSide = eqIdx !== -1 ? p.slice(0, eqIdx).trim() : p;
    const defaultPart = eqIdx !== -1 ? ` = ${p.slice(eqIdx + 1).trim()}` : '';
    const colonIdx = findTopLevelChar(leftSide, ':');
    if (colonIdx !== -1) {
      let namePart = leftSide.slice(0, colonIdx).trim();
      if (namePart.endsWith('?')) namePart = namePart.slice(0, -1).trim();
      return `${leadingWs}${namePart}${defaultPart}${trailingWs}`;
    }
    return raw;
  });

  return cleaned.join(',');
}

function isTypeContinuationAcrossNewline(
  code: string,
  newlineIdx: number,
  options: { allowLeadingEq?: boolean } = {}
): boolean {
  // Check last non-whitespace token before newline (ignoring trailing comments)
  let before = newlineIdx - 1;
  while (before >= 0 && (code[before] === ' ' || code[before] === '\t' || code[before] === '\r')) {
    before--;
  }
  const lineStart = code.lastIndexOf('\n', newlineIdx - 1) + 1;
  const lineText = code.slice(lineStart, newlineIdx);
  // Trim trailing // comment on the same line if outside quotes
  let inS = false;
  let inD = false;
  let inT = false;
  let trimmedLineEnd = lineText.length;
  for (let k = 0; k < lineText.length; k++) {
    const c = lineText[k];
    if (inS) {
      if (c === '\\') k++;
      else if (c === "'") inS = false;
    } else if (inD) {
      if (c === '\\') k++;
      else if (c === '"') inD = false;
    } else if (inT) {
      if (c === '\\') k++;
      else if (c === '`') inT = false;
    } else if (c === "'") inS = true;
    else if (c === '"') inD = true;
    else if (c === '`') inT = true;
    else if (c === '/' && lineText[k + 1] === '/') {
      trimmedLineEnd = k;
      break;
    }
  }
  const cleanedLine = lineText.slice(0, trimmedLineEnd).trimEnd();
  if (cleanedLine.length > 0) {
    const lastCh = cleanedLine[cleanedLine.length - 1];
    if (
      lastCh === '=' ||
      lastCh === '|' ||
      lastCh === '&' ||
      lastCh === '?' ||
      lastCh === ':' ||
      lastCh === ','
    ) {
      return true;
    }
    if (cleanedLine.endsWith('=>') || /\bextends$/.test(cleanedLine)) {
      return true;
    }
  }

  // Check first non-whitespace token on the following lines (skipping blank lines and comments)
  let next = newlineIdx + 1;
  while (next < code.length) {
    const c = code[next];
    if (c === ' ' || c === '\t' || c === '\r' || c === '\n') {
      next++;
      continue;
    }
    if (c === '/' && code[next + 1] === '/') {
      while (next < code.length && code[next] !== '\n') next++;
      continue;
    }
    if (c === '/' && code[next + 1] === '*') {
      const end = code.indexOf('*/', next + 2);
      next = end !== -1 ? end + 2 : code.length;
      continue;
    }
    if (c === '|' || c === '&') {
      return true;
    }
    if (options.allowLeadingEq && c === '=' && code[next + 1] !== '=' && code[next + 1] !== '>') {
      return true;
    }
    break;
  }
  return false;
}

function findTypeAliasEnd(code: string, rhsStart: number): number {
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  for (let j = rhsStart; j < code.length; j++) {
    const ch = code[j];
    if (inSingle) {
      if (ch === '\\') j++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') j++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') j++;
      else if (ch === '`') inTemplate = false;
      continue;
    }
    if (ch === '/' && code[j + 1] === '/') {
      while (j < code.length && code[j] !== '\n') j++;
      if (j < code.length && code[j] === '\n') {
        j--;
      }
      continue;
    }
    if (ch === '/' && code[j + 1] === '*') {
      const end = code.indexOf('*/', j + 2);
      j = end !== -1 ? end + 1 : code.length;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      continue;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '<' && code[j + 1] !== '=') angle++;
    else if (ch === '>' && code[j - 1] !== '=' && angle > 0) angle--;
    else if (paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      if (ch === ';') return j + 1;
      if (ch === '\n' && !isTypeContinuationAcrossNewline(code, j)) {
        return j;
      }
    }
  }
  return code.length;
}

function findVarTypeAnnotationEnd(
  code: string,
  start: number
): { end: number; kind: 'eq' | 'delim' | 'newline' | 'eof' } | null {
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  for (let j = start; j < code.length; j++) {
    const ch = code[j];
    if (inSingle) {
      if (ch === '\\') j++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === '\\') j++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') j++;
      else if (ch === '`') inTemplate = false;
      continue;
    }
    if (ch === '/' && code[j + 1] === '/') {
      while (j < code.length && code[j] !== '\n') j++;
      if (j < code.length && code[j] === '\n') {
        j--;
      }
      continue;
    }
    if (ch === '/' && code[j + 1] === '*') {
      const end = code.indexOf('*/', j + 2);
      j = end !== -1 ? end + 1 : code.length;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      continue;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (ch === '<' && code[j + 1] !== '=') angle++;
    else if (ch === '>' && code[j - 1] !== '=' && angle > 0) angle--;
    else if (paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      if (
        ch === '=' &&
        code[j - 1] !== '=' &&
        code[j - 1] !== '!' &&
        code[j + 1] !== '=' &&
        code[j + 1] !== '>'
      ) {
        return { end: j, kind: 'eq' };
      }
      if (ch === ';' || ch === ',') {
        return { end: j, kind: 'delim' };
      }
      if (ch === '\n' && !isTypeContinuationAcrossNewline(code, j, { allowLeadingEq: true })) {
        return { end: j, kind: 'newline' };
      }
    }
  }
  return paren === 0 && brace === 0 && bracket === 0 && angle === 0
    ? { end: code.length, kind: 'eof' }
    : null;
}

function stripTypeBlocks(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let forceStmtStart = false;

  const isLineStart = (idx: number): boolean => {
    if (forceStmtStart) return true;
    let j = idx - 1;
    while (j >= 0 && (code[j] === ' ' || code[j] === '\t')) j--;
    return j < 0 || code[j] === '\n' || code[j] === ';';
  };

  while (i < code.length) {
    const ch = code[i];
    if (inSingle) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }
    if (inDouble) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (inTemplate) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') {
        out += code[i];
        i++;
      }
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end !== -1) {
        out += code.slice(i, end + 2);
        i = end + 2;
        continue;
      }
    }

    if (isLineStart(i)) {
      forceStmtStart = false;
      // Strip: interface Foo<T>? (extends ...)? { ... }
      const ifaceMatch = /^interface\s+\w+/.exec(code.slice(i));
      if (ifaceMatch) {
        const braceStart = code.indexOf('{', i + ifaceMatch[0].length);
        if (braceStart !== -1) {
          const braceEnd = findMatchingDelim(code, braceStart, '{', '}');
          if (braceEnd !== -1) {
            i = braceEnd + 1;
            if (code[i] === ';') i++;
            continue;
          }
        }
      }

      // Strip: type Foo<T>? = ... (with or without trailing ;)
      const typeMatch = /^type\s+\w+(?:\s*<[^=]*>)?\s*=/.exec(code.slice(i));
      if (typeMatch) {
        i = findTypeAliasEnd(code, i + typeMatch[0].length);
        continue;
      }

      // Strip: import type ...;
      const importTypeMatch = /^import\s+type\b[^;]*;/.exec(code.slice(i));
      if (importTypeMatch) {
        i += importTypeMatch[0].length;
        continue;
      }

      // Strip: export (default)? before declaration, or export type { ... };
      const exportTypeMatch = /^export\s+type\b/.exec(code.slice(i));
      if (exportTypeMatch) {
        const after = code.slice(i + 7);
        const typeDecl = /^type\s+\w+(?:\s*<[^=]*>)?\s*=/.exec(after);
        if (typeDecl) {
          i = findTypeAliasEnd(code, i + 7 + typeDecl[0].length);
          continue;
        }
        const exportListMatch = /^export\s+type\s*\{[^}]*\}(?:\s*from\s*['"][^'"]+['"])?\s*;/.exec(
          code.slice(i)
        );
        if (exportListMatch) {
          i += exportListMatch[0].length;
          continue;
        }
      }

      const exportMatch = /^export\s+(?=(?:async\s+)?(?:function|const|let|var|class|interface|type)\b)/.exec(
        code.slice(i)
      );
      if (exportMatch) {
        i += exportMatch[0].length;
        forceStmtStart = true;
        continue;
      }
    }

    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;
    out += ch;
    i++;
  }
  return out;
}

function stripVariableAnnotations(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  while (i < code.length) {
    const ch = code[i];
    if (inSingle) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }
    if (inDouble) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (inTemplate) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') {
        out += code[i];
        i++;
      }
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end !== -1) {
        out += code.slice(i, end + 2);
        i = end + 2;
        continue;
      }
    }

    const prevCh = code[i - 1] ?? '';
    if (!/[A-Za-z0-9_$]/.test(prevCh)) {
      const declMatch = /^(const|let|var)\s+(\w+)\s*:\s*/.exec(code.slice(i));
      if (declMatch) {
        const afterColon = i + declMatch[0].length;
        const result = findVarTypeAnnotationEnd(code, afterColon);
        if (result) {
          if (result.kind === 'eq') {
            out += `${declMatch[1]} ${declMatch[2]} `;
          } else {
            out += `${declMatch[1]} ${declMatch[2]}`;
          }
          i = result.end;
          continue;
        }
      }
    }

    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;
    out += ch;
    i++;
  }
  return out;
}

function stripFunctionSignatures(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  const skipWs = (idx: number): number => {
    let j = idx;
    while (j < code.length && /\s/.test(code[j])) j++;
    return j;
  };

  while (i < code.length) {
    const ch = code[i];
    if (inSingle) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }
    if (inDouble) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (inTemplate) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') {
        out += code[i];
        i++;
      }
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end !== -1) {
        out += code.slice(i, end + 2);
        i = end + 2;
        continue;
      }
    }

    const prevCh = code[i - 1] ?? '';
    if (!/[A-Za-z0-9_$]/.test(prevCh)) {
      const fnMatch = /^function(\s+\w+)?\s*/.exec(code.slice(i));
      if (fnMatch) {
        let cursor = i + fnMatch[0].length;
        // Optional generic type parameters: function foo<T extends ...>(...)
        if (code[cursor] === '<') {
          const angleEnd = findMatchingDelim(code, cursor, '<', '>');
          if (angleEnd !== -1) {
            cursor = skipWs(angleEnd + 1);
          }
        }
        if (code[cursor] === '(') {
          const parenEnd = findMatchingDelim(code, cursor, '(', ')');
          if (parenEnd !== -1) {
            const rawParams = code.slice(cursor + 1, parenEnd);
            const cleanedParams = stripParamTypes(rawParams);
            let afterParen = skipWs(parenEnd + 1);
            // Optional return type annotation: ): ReturnType {
            if (code[afterParen] === ':') {
              const braceIdx = findTopLevelChar(code, '{', afterParen + 1);
              if (braceIdx !== -1) {
                afterParen = braceIdx;
              }
            }
            const namePart = fnMatch[1] ?? '';
            out += `function${namePart}(${cleanedParams}) `;
            i = afterParen;
            continue;
          }
        }
      }
    }

    // Generic arrow function: <T extends ...>(x: T) => ...
    if (ch === '<' && /=?\s*$/.test(code.slice(Math.max(0, i - 10), i))) {
      const angleEnd = findMatchingDelim(code, i, '<', '>');
      if (angleEnd !== -1) {
        const afterAngle = skipWs(angleEnd + 1);
        if (code[afterAngle] === '(') {
          const parenEnd = findMatchingDelim(code, afterAngle, '(', ')');
          if (parenEnd !== -1) {
            const afterParen = skipWs(parenEnd + 1);
            let arrowPos = -1;
            if (code[afterParen] === '=' && code[afterParen + 1] === '>') {
              arrowPos = afterParen;
            } else if (code[afterParen] === ':') {
              arrowPos = findArrowOperator(code, afterParen + 1);
            }
            if (arrowPos !== -1) {
              const rawParams = code.slice(afterAngle + 1, parenEnd);
              const cleanedParams = stripParamTypes(rawParams);
              out += `(${cleanedParams}) `;
              i = arrowPos;
              continue;
            }
          }
        }
      }
    }

    // Normal arrow function: (x: T): R => ...
    if (ch === '(') {
      const parenEnd = findMatchingDelim(code, i, '(', ')');
      if (parenEnd !== -1) {
        const afterParen = skipWs(parenEnd + 1);
        let arrowPos = -1;
        if (code[afterParen] === '=' && code[afterParen + 1] === '>') {
          arrowPos = afterParen;
        } else if (code[afterParen] === ':') {
          arrowPos = findArrowOperator(code, afterParen + 1);
        }
        if (arrowPos !== -1) {
          const rawParams = code.slice(i + 1, parenEnd);
          const cleanedParams = stripParamTypes(rawParams);
          out += `(${cleanedParams}) `;
          i = arrowPos;
          continue;
        }
      }
    }

    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;
    out += ch;
    i++;
  }
  return out;
}

function stripAsAssertions(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;

  while (i < code.length) {
    const ch = code[i];
    if (inSingle) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }
    if (inDouble) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (inTemplate) {
      out += ch;
      if (ch === '\\' && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '`') inTemplate = false;
      i++;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') {
        out += code[i];
        i++;
      }
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end !== -1) {
        out += code.slice(i, end + 2);
        i = end + 2;
        continue;
      }
    }

    const asMatch = /^\s+as\s+/.exec(code.slice(i));
    if (asMatch) {
      const prev = code[i - 1] ?? '';
      if (/[A-Za-z0-9_$)'"\]}]/.test(prev)) {
        let j = i + asMatch[0].length;
        // Skip type expression until delimiter ; , ) ] } newline or && ||
        let angle = 0;
        let paren = 0;
        let brace = 0;
        let bracket = 0;
        while (j < code.length) {
          const c = code[j];
          if (c === '<') angle++;
          else if (c === '>' && angle > 0) angle--;
          else if (c === '(') paren++;
          else if (c === ')') {
            if (paren === 0) break;
            paren--;
          } else if (c === '{') brace++;
          else if (c === '}') {
            if (brace === 0) break;
            brace--;
          } else if (c === '[') bracket++;
          else if (c === ']') {
            if (bracket === 0) break;
            bracket--;
          } else if (
            angle === 0 &&
            paren === 0 &&
            brace === 0 &&
            bracket === 0 &&
            (c === ';' || c === ',' || c === '\n' || c === '.')
          ) {
            break;
          }
          j++;
        }
        i = j;
        continue;
      }
    }

    if (ch === "'") inSingle = true;
    else if (ch === '"') inDouble = true;
    else if (ch === '`') inTemplate = true;
    out += ch;
    i++;
  }
  return out;
}

export function stripBasicTypeScript(code: string): string {
  const withoutBlocks = stripTypeBlocks(code);
  const withoutVars = stripVariableAnnotations(withoutBlocks);
  const withoutFns = stripFunctionSignatures(withoutVars);
  const withoutAs = stripAsAssertions(withoutFns);
  // Strip leftover generic type argument on calls like ambilPertama<Product>(...) or fetchJson<T>(...)
  return withoutAs
    .replace(/\bcatch\s*\(\s*(\w+)\s*:\s*[^)]+\)/g, 'catch ($1)')
    .replace(/\b([A-Za-z_$]\w*)<([A-Za-z_$][A-Za-z0-9_<>\[\],\s|&.'"]*)>(?=\s*\()/g, '$1')
    .replace(/\breadonly\s+(?=[A-Za-z_$]\w*\s*(?:\??\s*:|=))/g, '');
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

export function buildSandboxWorkerSource(maxTimerWaitMs = 150): string {
  const safeWaitMs = Math.max(0, Math.floor(maxTimerWaitMs));
  return `
    self.onmessage = async (event) => {
      const logs = [];
      const formatArg = (arg) => {
        if (typeof arg === 'string') return arg;
        if (arg === undefined) return 'undefined';
        if (typeof arg === 'number' && Number.isNaN(arg)) return 'NaN';
        try { return JSON.stringify(arg); } catch { return String(arg); }
      };
      const console = {
        log: (...args) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
        info: (...args) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
        warn: (...args) => logs.push({ level: 'warn', text: args.map(formatArg).join(' ') }),
        error: (...args) => logs.push({ level: 'error', text: args.map(formatArg).join(' ') }),
      };

      const origSetTimeout = self.setTimeout.bind(self);
      const origClearTimeout = self.clearTimeout.bind(self);
      const pendingTimers = new Set();
      let runtimeTimerError = null;
      let finishWaiters = [];
      const notifyIfIdle = () => {
        if (pendingTimers.size === 0 && finishWaiters.length > 0) {
          const waiters = finishWaiters;
          finishWaiters = [];
          for (const done of waiters) done();
        }
      };

      self.setTimeout = (cb, delay, ...args) => {
        let id;
        id = origSetTimeout(() => {
          pendingTimers.delete(id);
          try {
            if (typeof cb === 'function') {
              cb(...args);
            }
          } catch (err) {
            if (!runtimeTimerError) runtimeTimerError = err;
          } finally {
            notifyIfIdle();
          }
        }, delay);
        pendingTimers.add(id);
        return id;
      };

      self.clearTimeout = (id) => {
        if (pendingTimers.delete(id)) {
          notifyIfIdle();
        }
        return origClearTimeout(id);
      };

      const waitForPendingTimers = (maxMs) => {
        if (pendingTimers.size === 0 || maxMs <= 0) return Promise.resolve();
        return new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            origClearTimeout(guardId);
            resolve();
          };
          const guardId = origSetTimeout(() => {
            for (const tid of pendingTimers) origClearTimeout(tid);
            pendingTimers.clear();
            finish();
          }, maxMs);
          finishWaiters.push(finish);
        });
      };

      try {
        const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        const fn = new AsyncFunction('console', event.data);
        await fn(console);
        await waitForPendingTimers(${safeWaitMs});
        for (let tick = 0; tick < 5; tick++) {
          await Promise.resolve();
        }
        if (runtimeTimerError) {
          const err = runtimeTimerError;
          const msg = err && err.name ? err.name + ': ' + err.message : String(err);
          self.postMessage({ ok: false, logs, errorMessage: msg });
        } else {
          self.postMessage({ ok: true, logs });
        }
      } catch (err) {
        for (const tid of pendingTimers) origClearTimeout(tid);
        pendingTimers.clear();
        const msg = err && err.name ? err.name + ': ' + err.message : String(err);
        self.postMessage({ ok: false, logs, errorMessage: msg });
      } finally {
        self.setTimeout = origSetTimeout;
        self.clearTimeout = origClearTimeout;
      }
    };
  `;
}

export async function runJavaScriptInSandbox(
  code: string,
  timeoutMs = 2000,
  options: { stripTypeScript?: boolean } = {}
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

  const transpiled = options.stripTypeScript === false ? code : stripBasicTypeScript(code);
  const maxTimerWaitMs = Math.min(150, Math.max(50, timeoutMs - 50));
  const workerSource = buildSandboxWorkerSource(maxTimerWaitMs);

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

export async function runPracticeExercise(
  code: string,
  expectedOutput: readonly string[],
  timeoutMs = 2000,
  alternativeExpectedOutputs?: ReadonlyArray<readonly string[]>,
  options?: { stripTypeScript?: boolean }
): Promise<PracticeRunResult> {
  const sandbox = await runJavaScriptInSandbox(code, timeoutMs, {
    stripTypeScript: options?.stripTypeScript ?? false,
  });
  const comparison = compareExpectedOutput(
    sandbox.logs,
    expectedOutput,
    alternativeExpectedOutputs
  );
  return {
    sandbox,
    comparison,
    passed: sandbox.ok && comparison.passed,
  };
}
