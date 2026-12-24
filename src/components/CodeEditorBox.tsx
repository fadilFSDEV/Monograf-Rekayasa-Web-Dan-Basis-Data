import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

interface CodeEditorBoxProps {
  value: string;
  onChange: (nextValue: string) => void;
  fileName: string;
  subtitle?: string;
  rows?: number;
  onRunShortcut?: () => void;
}

export function CodeEditorBox({
  value,
  onChange,
  fileName,
  subtitle = 'Tab = indent · Ctrl+Enter = uji',
  rows = 22,
  onRunShortcut,
}: CodeEditorBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const [cursorInfo, setCursorInfo] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });

  const lines = value.split('\n');

  const updateCursorInfo = (target: HTMLTextAreaElement) => {
    const pos = target.selectionStart ?? 0;
    const before = target.value.slice(0, pos);
    const split = before.split('\n');
    setCursorInfo({
      line: split.length,
      col: (split[split.length - 1]?.length ?? 0) + 1,
    });
  };

  const syncScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRunShortcut) {
      e.preventDefault();
      onRunShortcut();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const linePrefix = value.slice(lineStart, start);
        if (linePrefix.startsWith('  ')) {
          const next = value.slice(0, lineStart) + value.slice(lineStart + 2);
          onChange(next);
          requestAnimationFrame(() => {
            el.selectionStart = Math.max(lineStart, start - 2);
            el.selectionEnd = Math.max(lineStart, end - 2);
            updateCursorInfo(el);
          });
        }
      } else {
        const next = value.slice(0, start) + '  ' + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          el.selectionStart = start + 2;
          el.selectionEnd = start + 2;
          updateCursorInfo(el);
        });
      }
      return;
    }

    if (e.key === 'Enter') {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      const baseIndent = indentMatch ? indentMatch[0] : '';
      const trimmed = currentLine.trimEnd();
      const extraIndent =
        trimmed.endsWith('{') || trimmed.endsWith('[') || trimmed.endsWith('(') ? '  ' : '';
      const insertText = `\n${baseIndent}${extraIndent}`;

      e.preventDefault();
      const next = value.slice(0, start) + insertText + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        const nextPos = start + insertText.length;
        el.selectionStart = nextPos;
        el.selectionEnd = nextPos;
        updateCursorInfo(el);
      });
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-app-code-border bg-app-code-bg transition-colors focus-within:border-sky-300/50">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-code-border bg-app-code-bar px-2 pt-1.5 font-mono text-xs text-app-code-ink">
        <span className="-mb-px inline-flex items-center gap-2 rounded-t-md border-b-2 border-sky-300 bg-app-code-bg px-3 py-1.5 text-[11.5px] font-medium text-slate-100">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span>{fileName}</span>
        </span>
        <span className="mb-1 mr-2 text-[10.5px] text-app-code-muted">{subtitle}</span>
      </div>

      <div className="relative flex bg-app-code-bg font-mono text-xs leading-6">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 shrink-0 select-none overflow-hidden border-r border-app-code-border bg-app-code-bar/80 py-4 pr-2.5 text-right text-slate-600 tabular-nums"
          style={{ maxHeight: `${rows * 1.5 + 2}rem` }}
        >
          {lines.map((_, idx) => (
            <div key={idx} className="leading-6">
              {idx + 1}
            </div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            updateCursorInfo(e.currentTarget);
          }}
          onKeyDown={handleKeyDown}
          onClick={(e) => updateCursorInfo(e.currentTarget)}
          onKeyUp={(e) => updateCursorInfo(e.currentTarget)}
          onScroll={syncScroll}
          spellCheck={false}
          wrap="off"
          rows={rows}
          aria-label={`Editor kode ${fileName}`}
          className="devdocs-scroll block w-full resize-y overflow-x-auto bg-transparent p-4 font-mono text-xs leading-6 text-slate-200 outline-none"
        />
      </div>

      <div className="flex items-center justify-between border-t border-app-code-border bg-app-code-bar px-4 py-1.5 font-mono text-[11px] text-app-code-muted">
        <span className="tabular-nums">
          Baris {cursorInfo.line}, Kolom {cursorInfo.col}
        </span>
        <span className="tabular-nums">{lines.length} baris</span>
      </div>
    </div>
  );
}
