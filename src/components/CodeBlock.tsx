import React from 'react';

interface CodeBlockProps {
  code: string;
  compact?: boolean;
}

const PYTHON_KEYWORDS = new Set([
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'and',
  'or',
  'not',
  'True',
  'False',
  'break',
  'continue',
  'def',
  'return',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'input',
  'int',
  'str',
  'float',
  'range',
  'len',
  'type',
]);

const TOKEN_REGEX =
  /(#.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_çğıöşüÇĞİÖŞÜ][A-Za-z0-9_çğıöşüÇĞİÖŞÜ]*\b)/g;

function highlightLine(line: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const token = match[0];
    const index = match.index ?? 0;

    if (index > lastIndex) {
      parts.push(line.slice(lastIndex, index));
    }

    let className = 'text-slate-100 print:text-slate-900';
    if (token.startsWith('#')) {
      className = 'text-slate-400 italic print:text-slate-500';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      className = 'text-emerald-300 print:text-emerald-800';
    } else if (/^\d/.test(token)) {
      className = 'text-amber-300 print:text-amber-800';
    } else if (PYTHON_KEYWORDS.has(token)) {
      className = 'text-sky-300 font-medium print:text-sky-800 print:font-semibold';
    } else if (PYTHON_BUILTINS.has(token)) {
      className = 'text-cyan-200 print:text-indigo-800';
    }

    parts.push(
      <span key={`${index}-${token}`} className={className}>
        {token}
      </span>
    );
    lastIndex = index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [' '];
}

export function CodeBlock({ code, compact = false }: CodeBlockProps) {
  const lines = code.split('\n');

  return (
    <div
      className={`rounded-lg bg-[#0F172A] border border-slate-800 overflow-x-auto print:bg-slate-50 print:border-slate-300 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
      }`}
    >
      <pre className="font-mono text-[13px] sm:text-sm leading-relaxed text-slate-100 print:text-slate-900 m-0">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-4">
              {!compact && (
                <span
                  aria-hidden="true"
                  className="select-none text-slate-500 text-right w-5 shrink-0 tabular-nums"
                >
                  {idx + 1}
                </span>
              )}
              <span className="whitespace-pre">{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
