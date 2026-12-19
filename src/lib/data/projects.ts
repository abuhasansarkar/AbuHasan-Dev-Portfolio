import "server-only";
import { unstable_cache } from "next/cache";
import type { Prisma } from "@prisma/client";
import { prisma, safeQuery } from "@/lib/db";
import { reviveDates } from "./serialize";
import { bundledProjects, publicCatalog } from "./project-catalog";
import { TAGS } from "./tags";

export type ProjectWithImages = Prisma.ProjectGetPayload<{ include: { images: true } }>;

type ProjectListResult = { data: ProjectWithImages[]; error: boolean };
type ProjectResult = { data: ProjectWithImages | null; error: boolean };

const cachedPublishedProjects = unstable_cache(
  async () => safeQuery<ProjectWithImages[]>(async () => {
    const [published, drafts] = await prisma.$transaction([
      prisma.project.findMany({
        where: { published: true },
        include: { images: { orderBy: { sortOrder: "asc" } } },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      }),
      prisma.project.findMany({ where: { published: false }, select: { slug: true } }),
    ]);
    return publicCatalog(published, drafts.map(row => row.slug));
  }, []),
  ["projects-public-catalog-v2"],
  { tags: [TAGS.projects], revalidate: 3600 },
);

export async function getPublishedProjects(): Promise<ProjectListResult> {
  if (!process.env.DATABASE_URL) return { data: bundledProjects, error: false };
  return reviveDates(await cachedPublishedProjects());
}

export async function getPublishedProjectBySlug(slug: string): Promise<ProjectResult> {
  const { data, error } = await getPublishedProjects();
  return { data: data.find(project => project.slug === slug) ?? null, error };
}
