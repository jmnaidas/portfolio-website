'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';
import type { Showcase, Screenshot } from '@/data/projects';

function Picture({ shot, full = false }: { shot: Screenshot; full?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span>Screenshot unavailable</span>;
  return <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}
    unoptimized={full} style={full ? { width: shot.width } : undefined}
    sizes={full ? undefined : shot.featured ? '(max-width: 900px) 100vw, 900px' : '(max-width: 640px) 100vw, 440px'}
    onError={() => setFailed(true)} />;
}

function Viewer({ shots, initial, close }: { shots: Screenshot[]; initial: number; close: () => void }) {
  const [index, setIndex] = useState(initial);
  const panel = useRef<HTMLDivElement>(null);
  const shot = shots[index];
  const move = (step: number) => setIndex(i => (i + step + shots.length) % shots.length);

  useLayoutEffect(() => {
    const root = panel.current!;
    const host = root.closest('dialog') ?? document.body;
    const overflow = host.style.overflow;
    host.style.overflow = 'hidden';
    // Keep the existing native dialog open and isolate only the viewer.
    const siblings: HTMLElement[] = [];
    for (let node: HTMLElement = root; node !== host; node = node.parentElement!) {
      for (const sibling of node.parentElement!.children) {
        if (sibling !== node && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          siblings.push(sibling);
        }
      }
    }
    root.querySelector('button')?.focus({ preventScroll: true });
    return () => {
      siblings.forEach(el => { el.inert = false; });
      host.style.overflow = overflow;
    };
  }, []);

  return <div className="shot-view" ref={panel} role="dialog" aria-modal="true" aria-label="Screenshot viewer"
    onKeyDown={event => {
      if (event.key === 'Tab') {
        const buttons = Array.from(panel.current!.querySelectorAll('button'));
        const next = buttons.indexOf(event.target as HTMLButtonElement) + (event.shiftKey ? -1 : 1);
        buttons[(next + buttons.length) % buttons.length].focus();
      } else if (event.key === 'Escape') close();
      else if (event.key === 'ArrowRight') move(1);
      else if (event.key === 'ArrowLeft') move(-1);
      else return;
      event.preventDefault();
      event.stopPropagation();
    }}>
    <div className="shot-controls">
      <button className="button" onClick={close}>Close ×</button>
      {shots.length > 1 && <>
        <button className="button" onClick={() => move(-1)}>Previous</button>
        <button className="button" onClick={() => move(1)}>Next</button>
      </>}
    </div>
    <Picture key={shot.src} shot={shot} full />
    <div aria-live="polite">{index + 1} / {shots.length} · {shot.title} — {shot.caption}</div>
  </div>;
}

export function Gallery({ showcase }: { showcase: Showcase }) {
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  if (!showcase.shots.length) return null;
  return <section className="project-extra showcase">
    <h2>Inside {showcase.name}</h2>
    <p>{showcase.disclosure}</p>
    <div className="shot-grid">{showcase.shots.map((shot, i) =>
      <figure key={shot.src} className={[ shot.featured && 'featured', shot.layout, shot.orientation].filter(Boolean).join(' ')}>
        <button aria-label={`Enlarge ${shot.title}`} onClick={event => {
          trigger.current = event.currentTarget;
          setOpen(i);
        }}><Picture shot={shot} /><span aria-hidden="true">↗</span></button>
        <figcaption><strong>{shot.title}</strong>{shot.caption}</figcaption>
      </figure>)}</div>
    {open !== null && <Viewer initial={open} shots={showcase.shots} close={() => {
      setOpen(null);
      requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
    }} />}
  </section>;
}
