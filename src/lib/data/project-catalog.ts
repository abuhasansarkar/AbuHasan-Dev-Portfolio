import { projects } from "../../../prisma/seed-data/projects";
import { isBundledImage } from "@/lib/portfolio-images";
import type { ProjectWithImages } from "./projects";

export const bundledProjects: ProjectWithImages[] = projects.filter(p => p.published).map(p => ({
  ...p,
  id: p.slug,
  projectUrl: null,
  year: null,
  createdAt: new Date("2026-12-18"),
  updatedAt: new Date("2026-12-18"),
  images: p.images.map((image, sortOrder) => ({
    ...image, id: `${p.slug}-${sortOrder}`, projectId: p.slug, sortOrder, caption: image.caption ?? null,
  })),
}));

export function catalogSlug(slug: string) {
  return slug === "nautisoft-wash" ? "nautisoftwash" : slug;
}

/** The version of a project that ships with the site, shown when the database has no row for it. */
export function builtInProject(slug: string) {
  return bundledProjects.find(project => project.slug === catalogSlug(slug));
}

// This original upload returns 404. A replacement admin upload has a different URL.
const missingCover = "https://ik.imagekit.io/abuhasansarkar/Developer-Portfolio/1789390733337-95a4cfbd_HJ5UomV021.jpg";

// An unpublished row reserves its slug without exposing draft content.
export function publicCatalog(rows: ProjectWithImages[], hidden: string[]) {
  const reserved = new Set(hidden.map(catalogSlug));
  const defaults = new Map(bundledProjects.map(project => [project.slug, project]));
  const published = rows.map(row => {
    const key = catalogSlug(row.slug);
    reserved.add(key);
    const fallback = defaults.get(key);
    if (!fallback) return row;
    const customImages = row.images.filter(image => !isBundledImage(image.url));
    return {
      ...row,
      coverImage: !row.coverImage || row.coverImage === missingCover || isBundledImage(row.coverImage) ||
        row.coverImage === fallback.images[0]?.url
        ? fallback.coverImage : row.coverImage,
      images: customImages.length || fallback.images.length ? [
        ...customImages,
        ...fallback.images.filter(image => !customImages.some(item => item.url === image.url))
          .map(image => ({ ...image, projectId: row.id })),
      ] : row.images,
    };
  });
  return [...published, ...bundledProjects.filter(project => !reserved.has(project.slug))]
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
