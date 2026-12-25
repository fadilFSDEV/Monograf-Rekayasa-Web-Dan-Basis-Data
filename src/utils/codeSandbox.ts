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
 * Menghapus komentar sesuai jenis file (JS/TS, HTML, Shell/PS1, CSS, SQL, teks polos)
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
  const isSql = lowerName.endsWith('.sql');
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
      if (isSql && ch === "'" && next === "'") {
        result += "''";
        i += 2;
        continue;
      }
      result += ch;
      if (!isSql && ch === '\\' && i + 1 < code.length) {
        result += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      i++;
      continue;
    }

    if (inDouble) {
      if (isSql && ch === '"' && next === '"') {
        result += '""';
        i += 2;
        continue;
      }
      result += ch;
      if (!isSql && ch === '\\' && i + 1 < code.length) {
        result += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }

    if (inTemplate && !isShell && !isPlainText && !isCss && !isSql) {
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

    if (isSql) {
      if (ch === '-' && next === '-') {
        while (i < code.length && code[i] !== '\n') i++;
        continue;
      }
      if (ch === '/' && next === '*') {
        let depth = 1;
        i += 2;
        while (i < code.length && depth > 0) {
          if (code[i] === '/' && code[i + 1] === '*') {
            depth++;
            i += 2;
          } else if (code[i] === '*' && code[i + 1] === '/') {
            depth--;
            i += 2;
          } else {
            i++;
          }
        }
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
  const regexOk =
    !rule.allRegexPatterns ||
    rule.allRegexPatterns.length === 0 ||
    rule.allRegexPatterns.every((pattern) =>
      new RegExp(pattern, 'i').test(codeWithoutCommentsLower)
    );
  return anyOk && allOk && forbiddenOk && groupsOk && regexOk;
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

    // Strip parameter modifiers like readonly/public/private/protected (including combinations)
    p = p.replace(/^(?:(?:readonly|public|private|protected)\s+)+/, '');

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

const REGEX_PRECEDING_KEYWORDS = new Set([
  'return',
  'case',
  'throw',
  'in',
  'of',
  'typeof',
  'void',
  'delete',
  'new',
  'else',
  'yield',
  'await',
  'do',
]);

const JS_PREFIX_KEYWORDS = new Set([
  'return',
  'throw',
  'case',
  'yield',
  'await',
  'typeof',
  'void',
  'delete',
  'in',
  'instanceof',
  'of',
  'new',
  'else',
  'do',
]);

const JS_NON_METHOD_KEYWORDS = new Set([
  'if',
  'for',
  'while',
  'switch',
  'catch',
  'with',
  'function',
  'return',
  'else',
  'do',
  'try',
  'finally',
  'typeof',
  'delete',
  'void',
  'throw',
  'new',
  'case',
  'await',
  'yield',
  'class',
  'const',
  'let',
  'var',
  'import',
  'export',
]);

const AS_DISALLOWED_PREV_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'class',
  'import',
  'export',
  'from',
  'return',
  'case',
  'throw',
  'new',
  'typeof',
  'void',
  'delete',
  'in',
  'of',
  'await',
  'yield',
]);

const TYPE_PREFIX_KEYWORDS = new Set([
  'readonly',
  'keyof',
  'typeof',
  'unique',
  'abstract',
  'new',
]);

const CLASS_JS_MODIFIERS = new Set(['static', 'async', 'get', 'set']);
const CLASS_TS_MODIFIERS = new Set([
  'public',
  'private',
  'protected',
  'readonly',
  'override',
  'declare',
  'abstract',
]);
const PARAM_PROP_MODIFIERS = new Set(['public', 'private', 'protected', 'readonly']);

function isRegexStart(outSoFar: string): boolean {
  let j = outSoFar.length - 1;
  while (j >= 0 && /\s/.test(outSoFar[j])) j--;
  if (j < 0) return true;
  const ch = outSoFar[j];
  if ('([{,;:?=!&|^~+-*%<>'.includes(ch)) return true;
  if (/[A-Za-z0-9_$]/.test(ch)) {
    let start = j;
    while (start > 0 && /[A-Za-z0-9_$]/.test(outSoFar[start - 1])) start--;
    const word = outSoFar.slice(start, j + 1);
    return REGEX_PRECEDING_KEYWORDS.has(word);
  }
  return false;
}

function skipRegexLiteral(code: string, slashIdx: number): number {
  let i = slashIdx + 1;
  let inCharClass = false;
  while (i < code.length) {
    const ch = code[i];
    if (ch === '\\' && i + 1 < code.length) {
      i += 2;
      continue;
    }
    if (ch === '\n') return slashIdx + 1;
    if (ch === '[') inCharClass = true;
    else if (ch === ']') inCharClass = false;
    else if (ch === '/' && !inCharClass) {
      i++;
      while (i < code.length && /[a-z]/i.test(code[i])) i++;
      return i;
    }
    i++;
  }
  return slashIdx + 1;
}

function getPrecedingWord(text: string): string {
  const m = /([A-Za-z_$][A-Za-z0-9_$]*)$/.exec(text);
  return m ? m[1] : '';
}

function findMatchingTypeAngle(code: string, start: number): number {
  if (code[start] !== '<') return -1;
  let angle = 1;
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let i = start + 1;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1] ?? '';
    const prev = code[i - 1] ?? '';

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
    if (ch === '/' && next === '/') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end === -1) return -1;
      i = end + 2;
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

    // Reject JS runtime operators inside generic type arguments
    if (
      (ch === '&' && next === '&') ||
      (ch === '|' && next === '|') ||
      (ch === '?' && next === '?') ||
      (ch === '=' && next === '=') ||
      (ch === '!' && next === '=') ||
      (ch === '<' && next === '=') ||
      (ch === '>' && next === '=') ||
      ch === '+' ||
      ch === '*' ||
      ch === '/' ||
      ch === '%' ||
      ch === '^' ||
      ch === '~' ||
      ch === '!'
    ) {
      return -1;
    }
    if (ch === '=' && next !== '>') {
      return -1;
    }
    if (ch === '-' && !/[0-9]/.test(next)) {
      return -1;
    }
    if (ch === ';' && brace === 0) {
      return -1;
    }

    if (ch === '(') paren++;
    else if (ch === ')') {
      if (paren === 0) return -1;
      paren--;
    } else if (ch === '{') brace++;
    else if (ch === '}') {
      if (brace === 0) return -1;
      brace--;
    } else if (ch === '[') bracket++;
    else if (ch === ']') {
      if (bracket === 0) return -1;
      bracket--;
    } else if (ch === '<') {
      angle++;
    } else if (ch === '>') {
      if (prev === '=') {
        i++;
        continue;
      }
      angle--;
      if (angle === 0) {
        if (paren !== 0 || brace !== 0 || bracket !== 0) return -1;
        return code.slice(start + 1, i).trim().length > 0 ? i : -1;
      }
    }
    i++;
  }
  return -1;
}

