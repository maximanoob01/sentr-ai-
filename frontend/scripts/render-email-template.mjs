import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(frontendRoot, '..');

async function renderEmailComponent({ tsxFile, exportName, props, outFile }) {
  const tsxPath = path.join(frontendRoot, 'src', 'emails', tsxFile);
  const outHtmlPath = path.join(
    repoRoot,
    'backend',
    'api',
    'templates',
    'emails',
    outFile
  );

  const tsxSource = fs.readFileSync(tsxPath, 'utf-8');
  const transpiled = ts.transpileModule(tsxSource, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
    },
  });

  const tempMjsPath = path.join(__dirname, `.tmp-${outFile}.mjs`);
  fs.writeFileSync(tempMjsPath, transpiled.outputText, 'utf-8');

  try {
    const mod = await import(pathToFileURL(tempMjsPath).href);
    const markup = renderToStaticMarkup(React.createElement(mod[exportName], props));
    const fullHtml = `<!DOCTYPE html>\n${markup}`;
    fs.mkdirSync(path.dirname(outHtmlPath), { recursive: true });
    fs.writeFileSync(outHtmlPath, fullHtml, 'utf-8');
    console.log('Rendered React email template to:', outHtmlPath);
  } finally {
    if (fs.existsSync(tempMjsPath)) {
      fs.unlinkSync(tempMjsPath);
    }
  }
}

await renderEmailComponent({
  tsxFile: 'ContactConfirmationEmail.tsx',
  exportName: 'ContactConfirmationEmail',
  props: {
    fullName: '__FULL_NAME__',
    inquirySubject: '__INQUIRY_SUBJECT__',
  },
  outFile: 'contact_confirmation.html',
});

await renderEmailComponent({
  tsxFile: 'CareerApplicationEmail.tsx',
  exportName: 'CareerApplicationEmail',
  props: {
    fullName: '__FULL_NAME__',
    positionTitle: '__POSITION_TITLE__',
  },
  outFile: 'career_application.html',
});
