import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
const require = createRequire(import.meta.url);
function load(file, imports = {}) {
  const exports = {};
  const compiled = ts.transpileModule(readFileSync(new URL(file, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  runInNewContext(compiled, { exports, require: name => imports[name] ?? require(name) });
  return exports;
}
const data = load('../data/projects.ts');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const actions = load('../components/projects/project-modal.tsx', {
  '@/data/projects': data,
  '@/lib/project-dialog': {},
  './live-preview': {},
});
const { ProjectDetail } = load('../components/projects/project-detail.tsx', {
  '@/data/projects': data,
  './project-modal': actions,
  './gallery': load('../components/projects/gallery.tsx'),
  'next/link': { __esModule: true, default: ({ children, href }) => require('react').createElement('a', { href }, children) },
});
test('project lookup rejects unknown slugs and URLs stay unique', () => {
  assert.equal(data.getProject('unknown'), undefined);
  assert.equal(new Set(data.projects.map(p => p.slug)).size, data.projects.length);
});
test('public detail views keep deployment and repository boundaries', () => {
  for (const project of data.projects) {
    const html = renderToStaticMarkup(ProjectDetail({ project }));
    assert.ok(html.includes(project.title));
    assert.equal(html.includes('github.com'), project.slug === 'sage');
    assert.equal(html.includes('<img'), Boolean(project.showcase));
    assert.equal(html.includes('Open externally'), Boolean(project.liveUrl));
    if (project.liveUrl) assert.ok(html.includes(project.liveUrl));
    else assert.ok(html.includes(project.slug === 'frameon' ? 'Interactive simulation' : 'Local development'));
    assert.ok(html.includes('Implemented features'));
    assert.ok(html.includes('Technology stack'));
    assert.ok(html.includes('Roadmap'));
    assert.ok(!html.includes('<iframe'));
  }
});
test('case study model has verified groups, bounded features, statuses and milestones', () => {
  assert.deepEqual(Array.from(data.projects, p => p.slug), ['kitchain', 'elio', 'avenor', 'sage', 'frameon', 'tripweave', 'itrush', 'pulseops', 'spendly', 'office-reset', 'crownchaos']);
  for (const p of data.projects) {
    assert.ok(p.features.length >= 4 && p.features.length <= 6);
    for (const f of p.features) assert.ok(['Publicly accessible', 'Implemented locally', 'In development', 'Private deployment'].includes(f.state));
    for (const group of p.technologyGroups) assert.ok(group.label && group.items.length > 0);
    for (const item of [p.milestone, ...p.roadmap]) assert.ok(['Completed', 'In progress', 'Planned', 'Deferred'].includes(item.state));
    assert.ok(p.milestone.limitation && p.ownership && p.architecture.length);
    assert.equal(p.repository.visibility === 'public', p.slug === 'sage');
  }
  assert.equal(data.getProject('avenor').liveUrl, 'https://avenor-ai-pink.vercel.app/demo');
});

test('iframe allowlist rejects changed URLs, local apps and blocked embedding', () => {
  const kitchain = data.getProject('kitchain');
  assert.equal(data.getPreviewUrl(kitchain), kitchain.liveUrl);
  assert.equal(data.getPreviewUrl(data.getProject('elio')), undefined);
  assert.equal(data.getPreviewUrl(data.getProject('avenor')), '/avenor/demo');
  assert.equal(data.getPreviewUrl({...data.getProject('avenor'),previewUrl:'/evil'}),undefined);
  for (const liveUrl of ['javascript:alert(1)', 'https://kitchain-prod.vercel.app.evil.test/courts', kitchain.liveUrl + '?next=https://evil.test', '/projects/kitchain']) {
    assert.equal(data.getPreviewUrl({ ...kitchain, liveUrl }), undefined);
  }
  assert.equal(data.getPreviewUrl({ ...kitchain, deployment: 'local' }), undefined);
  assert.equal(data.getPreviewUrl({ ...kitchain, embedding: { state: 'blocked' } }), undefined);
});

test('preview uses restricted iframe policy and preserves external and return controls', () => {
  const { LivePreview } = load('../components/projects/live-preview.tsx', { '@/data/projects': data });
  const html = renderToStaticMarkup(React.createElement(LivePreview, { project: data.projects[0], onReturn() {}, expanded: false, onExpand() {} }));
  assert.ok(html.includes('sandbox="allow-scripts allow-same-origin allow-forms"'));
  assert.ok(!html.includes('allow-top-navigation'));
  assert.ok(!html.includes('allow-popups'));
  assert.ok(html.includes('referrerPolicy="no-referrer"'));
  assert.ok(html.includes('Kitchain interactive application'));
  for (const label of ['Project details', 'Maximize', 'Open externally', 'Loading application']) assert.ok(html.includes(label));
  const expanded = renderToStaticMarkup(React.createElement(LivePreview, { project: data.projects[0], expanded: true }));
  assert.ok(expanded.includes('Restore size'));
  assert.equal(renderToStaticMarkup(React.createElement(LivePreview, { project: data.projects[1] })), '');
});

test('standalone details do not mount an iframe before a visitor launches it', () => {
  const { ProjectModal } = actions;
  // Router is only used by event handlers; supply a read-only server-render stub.
  const mocked = load('../components/projects/project-modal.tsx', {
    '@/data/projects': data, '@/lib/project-dialog': {}, './live-preview': {},
    'next/navigation': { useRouter: () => ({}), usePathname: () => '/projects/kitchain' },
  });
  assert.equal(typeof ProjectModal, 'function');
  const html = renderToStaticMarkup(React.createElement(mocked.ProjectModal, { project: data.projects[0], modal: false }, 'Details'));
  assert.ok(html.includes('Details'));
  assert.ok(!html.includes('<iframe'));
});
test('project pages provide distinct canonical metadata and reject unknown slugs', async () => {
  const page = load('../app/projects/[slug]/page.tsx', {
    '@/data/projects': data, '@/components/projects/project-detail': { ProjectDetail },
    '@/components/layout/navigation': { Navigation: () => null },
    'next/navigation': { notFound: () => { throw Error('not found'); } },
  });
  for (const project of data.projects) {
    const metadata = await page.generateMetadata({ params: Promise.resolve({ slug: project.slug }) });
    assert.equal(metadata.alternates.canonical, '/projects/' + project.slug);
    assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
    assert.equal(metadata.description, project.description);
  }
  await assert.rejects(page.generateMetadata({ params: Promise.resolve({ slug: 'unknown' }) }), /not found/);
});
test('Sage exposes only its separate synthetic tour',()=>{
  const project=data.getProject('sage');
  assert.equal(data.getPreviewUrl(project),'/sage/index.html');
  assert.equal(data.getPreviewUrl({...project,previewUrl:'/other'}),undefined);
  assert.equal(data.getPreviewUrl({...project,liveUrl:'https://invalid.example'}),undefined);
});

test('FrameOn embeds only the approved script-free simulation', () => {
  const project = data.getProject('frameon');
  const url = 'https://frameon-ai.vercel.app/';
  assert.equal(data.getPreviewUrl(project), url);
  assert.equal(data.getPreviewUrl({...project, previewUrl: url + '?redirect=1'}), undefined);
  assert.equal(data.getPreviewUrl({...project, liveUrl: url}), undefined);
  assert.equal(data.getPreviewUrl({...project, embedding: {state: 'blocked'}}), undefined);
  const { LivePreview } = load('../components/projects/live-preview.tsx', { '@/data/projects': data });
  const html = renderToStaticMarkup(React.createElement(LivePreview, { project }));
  assert.ok(html.includes('sandbox=""') && html.includes('Interactive simulation'));
  assert.ok(html.includes('referrerPolicy="no-referrer"') && html.includes(url));
  assert.doesNotMatch(html, /allow-scripts|target="_blank"|Live application/);
});
test('PulseOps allows only the synthetic deployment',()=>{
 const p=data.getProject('pulseops');
 assert.equal(data.getPreviewUrl(p),'https://pulseops-observability-ten.vercel.app/');
 assert.equal(data.getPreviewUrl({...p,liveUrl:p.liveUrl+'other'}),undefined);
});
test('TripWeave only frames the isolated production demo', () => {
  const p = data.getProject('tripweave');
  assert.equal(p.milestone.name, 'Remote and Offline Personal Technical Preview — v1.1');
  assert.ok(p.features.some(f => f.state === 'Private deployment'));
  assert.ok(p.technologyGroups.find(g => g.label === 'Local development only').items.includes('Hangfire'));
  assert.equal(p.showcase.shots.length, 5);
  assert.deepEqual(JSON.stringify(p).match(/https?:\/\/[^"]+/g), [p.liveUrl]);
  assert.equal(data.getPreviewUrl(p), 'https://tripweave-app-ai.vercel.app/');
  assert.equal(data.getPreviewUrl({...p, liveUrl:'https://example.org'}), undefined);
});

test('IT Rush uses the exact game origin without form or popup privileges', () => {
  const p = data.getProject('itrush');
  assert.equal(data.getPreviewUrl(p), 'https://itrush-game-web.vercel.app/');
  assert.equal(data.getPreviewUrl({...p,liveUrl:p.liveUrl+'other'}), undefined);
  assert.equal(data.getPreviewUrl({...p,previewUrl:'https://example.org'}), undefined);
  const { LivePreview } = load('../components/projects/live-preview.tsx', { '@/data/projects': data });
  const html = renderToStaticMarkup(React.createElement(LivePreview, { project:p }));
  assert.ok(html.includes('sandbox="allow-scripts allow-same-origin"') && html.includes(p.liveUrl));
  assert.doesNotMatch(html,/allow-popups|allow-forms|allow-top-navigation/);
});

test('private archive has no public assets or routes to the application', () => {
  assert.equal(data.getProject('elemental-saga'), undefined);
});

test('showcase images exist and have one lead and accessible descriptions', () => {
  for (const project of data.projects) {
    if (project.liveUrl) assert.equal(new URL(project.liveUrl).protocol, 'https:');
    const shots = project.showcase?.shots;
    assert.ok(shots?.length, project.slug);
    assert.equal(shots.filter(s => s.featured).length, 1);
    assert.ok(shots[0].featured && project.showcase.disclosure);
    for (const shot of shots) {
      assert.ok(shot.title && shot.caption && shot.alt && shot.width && shot.height);
      assert.ok(shot.src.startsWith('/showcase/' + project.slug + '/'));
      assert.equal(readFileSync('public' + shot.src).toString('ascii', 8, 12), 'WEBP');
    }
  }
});

test('Office Reset uses a dedicated game origin and scoped pointer lock', () => {
  const game = data.getProject('office-reset');
  assert.equal(data.getPreviewUrl(game), 'https://cablechaos-game.vercel.app/');
  assert.equal(data.getPreviewUrl({...game,liveUrl:'https://example.org/'}), undefined);
  const { LivePreview } = load('../components/projects/live-preview.tsx', { '@/data/projects': data });
  const html = renderToStaticMarkup(React.createElement(LivePreview, {project:game}));
  assert.ok(html.includes('allow-pointer-lock') && !html.includes('allow-top-navigation'));
});

