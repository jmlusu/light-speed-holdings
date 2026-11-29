import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import * as ts from 'typescript';

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), 'utf8');

const walkTsx = (dir: string): string[] =>
  readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return walkTsx(full);
    return entry.endsWith('.tsx') ? [full] : [];
  });

const parseTsx = (file: string, source: string): ts.SourceFile =>
  ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const parseDiagnostics = (sourceFile: ts.SourceFile): readonly ts.Diagnostic[] =>
  (sourceFile as unknown as { parseDiagnostics?: readonly ts.Diagnostic[] }).parseDiagnostics ?? [];

const firstIdentifier = (node: ts.Node): ts.Identifier | undefined => {
  if (ts.isIdentifier(node)) return node;
  if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
    return node.expression;
  }
  return undefined;
};

/**
 * Guards two build failures that reached main on 2026-11-29:
 *  1. WhoWeAreHero.tsx lost the `>` closing its <section> tag (TS1005/TS2657 -> Vercel build failed).
 *  2. App.tsx rendered <PharosPageRoute /> without importing or declaring it (TS2552 -> Site Build gate failed).
 * The ordinary tsc gate catches both; these tests keep a named, explicit regression sentinel so a future
 * refactor cannot quietly reintroduce either class of defect.
 */
describe('site build regression guards', () => {
  it('parses every TSX source without syntax errors (missing ">" regression)', () => {
    const failures: string[] = [];
    for (const file of walkTsx(join(root, 'src'))) {
      for (const diagnostic of parseDiagnostics(parseTsx(file, readFileSync(file, 'utf8')))) {
        const position = diagnostic.start === undefined ? '' : ` @${diagnostic.start}`;
        failures.push(
          `${relative(root, file)}${position}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`,
        );
      }
    }
    expect(failures, failures.join('; ')).toEqual([]);
  });

  it('resolves every capitalized JSX tag in App.tsx to an import or local declaration', () => {
    const file = 'src/App.tsx';
    const sourceFile = parseTsx(file, read(file));

    const declared = new Set<string>();
    sourceFile.forEachChild((node) => {
      if (ts.isImportDeclaration(node) && node.importClause) {
        const clause = node.importClause;
        if (clause.name) declared.add(clause.name.text);
        const bindings = clause.namedBindings;
        if (bindings && ts.isNamedImports(bindings)) {
          for (const element of bindings.elements) declared.add(element.name.text);
        } else if (bindings && ts.isNamespaceImport(bindings)) {
          declared.add(bindings.name.text);
        }
      } else if (ts.isVariableStatement(node)) {
        for (const declaration of node.declarationList.declarations) {
          if (ts.isIdentifier(declaration.name)) declared.add(declaration.name.text);
        }
      } else if ((ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) && node.name) {
        declared.add(node.name.text);
      }
    });

    const used = new Set<string>();
    const visit = (node: ts.Node): void => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const identifier = firstIdentifier(node.tagName as ts.Node);
        if (identifier && /^[A-Z]/.test(identifier.text)) used.add(identifier.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);

    expect(used.size, `${file} must contain capitalized JSX components`).toBeGreaterThan(0);
    const undeclared = [...used].filter((name) => !declared.has(name)).sort();
    expect(undeclared, `undeclared JSX component(s) in ${file}: ${undeclared.join(', ')}`).toEqual([]);
  });
});
