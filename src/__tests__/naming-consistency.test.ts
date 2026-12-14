import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { capabilityPillars, deliverables } from '../data/shipped/company';

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('naming consistency (capabilities vs deliverables)', () => {
  it('pins the canonical capability pillar names', () => {
    expect(capabilityPillars.map((c) => c.name)).toEqual([
      'AI Company Builder',
      'AI Venture Studio',
      'Intelligent Operating Architecture',
      'AI Transformation',
    ]);
  });

  it('pins the canonical deliverable names', () => {
    expect(deliverables.map((d) => d.name)).toEqual([
      'AI-Native Companies & Ventures',
      'AI Products & Platforms',
      'AI Agents & Workforce Systems',
      'Enterprise Intelligence',
      'Intelligent Operations',
      'Strategy & Architecture',
    ]);
  });

  it('does not reuse a capability name as a deliverable name', () => {
    const capNames = new Set<string>(capabilityPillars.map((c) => c.name));
    const collisions = deliverables.filter((d) => capNames.has(d.name)).map((d) => d.name);
    expect(collisions).toEqual([]);
  });

  it('contains no retired naming variants in UI surfaces', () => {
    const roots = [
      path.resolve('src/components'),
      path.resolve('src/pages'),
      path.resolve('src/data/home'),
      path.resolve('src/data/shipped/company.ts'),
      path.resolve('src/data/siteContent.ts'),
      path.resolve('src/data/pharos/pharosContent.ts'),
    ];

    const files = roots.flatMap((root) => {
      if (!fs.existsSync(root)) return [];
      const stat = fs.statSync(root);
      return stat.isDirectory() ? walk(root) : [root];
    });

    const retired = [
      'AI Company Building',
      'AI Venture Studios',
      'AI Workforce & Agentic Systems',
      'Enterprise Transformation',
    ];

    const hits: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      for (const term of retired) {
        if (text.includes(term)) {
          hits.push(`${path.relative(process.cwd(), file)} :: ${term}`);
        }
      }
    }

    expect(hits).toEqual([]);
  });
});
