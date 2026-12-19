import { IKImage } from "@/components/common/ik-image";
import { getImageKitUrl, isImageKitUrl } from "@/lib/imagekit/url";
import { isCollageCover } from "@/lib/portfolio-images";
import { Badge } from "@/components/ui/badge";
import { BrowserFrame } from "@/components/portfolio/browser-frame";
import { BlockRenderer } from "@/components/content/block-renderer";
import type { ProjectWithImages } from "@/lib/data/projects";
import type { ContentBlock } from "@/types/content-blocks";

/** Lets ImageKit resize the long screenshots; the link still opens the original. */
function gallerySource(url: string) {
  if (!isImageKitUrl(url)) return { src: url };
  return {
    src: getImageKitUrl(url, { width: 1200 }),
    srcSet: [480, 800, 1200, 1600].map(width => `${getImageKitUrl(url, { width })} ${width}w`).join(", "),
    sizes: "(min-width: 768px) 45vw, 92vw",
  };
}

function Paragraphs({ text }: { text: string }) {
  if (!text) return null;
  const trimmed = text.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.type) {
        return <BlockRenderer blocks={parsed as ContentBlock[]} />;
      }
    } catch {
      // fallback to plain paragraphs
    }
  }

  return (
    <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
      {text
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-10 md:grid-cols-12">
      <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground md:col-span-3">{label}</h3>
      <div className="md:col-span-8 md:col-start-5">{children}</div>
    </div>
  );
}

/**
 * The full case-study body (hero image → facts → section blocks → services).
 * Shared by the home-page overlay and the crawlable `/work/[slug]` route so the
 * two views can never drift apart.
 */
export function CaseStudyBody({ project }: { project: ProjectWithImages }) {
  return (
    <>
      {/* Hero image */}
      <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-3 sm:p-6 lg:p-10">
        <BrowserFrame url={project.projectUrl || project.client} accent={project.accentColor}>
          <div className={isCollageCover(project.coverImage) ? "relative aspect-[4/3] w-full" : "relative aspect-[16/9] w-full bg-background"}>
            <IKImage src={project.coverImage} alt={`${project.title} project cover`} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-top" priority />
          </div>
        </BrowserFrame>
        {isCollageCover(project.coverImage) && <div className="mt-4 flex justify-end">
          <a href={project.coverImage} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">View full image</a>
        </div>}
      </div>

      {/* Overview facts */}
      <dl className={`mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 ${project.year ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Brand</dt>
          <dd className="mt-2 font-medium">{project.client}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Business type</dt>
          <dd className="mt-2 font-medium">{project.industry}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Scope</dt>
          <dd className="mt-2 font-medium">{project.category}</dd>
        </div>
        {project.services.length > 0 && <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">My role</dt>
          <dd className="mt-2 font-medium">{project.services.join(", ")}</dd>
        </div>}
        {project.year && <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Year</dt>
          <dd className="mt-2 font-medium">{project.year}</dd>
        </div>}
      </dl>

      <div className="mt-8">
        <Block label="Overview">
          <Paragraphs text={project.description} />
        </Block>
        <Block label="Challenge">
          <Paragraphs text={project.challenge} />
        </Block>
        <Block label="Strategy">
          <Paragraphs text={project.strategy} />
        </Block>
        <Block label="Solution">
          <Paragraphs text={project.solution} />
        </Block>
        {project.keyImprovements.length > 0 && (
          <Block label="Key improvements">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.keyImprovements.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-snug">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Block>
        )}
        {project.technologies.length > 0 && <Block label="Technologies">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <Badge key={t} className="px-3 py-1 text-sm">
                {t}
              </Badge>
            ))}
          </div>
        </Block>}
        {project.images.length > 0 && (
          <section className="border-t border-border py-10">
            <h3 className="mb-6 text-xs uppercase tracking-[0.22em] text-muted-foreground">Page details</h3>
            <div className="grid items-start gap-8 md:grid-cols-2">
              {project.images.map((img, index) => (
                <figure key={img.id}>
                  <a href={img.url} target="_blank" rel="noopener noreferrer" className="group block">
                    <span className="mb-3 flex justify-between text-sm font-medium">
                      <span>View {index + 1}</span>
                      <span className="underline underline-offset-4 group-hover:text-accent">Open full size ↗</span>
                    </span>
                    {/* Preserve the natural proportions of uploaded screenshots. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...gallerySource(img.url)} alt={img.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-xl border border-border" />
                  </a>
                  {img.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}
        <Block label="Outcome">
          <Paragraphs text={project.results} />
        </Block>
      </div>

    </>
  );
}