import Link from 'next/link';
import { getPreviewUrl, projects } from '@/data/projects';
import { Reveal } from '@/components/ui/reveal';

export function IndependentWork() {
  return <section id="independent" className="independent container">
    <Reveal><div className="section-heading">
      <div><p className="eyebrow">05 / INDEPENDENT WORK</p><h2>Ideas into<br /><span className="muted">working products.</span></h2></div>
      <p>Independent applications, built around everyday needs and continually refined.</p>
    </div></Reveal>
    {/* Project 06 is private. Preserve the published numbers for 07–09. */}
    <div className="project-grid">{projects.map((project, index) =>
      <Reveal key={project.slug} delay={index * 0.06}>
        <Link data-release={project.slug === 'pulseops' ? process.env.VERCEL_GIT_COMMIT_SHA : undefined} id={`project-${project.slug}`} className="project-card" href={`/projects/${project.slug}`} scroll={false}>
          <span className="project-index" aria-hidden="true">{String(index < 5 ? index + 1 : index + 2).padStart(2, '0')} / {project.slug === "pulseops" && <svg width="24" height="18" viewBox="0 0 30 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M0 10H8L12 2L17 16L21 10H30"/></svg>}{project.slug === 'tripweave' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="3"/></svg>}</span>
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3><p>{project.description}</p>
          <p className="project-note">{project.technologyGroups.map(group => group.items[0]).slice(0, 2).join(" · ")}</p>
          <span className="project-status"><span className="status-dot" />{project.status}{getPreviewUrl(project) ? ' · Preview' : project.liveUrl ? ' · External' : ''}</span>
          <span className="project-card-action">Explore project <span aria-hidden="true">↗</span></span>
        </Link>
      </Reveal>
    )}</div>
  </section>;
}
