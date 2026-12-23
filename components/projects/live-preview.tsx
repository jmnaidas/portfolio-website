'use client';
import { useEffect, useRef, useState } from 'react';
import { getPreviewUrl, type Project } from '@/data/projects';

export function LivePreview({ project, onReturn, expanded, onExpand }: {
  project: Project; onReturn: () => void; expanded: boolean; onExpand: () => void;
}) {
  const spendly = project.slug === 'spendly';
  const game = project.slug === 'itrush';
  const pulse = project.slug === "pulseops";
  const travel = project.slug === 'tripweave';
  const simulated = project.slug === 'frameon';
  const url = getPreviewUrl(project);
  const [loaded, setLoaded] = useState(false);
  const [delayed, setDelayed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if ((game || pulse || spendly || project.slug === 'office-reset') && loaded) return;
    if (!loaded) back.current?.focus();
    const timer = setTimeout(() => setDelayed(true), 15000);
    return () => clearTimeout(timer);
  }, [attempt, spendly, pulse, game, loaded, project.slug]);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!spendly && !game && !pulse && !travel && (project.slug !== 'sage' || url !== '/sage/index.html')) return;
    const escape = (event: MessageEvent) => {
      const element = frame.current;
      if (!element || event.source !== element.contentWindow || event.origin !== (game ? "https://itrush-game-web.vercel.app" : pulse ? "https://pulseops-observability-ten.vercel.app" : travel ? 'https://tripweave-app-ai.vercel.app' : 'null') ||
          event.data !== (game ? "itrush:escape" : pulse ? "pulseops:escape" : travel ? 'tripweave:escape' : spendly ? 'spendly:escape' : 'sage-demo:escape') || document.activeElement !== element) return;
      onReturn();
    };
    window.addEventListener('message', escape);
    return () => window.removeEventListener('message', escape);
  }, [project.slug, spendly, url, onReturn, travel, pulse, game]);
  if (!url) return null;
  return <section className={game ? 'live-preview rush-preview' : 'live-preview'} aria-label={simulated ? 'FrameOn interactive simulation' : `${project.title} live preview`}>
    <div className="preview-controls">
      <button ref={back} type="button" onClick={onReturn}>← Project details</button>
      <div><h2 id="preview-title">{project.title}</h2><span className="project-state">{simulated ? 'Interactive simulation' : project.slug === 'sage' ? 'Synthetic tour' : 'Live application'}</span></div>
      <button type="button" aria-pressed={expanded} onClick={onExpand}>{expanded ? 'Restore size' : 'Maximize'}</button>
      {!simulated && <a href={project.liveUrl ?? url} target="_blank" rel="noopener noreferrer">Open externally ↗<span className="sr-only"> (opens in a new tab)</span></a>}
    </div>
    <div className="preview-notice" role="status">
      {!loaded && !delayed ? 'Loading application… ' : null}
      {delayed ? 'Not displaying correctly? The application may be unavailable or blocked by your browser. ' : spendly ? 'Fictional data. Escape returns to details. ' : project.slug === 'office-reset' ? 'Click the game for mouse look. Open externally for offline play and separate saves.' : game ? 'Start a shift and pick a request. Open separately for offline play. ' : simulated ? 'Illustrated sample. No live AI or uploads. ' : project.slug === 'sage' ? 'Sample data and scripted replies. ' : pulse ? "Synthetic projects. Escape returns to details. " : travel ? 'Fictional trip. Changes reset on reload. ' : 'You are browsing the live application. '}
      <span>{project.slug === 'crownchaos' ? ' Solo • WASD to move, Space to steal, Shift to dash. Open externally for offline setup.' : project.slug === 'office-reset' ? ' Esc pauses. Tab opens the Market.' : game ? 'Esc pauses. Progress is local. Rotate for more space.' : simulated ? 'Use Tab or Shift+Tab to reach preview controls.' : 'Use Open externally if needed. To leave the application with the keyboard, Tab to the preview controls.'}</span>
      {delayed && <button type="button" onClick={() => { setLoaded(false); setDelayed(false); setAttempt(value => value + 1); }}>Reload preview</button>}
    </div>
    <iframe loading={spendly ? 'lazy' : undefined} ref={frame} key={attempt} src={url} title={game ? 'Play IT Rush 2.0 • Tech Empire' : simulated ? 'FrameOn interactive simulation' : `${project.title} interactive application`}
      sandbox={project.slug === 'crownchaos' ? 'allow-scripts allow-same-origin' : project.slug === 'office-reset' ? 'allow-scripts allow-same-origin allow-pointer-lock' : spendly ? 'allow-scripts' : game ? 'allow-scripts allow-same-origin' : pulse ? "allow-scripts allow-same-origin allow-forms" : travel ? 'allow-scripts allow-same-origin' : simulated ? '' : project.slug === 'sage' ? 'allow-scripts' : 'allow-scripts allow-same-origin allow-forms'} referrerPolicy="no-referrer"
      allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'"
      onLoad={() => setLoaded(true)} onError={() => setDelayed(true)} />
  </section>;
}
