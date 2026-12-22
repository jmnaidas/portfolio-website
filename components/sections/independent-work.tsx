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
          <span className="project-index" aria-hidden="true">{String(index < 5 ? index + 1 : index + 2).padStart(2, '0')} / </span>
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