function findTypeExpressionEnd(code: string, start: number): number {
  const skipHorizWs = (idx: number): number => {
    let j = idx;
    while (j < code.length && (code[j] === ' ' || code[j] === '\t' || code[j] === '\r')) j++;
    return j;
  };
  const skipAllWs = (idx: number): number => {
    let j = idx;
    while (j < code.length && /\s/.test(code[j])) j++;
    return j;
  };

  const parseType = (pos: number): number => {
    let j = skipAllWs(pos);
    if (j >= code.length) return -1;

    // Optional leading union/intersection bar on multiline types
    if (
      (code[j] === '|' && code[j + 1] !== '|' && code[j + 1] !== '=') ||
      (code[j] === '&' && code[j + 1] !== '&' && code[j + 1] !== '=')
    ) {
      j = skipAllWs(j + 1);
    }

    let lastEnd = -1;

    while (j < code.length) {
      // Skip prefix type keywords (readonly, keyof, typeof, unique, abstract, new)
      while (j < code.length) {
        const kwMatch = /^([A-Za-z_$][\w$]*)\s+/.exec(code.slice(j));
        if (kwMatch && TYPE_PREFIX_KEYWORDS.has(kwMatch[1])) {
          j += kwMatch[0].length;
          j = skipAllWs(j);
          continue;
        }
        break;
      }

      const ch = code[j];
      let atomEnd = -1;

      if (ch === '(') {
        const closeParen = findMatchingDelim(code, j, '(', ')');
        if (closeParen === -1) return -1;
        atomEnd = closeParen + 1;
        const afterParen = skipHorizWs(atomEnd);
        if (code[afterParen] === '=' && code[afterParen + 1] === '>') {
          const retEnd = parseType(afterParen + 2);
          if (retEnd === -1) return -1;
          atomEnd = retEnd;
        }
      } else if (ch === '{') {
        const closeBrace = findMatchingDelim(code, j, '{', '}');
        if (closeBrace === -1) return -1;
        atomEnd = closeBrace + 1;
      } else if (ch === '[') {
        const closeBracket = findMatchingDelim(code, j, '[', ']');
        if (closeBracket === -1) return -1;
        atomEnd = closeBracket + 1;
      } else if (ch === "'" || ch === '"' || ch === '`') {
        let k = j + 1;
        while (k < code.length) {
          if (code[k] === '\\') {
            k += 2;
            continue;
          }
          if (code[k] === ch) {
            atomEnd = k + 1;
            break;
          }
          k++;
        }
        if (atomEnd === -1) return -1;
      } else if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(code[j + 1] ?? ''))) {
        let k = ch === '-' ? j + 1 : j;
        while (k < code.length && /[0-9._]/.test(code[k])) k++;
        atomEnd = k;
      } else if (/[A-Za-z_$]/.test(ch)) {
        let k = j + 1;
        while (k < code.length && /[A-Za-z0-9_$]/.test(code[k])) k++;
        // Qualified type name like React.ReactNode
        while (code[k] === '.' && /[A-Za-z_$]/.test(code[k + 1] ?? '')) {
          k += 2;
          while (k < code.length && /[A-Za-z0-9_$]/.test(code[k])) k++;
        }
        // Generic type arguments directly attached (no space, avoids confusing `<` comparison)
        if (code[k] === '<') {
          const angleEnd = findMatchingTypeAngle(code, k);
          if (angleEnd !== -1) {
            k = angleEnd + 1;
          }
        }
        atomEnd = k;
      } else {
        return lastEnd;
      }

      // Postfix array [] or indexed access ['sku']
      while (atomEnd < code.length && code[atomEnd] === '[') {
        const closeBracket = findMatchingDelim(code, atomEnd, '[', ']');
        if (closeBracket === -1) break;
        atomEnd = closeBracket + 1;
      }

      lastEnd = atomEnd;

      // Union (|) or Intersection (&) continuation (not ||, &&, |=, &=)
      const nextSameLine = skipHorizWs(atomEnd);
      const nextAnyLine = skipAllWs(atomEnd);
      let opIdx = -1;
      if (
        (code[nextSameLine] === '|' &&
          code[nextSameLine + 1] !== '|' &&
          code[nextSameLine + 1] !== '=') ||
        (code[nextSameLine] === '&' &&
          code[nextSameLine + 1] !== '&' &&
          code[nextSameLine + 1] !== '=')
      ) {
        opIdx = nextSameLine;
      } else if (
        nextAnyLine > nextSameLine &&
        ((code[nextAnyLine] === '|' &&
          code[nextAnyLine + 1] !== '|' &&
          code[nextAnyLine + 1] !== '=') ||
          (code[nextAnyLine] === '&' &&
            code[nextAnyLine + 1] !== '&' &&
            code[nextAnyLine + 1] !== '='))
      ) {
        opIdx = nextAnyLine;
      }

      if (opIdx !== -1) {
        j = skipAllWs(opIdx + 1);
        continue;
      }
      break;
    }

    return lastEnd;
  };

  return parseType(start);
}

