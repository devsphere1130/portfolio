import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../content/hooks';
import { fillTemplate } from '../lib/whatsapp';
import { WhatsAppLink } from './whatsapp/WhatsAppLink';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function previewText(text, wordLimit) {
  const preview = text?.trim();
  if (!preview) return '';
  const words = preview.split(/\s+/);
  return words.length > wordLimit ? `${words.slice(0, wordLimit).join(' ')}…` : preview;
}

export const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const { whatsapp } = useContent();
  const [imageFailed, setImageFailed] = useState(false);
  const problem = previewText(project.problem, 18);
  const description = previewText(project.description, 28);

  useEffect(() => {
    setImageFailed(false);
  }, [project.image]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <article
      ref={cardRef}
      className={`project-card-layout relative grid w-full min-w-0 max-w-full grid-cols-[minmax(0,1fr)] cursor-pointer gap-8 ${
        index % 2 ? 'project-card-layout-reversed' : ''
      }`}
      data-cursor="view"
    >
      {/* The image is a link too (the text panel's backdrop-filter stops the title's overlay at that panel). */}
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true"
            className="project-card-panel project-card-frame project-image group/project-image relative block w-full min-w-0 self-start overflow-hidden rounded-lg border border-white/10 bg-[#050b12]">
        {project.image && !imageFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ) : (
          // No cover uploaded yet: an abstract branded panel (never a broken image or fake screenshot).
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.22),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(165,164,243,0.14),transparent_50%),#070d17]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(120,200,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(120,200,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_40%_40%,#000,transparent_75%)]" />
            <span className="absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.24em] text-sky-200/50">{project.category}</span>
          </div>
        )}
        <div aria-hidden="true" className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/project-image:opacity-100">
            <span className="text-sm font-semibold">View Case Study</span>
            <ArrowRight size={20} />
        </div>
      </Link>

      <div className="project-card-panel project-card-copy glass-panel group/project-copy min-w-0 rounded-lg p-6 md:p-8 xl:flex xl:flex-col xl:p-5">
        <div className="wrap-anywhere xl:min-h-0 xl:flex-1 xl:overflow-clip">
          <div className="mb-5 flex flex-wrap items-center gap-3 xl:mb-2 xl:flex-nowrap">
            <span className="min-w-0 text-xs font-bold uppercase tracking-[0.24em] text-sky-300 xl:truncate">
              {project.category}
            </span>
            {project.isFeatured && (
              <>
                <div className="h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                <span className="shrink-0 text-xs text-slate-500">Featured Project</span>
              </>
            )}
          </div>

          <h3 className="text-3xl font-semibold tracking-tight text-white transition-colors group-hover/project-copy:text-sky-200 md:text-5xl xl:line-clamp-2 xl:text-4xl xl:leading-[1.1]">
            {/* The title link covers the text panel. */}
            <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-sky-300">
              {project.title}
            </Link>
          </h3>

          {problem && (
            <>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 xl:mt-3">Problem</p>
              <p className="mt-2 leading-7 text-slate-300 xl:mt-1 xl:line-clamp-1 xl:leading-6">{problem}</p>
            </>
          )}

          {description && (
            <>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 xl:mt-3">Built</p>
              <p className="mt-2 leading-7 text-slate-400 xl:mt-1 xl:line-clamp-2 xl:leading-6">{description}</p>
            </>
          )}

          <div className="flex flex-wrap gap-2 pt-6 xl:flex-nowrap xl:pt-3">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                title={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300 transition-colors hover:border-sky-300/50 xl:min-w-0 xl:truncate"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="relative z-10 mt-6 grid min-w-0 grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center xl:mt-3 xl:shrink-0">
          <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-sky-300/30 px-4 py-2.5 text-sm font-semibold text-sky-100 transition-colors hover:border-sky-300/60 hover:bg-sky-300/10 sm:w-auto">
            View Case Study <ArrowRight size={16} />
          </Link>
          {whatsapp?.enabled && whatsapp.show_project_buttons && (
            <WhatsAppLink phone={whatsapp.phone} className="wa-button w-full min-w-0 sm:w-auto"
                          text={fillTemplate(whatsapp.project_message_template, { title: project.title, url: `${window.location.origin}/work/${project.slug}` })}>
              Ask about this project
            </WhatsAppLink>
          )}
        </div>
      </div>
    </article>
  );
};
