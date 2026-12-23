import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import ts from 'typescript';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function mitEndung(absolut) {
  for (const k of ['', '.ts', '.tsx', '/index.ts']) {
    if (existsSync(absolut + k) && !absolut.endsWith('/') && (k !== '' || /\.[cm]?[jt]sx?$/.test(absolut))) {
      return absolut + k;
    }
  }
  return null;
}

export async function resolve(spec, ctx, weiter) {
  let ziel = null;
  if (spec.startsWith('@/')) {
    ziel = mitEndung(path.join(WURZEL, spec.slice(2)));
  } else if ((spec.startsWith('./') || spec.startsWith('../')) && ctx.parentURL?.endsWith('.ts')) {
    ziel = mitEndung(path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec));
  }
  if (ziel) return { url: pathToFileURL(ziel).href, shortCircuit: true };
  return weiter(spec, ctx);
}

export async function load(url, ctx, weiter) {
  if (url.startsWith('file:') && /\.tsx?$/.test(url)) {
    const quelle = readFileSync(fileURLToPath(url), 'utf8');
    const { outputText } = ts.transpileModule(quelle, {
      fileName: fileURLToPath(url),
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX,
        verbatimModuleSyntax: false,
      },
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  }
  return weiter(url, ctx);
}