function findFieldInitializerEnd(body: string, start: number): number {
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  const tplDepths: number[] = [];

  for (let i = start; i < body.length; i++) {
    const ch = body[i];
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
      else if (ch === '$' && body[i + 1] === '{') {
        i++;
        inTemplate = false;
        tplDepths.push(0);
      }
      continue;
    }
    if (ch === '/' && body[i + 1] === '/') {
      while (i < body.length && body[i] !== '\n') i++;
      if (i < body.length && body[i] === '\n') i--;
      continue;
    }
    if (ch === '/' && body[i + 1] === '*') {
      const end = body.indexOf('*/', i + 2);
      i = end !== -1 ? end + 1 : body.length;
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
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      continue;
    }
    if (ch === '(') paren++;
    else if (ch === ')') paren = Math.max(0, paren - 1);
    else if (ch === '{') brace++;
    else if (ch === '}') brace = Math.max(0, brace - 1);
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket = Math.max(0, bracket - 1);
    else if (paren === 0 && brace === 0 && bracket === 0) {
      if (ch === ';') return i + 1;
      if (ch === '\n' && !isTypeContinuationAcrossNewline(body, i)) {
        return i;
      }
    }
  }
  return body.length;
}

function injectConstructorAssignments(bodyContent: string, assignments: string[]): string {
  if (assignments.length === 0) return bodyContent;
  const assignBlock = assignments.map((a) => `this.${a} = ${a};`).join(' ');
  // Find top-level `super(...)` statement inside constructor body
  let i = 0;
  let brace = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  while (i < bodyContent.length) {
    const ch = bodyContent[i];
    if (inSingle) {
      if (ch === '\\') i += 2;
      else {
        if (ch === "'") inSingle = false;
        i++;
      }
      continue;
    }
    if (inDouble) {
      if (ch === '\\') i += 2;
      else {
        if (ch === '"') inDouble = false;
        i++;
      }
      continue;
    }
    if (inTemplate) {
      if (ch === '\\') i += 2;
      else {
        if (ch === '`') inTemplate = false;
        i++;
      }
      continue;
    }
    if (ch === '/' && bodyContent[i + 1] === '/') {
      while (i < bodyContent.length && bodyContent[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && bodyContent[i + 1] === '*') {
      const end = bodyContent.indexOf('*/', i + 2);
      i = end !== -1 ? end + 2 : bodyContent.length;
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
    if (ch === '{') {
      brace++;
      i++;
      continue;
    }
    if (ch === '}') {
      brace = Math.max(0, brace - 1);
      i++;
      continue;
    }
    if (brace === 0 && !/[A-Za-z0-9_$.]/.test(bodyContent[i - 1] ?? '')) {
      const superMatch = /^super\s*\(/.exec(bodyContent.slice(i));
      if (superMatch) {
        const parenStart = i + superMatch[0].length - 1;
        const parenEnd = findMatchingDelim(bodyContent, parenStart, '(', ')');
        if (parenEnd !== -1) {
          let insertPos = parenEnd + 1;
          while (
            insertPos < bodyContent.length &&
            (bodyContent[insertPos] === ' ' || bodyContent[insertPos] === '\t')
          ) {
            insertPos++;
          }
          if (bodyContent[insertPos] === ';') insertPos++;
          return `${bodyContent.slice(0, insertPos)} ${assignBlock}${bodyContent.slice(insertPos)}`;
        }
      }
    }
    i++;
  }
  return ` ${assignBlock}${bodyContent}`;
}

function stripClassBody(body: string): string {
  let out = '';
  let i = 0;

  const skipWsAndComments = () => {
    while (i < body.length) {
      const ch = body[i];
      if (/\s/.test(ch)) {
        out += ch;
        i++;
        continue;
      }
      if (ch === '/' && body[i + 1] === '/') {
        while (i < body.length && body[i] !== '\n') {
          out += body[i];
          i++;
        }
        continue;
      }
      if (ch === '/' && body[i + 1] === '*') {
        const end = body.indexOf('*/', i + 2);
        if (end !== -1) {
          out += body.slice(i, end + 2);
          i = end + 2;
          continue;
        }
      }
      if (ch === ';') {
        out += ch;
        i++;
        continue;
      }
      break;
    }
  };

  while (i < body.length) {
    skipWsAndComments();
    if (i >= body.length) break;

    const keptModifiers: string[] = [];
    let pos = i;

    // Collect TS/JS modifiers only when followed by another member token (not : = ( ;)
    while (pos < body.length) {
      const modMatch = /^([A-Za-z]+)\s+(?=[A-Za-z_$#[*])/.exec(body.slice(pos));
      if (!modMatch) break;
      const word = modMatch[1];
      if (CLASS_JS_MODIFIERS.has(word)) {
        keptModifiers.push(word);
        pos += modMatch[0].length;
        continue;
      }
      if (CLASS_TS_MODIFIERS.has(word)) {
        pos += modMatch[0].length;
        continue;
      }
      break;
    }

    // Handle static initialization block: static { ... }
    if (keptModifiers.length === 1 && keptModifiers[0] === 'static' && body[pos] === '{') {
      const closeBrace = findMatchingDelim(body, pos, '{', '}');
      if (closeBrace !== -1) {
        out += `static ${body.slice(pos, closeBrace + 1)}`;
        i = closeBrace + 1;
        continue;
      }
    }

    const nameMatch = /^([A-Za-z_$#][\w$]*)/.exec(body.slice(pos));
    if (!nameMatch) {
      out += body[i];
      i++;
      continue;
    }
    const memberName = nameMatch[1];
    let afterName = pos + memberName.length;
    while (afterName < body.length && (body[afterName] === ' ' || body[afterName] === '\t')) {
      afterName++;
    }

    // Optional generic type params on method: foo<T>(...)
    let methodCursor = afterName;
    if (body[methodCursor] === '<') {
      const angleEnd = findMatchingDelim(body, methodCursor, '<', '>');
      if (angleEnd !== -1) {
        methodCursor = angleEnd + 1;
        while (
          methodCursor < body.length &&
          (body[methodCursor] === ' ' || body[methodCursor] === '\t')
        ) {
          methodCursor++;
        }
      }
    }

    // Constructor or Method
    if (body[methodCursor] === '(') {
      const parenEnd = findMatchingDelim(body, methodCursor, '(', ')');
      if (parenEnd !== -1) {
        const rawParams = body.slice(methodCursor + 1, parenEnd);
        let afterParen = parenEnd + 1;
        while (
          afterParen < body.length &&
          /\s/.test(body[afterParen])
        ) {
          afterParen++;
        }
        // Optional return type annotation
        if (body[afterParen] === ':') {
          const typeEnd = findTypeExpressionEnd(body, afterParen + 1);
          if (typeEnd !== -1) {
            afterParen = typeEnd;
            while (afterParen < body.length && /\s/.test(body[afterParen])) afterParen++;
          } else {
            const braceIdx = findTopLevelChar(body, '{', afterParen + 1);
            if (braceIdx !== -1) afterParen = braceIdx;
          }
        }
        if (body[afterParen] === '{') {
          const bodyEnd = findMatchingDelim(body, afterParen, '{', '}');
          if (bodyEnd !== -1) {
            const cleanedParams = stripParamTypes(rawParams);
            let innerBody = body.slice(afterParen + 1, bodyEnd);
            innerBody = stripClassSyntax(innerBody);
            if (memberName === 'constructor') {
              const paramProps: string[] = [];
              for (const rawParam of splitTopLevelCommas(rawParams)) {
                const trimmed = rawParam.trim();
                const propMatch =
                  /^((?:(?:public|private|protected|readonly)\s+)+)(?:[A-Za-z_$][\w$]*)/.exec(
                    trimmed
                  );
                if (propMatch) {
                  const modWords = propMatch[1].trim().split(/\s+/);
                  if (modWords.some((w) => PARAM_PROP_MODIFIERS.has(w))) {
                    const idMatch = /^([A-Za-z_$][\w$]*)/.exec(
                      trimmed.slice(propMatch[1].length)
                    );
                    if (idMatch) paramProps.push(idMatch[1]);
                  }
                }
              }
              innerBody = injectConstructorAssignments(innerBody, paramProps);
              out += `constructor(${cleanedParams}) {${innerBody}}`;
            } else {
              const modPrefix = keptModifiers.length > 0 ? `${keptModifiers.join(' ')} ` : '';
              out += `${modPrefix}${memberName}(${cleanedParams}) {${innerBody}}`;
            }
            i = bodyEnd + 1;
            continue;
          }
        }
      }
    }

    // Class field: optional ? or !, optional : Type, optional = init
    let fieldCursor = afterName;
    if (body[fieldCursor] === '?' || body[fieldCursor] === '!') {
      fieldCursor++;
      while (fieldCursor < body.length && (body[fieldCursor] === ' ' || body[fieldCursor] === '\t')) {
        fieldCursor++;
      }
    }

    const modPrefix = keptModifiers.length > 0 ? `${keptModifiers.join(' ')} ` : '';
    if (body[fieldCursor] === ':') {
      const ann = findVarTypeAnnotationEnd(body, fieldCursor + 1);
      if (ann) {
        if (ann.kind === 'eq') {
          const initEnd = findFieldInitializerEnd(body, ann.end + 1);
          out += `${modPrefix}${memberName} ${body.slice(ann.end, initEnd)}`;
          i = initEnd;
          continue;
        }
        // Type-only field declaration (no initializer) -> drop entirely
        i = ann.kind === 'delim' ? ann.end + 1 : ann.end;
        continue;
      }
    }

    if (body[fieldCursor] === '=') {
      const initEnd = findFieldInitializerEnd(body, fieldCursor + 1);
      out += `${modPrefix}${memberName} ${body.slice(fieldCursor, initEnd)}`;
      i = initEnd;
      continue;
    }

    // Bare field without type or initializer (e.g. `private count;`)
    if (body[fieldCursor] === ';' || body[fieldCursor] === '\n') {
      i = body[fieldCursor] === ';' ? fieldCursor + 1 : fieldCursor;
      continue;
    }

    out += body[i];
    i++;
  }

  return out;
}

function stripClassSyntax(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
    }

    const prevCh = code[i - 1] ?? '';
    if (!/[A-Za-z0-9_$.]/.test(prevCh)) {
      const classMatch = /^class(?=\s|\{)/.exec(code.slice(i));
      if (classMatch) {
        let cursor = i + classMatch[0].length;
        let headerOut = 'class';
        const skipWs = (idx: number): number => {
          let j = idx;
          while (j < code.length && /\s/.test(code[j])) j++;
          return j;
        };
        const ws1 = skipWs(cursor);
        // Optional class name
        const nameMatch = /^([A-Za-z_$][\w$]*)/.exec(code.slice(ws1));
        if (nameMatch && nameMatch[1] !== 'extends' && nameMatch[1] !== 'implements') {
          headerOut += ` ${nameMatch[1]}`;
          cursor = ws1 + nameMatch[1].length;
          // Strip optional class generic params: class Box<T>
          const afterNameWs = skipWs(cursor);
          if (code[afterNameWs] === '<') {
            const angleEnd = findMatchingDelim(code, afterNameWs, '<', '>');
            if (angleEnd !== -1) cursor = angleEnd + 1;
          }
        } else {
          cursor = ws1;
        }

        // Optional extends Base<T>
        const ws2 = skipWs(cursor);
        const extendsMatch = /^extends\s+/.exec(code.slice(ws2));
        if (extendsMatch) {
          let baseStart = ws2 + extendsMatch[0].length;
          const baseMatch = /^([A-Za-z_$][\w$.]*)/.exec(code.slice(baseStart));
          if (baseMatch) {
            headerOut += ` extends ${baseMatch[1]}`;
            cursor = baseStart + baseMatch[1].length;
            const afterBaseWs = skipWs(cursor);
            if (code[afterBaseWs] === '<') {
              const angleEnd = findMatchingDelim(code, afterBaseWs, '<', '>');
              if (angleEnd !== -1) cursor = angleEnd + 1;
            }
          }
        }

        // Optional implements ... up to '{'
        const ws3 = skipWs(cursor);
        const implMatch = /^implements\s+/.exec(code.slice(ws3));
        if (implMatch) {
          let scan = ws3 + implMatch[0].length;
          let angle = 0;
          let paren = 0;
          let bracket = 0;
          while (scan < code.length) {
            const c = code[scan];
            if (c === '<') angle++;
            else if (c === '>' && angle > 0) angle--;
            else if (c === '(') paren++;
            else if (c === ')' && paren > 0) paren--;
            else if (c === '[') bracket++;
            else if (c === ']' && bracket > 0) bracket--;
            else if (c === '{' && angle === 0 && paren === 0 && bracket === 0) break;
            scan++;
          }
          cursor = scan;
        }

        const braceStart = skipWs(cursor);
        if (code[braceStart] === '{') {
          const braceEnd = findMatchingDelim(code, braceStart, '{', '}');
          if (braceEnd !== -1) {
            const cleanedBody = stripClassBody(code.slice(braceStart + 1, braceEnd));
            out += `${headerOut} {${cleanedBody}}`;
            i = braceEnd + 1;
            continue;
          }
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

      const exportMatch =
        /^export\s+(?:default\s+)?(?=(?:async\s+)?(?:function|const|let|var|class|interface|type)\b)/.exec(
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
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
    }

    const prevCh = code[i - 1] ?? '';
    if (!/[A-Za-z0-9_$]/.test(prevCh)) {
      // Typed destructuring: const { a, b }: { a: number; b: number } = obj;
      const destructMatch = /^(const|let|var)\s+(?=[{\[])/.exec(code.slice(i));
      if (destructMatch) {
        const patternStart = i + destructMatch[0].length;
        const openCh = code[patternStart];
        const closeCh = openCh === '{' ? '}' : ']';
        const patternEnd = findMatchingDelim(code, patternStart, openCh, closeCh);
        if (patternEnd !== -1) {
          let afterPat = patternEnd + 1;
          while (afterPat < code.length && (code[afterPat] === ' ' || code[afterPat] === '\t')) {
            afterPat++;
          }
          if (code[afterPat] === ':') {
            const result = findVarTypeAnnotationEnd(code, afterPat + 1);
            if (result) {
              const pattern = code.slice(patternStart, patternEnd + 1);
              out +=
                result.kind === 'eq'
                  ? `${destructMatch[1]} ${pattern} `
                  : `${destructMatch[1]} ${pattern}`;
              i = result.end;
              continue;
            }
          }
        }
      }

      const declMatch = /^(const|let|var)\s+(\w+)\s*!?\s*:\s*/.exec(code.slice(i));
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
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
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
              const typeEnd = findTypeExpressionEnd(code, afterParen + 1);
              if (typeEnd !== -1 && code[skipWs(typeEnd)] === '{') {
                afterParen = skipWs(typeEnd);
              } else {
                const braceIdx = findTopLevelChar(code, '{', afterParen + 1);
                if (braceIdx !== -1) {
                  afterParen = braceIdx;
                }
              }
            }
            const namePart = fnMatch[1] ?? '';
            out += `function${namePart}(${cleanedParams}) `;
            i = afterParen;
            continue;
          }
        }
      }

      // Object method shorthand: { hitung(x: number): number { ... } } / { async load(id: number): Promise<number> { ... } }
      let prevNonWsIdx = out.length - 1;
      while (prevNonWsIdx >= 0 && /\s/.test(out[prevNonWsIdx])) prevNonWsIdx--;
      const prevNonWs = prevNonWsIdx >= 0 ? out[prevNonWsIdx] : '';
      if (
        prevNonWs === '' ||
        prevNonWs === '{' ||
        prevNonWs === ',' ||
        prevNonWs === ';' ||
        prevNonWs === '}'
      ) {
        const methMatch = /^(?:(async|get|set)\s+)?([A-Za-z_$][\w$]*)\s*/.exec(code.slice(i));
        if (methMatch && !JS_NON_METHOD_KEYWORDS.has(methMatch[2])) {
          let cursor = i + methMatch[0].length;
          if (code[cursor] === '<') {
            const angleEnd = findMatchingDelim(code, cursor, '<', '>');
            if (angleEnd !== -1) cursor = skipWs(angleEnd + 1);
          }
          if (code[cursor] === '(') {
            const parenEnd = findMatchingDelim(code, cursor, '(', ')');
            if (parenEnd !== -1) {
              let afterParen = skipWs(parenEnd + 1);
              let validMethod = false;
              if (code[afterParen] === '{') {
                validMethod = true;
              } else if (code[afterParen] === ':') {
                const typeEnd = findTypeExpressionEnd(code, afterParen + 1);
                if (typeEnd !== -1 && code[skipWs(typeEnd)] === '{') {
                  afterParen = skipWs(typeEnd);
                  validMethod = true;
                }
              }
              if (validMethod) {
                const rawParams = code.slice(cursor + 1, parenEnd);
                const cleanedParams = stripParamTypes(rawParams);
                const modPart = methMatch[1] ? `${methMatch[1]} ` : '';
                out += `${modPart}${methMatch[2]}(${cleanedParams}) `;
                i = afterParen;
                continue;
              }
            }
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

function stripNonNullAssertions(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '/' && isRegexStart(out)) {
      const end = skipRegexLiteral(code, i);
      if (end > i + 1) {
        out += code.slice(i, end);
        i = end;
        continue;
      }
    }
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
    }

    if (ch === '!' && code[i + 1] !== '=') {
      const prev = out.length > 0 ? out[out.length - 1] : '';
      if (prev === ')' || prev === ']') {
        i++;
        continue;
      }
      if (/[A-Za-z0-9_$]/.test(prev)) {
        const word = getPrecedingWord(out);
        if (!JS_PREFIX_KEYWORDS.has(word)) {
          i++;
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

function stripAsAndSatisfiesAssertions(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '/' && isRegexStart(out)) {
      const end = skipRegexLiteral(code, i);
      if (end > i + 1) {
        out += code.slice(i, end);
        i = end;
        continue;
      }
    }
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
    }

    const asMatch = /^\s+(?:as|satisfies)\s+/.exec(code.slice(i));
    if (asMatch) {
      const prev = out.length > 0 ? out[out.length - 1] : '';
      const lineStart = out.lastIndexOf('\n') + 1;
      const lineSoFar = out.slice(lineStart).trimStart();
      const prevWord = getPrecedingWord(out);
      const isImportOrExportAlias =
        /^import\b/.test(lineSoFar) || /^export\s*(?:\*|\{)/.test(lineSoFar);
      if (
        /[A-Za-z0-9_$)'"\]}]/.test(prev) &&
        !AS_DISALLOWED_PREV_KEYWORDS.has(prevWord) &&
        !isImportOrExportAlias
      ) {
        let j = i;
        let matchedAny = false;
        while (true) {
          const nextMatch = /^\s+(?:as|satisfies)\s+/.exec(code.slice(j));
          if (!nextMatch) break;
          const typeStart = j + nextMatch[0].length;
          const typeEnd = findTypeExpressionEnd(code, typeStart);
          if (typeEnd === -1 || typeEnd <= typeStart) break;
          matchedAny = true;
          j = typeEnd;
        }
        if (matchedAny) {
          i = j;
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

function stripGenericCallTypeArgs(code: string): string {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  const tplDepths: number[] = [];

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
      else if (ch === '$' && code[i + 1] === '{') {
        out += '{';
        i += 2;
        inTemplate = false;
        tplDepths.push(0);
        continue;
      }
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
    if (ch === '/' && isRegexStart(out)) {
      const end = skipRegexLiteral(code, i);
      if (end > i + 1) {
        out += code.slice(i, end);
        i = end;
        continue;
      }
    }
    if (ch === '{' && tplDepths.length > 0) {
      tplDepths[tplDepths.length - 1]++;
      out += ch;
      i++;
      continue;
    }
    if (ch === '}' && tplDepths.length > 0) {
      if (tplDepths[tplDepths.length - 1] > 0) {
        tplDepths[tplDepths.length - 1]--;
      } else {
        tplDepths.pop();
        inTemplate = true;
      }
      out += ch;
      i++;
      continue;
    }

    const prevCh = code[i - 1] ?? '';
    if (!/[A-Za-z0-9_$]/.test(prevCh) && /[A-Za-z_$]/.test(ch)) {
      const idMatch = /^([A-Za-z_$]\w*)/.exec(code.slice(i));
      if (idMatch && !JS_NON_METHOD_KEYWORDS.has(idMatch[1])) {
        const afterIdent = i + idMatch[1].length;
        if (code[afterIdent] === '<') {
          const angleEnd = findMatchingTypeAngle(code, afterIdent);
          if (angleEnd !== -1 && code[skipWs(angleEnd + 1)] === '(') {
            out += idMatch[1];
            i = angleEnd + 1;
            continue;
          }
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

export function stripBasicTypeScript(code: string): string {
  const withoutBlocks = stripTypeBlocks(code);
  const withoutClasses = stripClassSyntax(withoutBlocks);
  const withoutVars = stripVariableAnnotations(withoutClasses);
  const withoutFns = stripFunctionSignatures(withoutVars);
  const withoutNonNull = stripNonNullAssertions(withoutFns);
  const withoutAs = stripAsAndSatisfiesAssertions(withoutNonNull);
  const withoutGenerics = stripGenericCallTypeArgs(withoutAs);
  return withoutGenerics
    .replace(/\bcatch\s*\(\s*(\w+)\s*:\s*[^)]+\)/g, 'catch ($1)')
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
