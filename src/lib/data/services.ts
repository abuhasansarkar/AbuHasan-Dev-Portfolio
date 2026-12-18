import "server-only";
import { unstable_cache } from "next/cache";
import type { Service } from "@prisma/client";
import { prisma, safeQuery } from "@/lib/db";
import { reviveDates } from "./serialize";
import { services } from "../../../prisma/seed-data/services";
import { TAGS } from "./tags";

const cachedActiveServices = unstable_cache(
  async () => safeQuery<Service[]>(() => prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }), []),
  ["services-active"],
  { tags: [TAGS.services], revalidate: 3600 },
);

export async function getActiveServices() {
  if (!process.env.DATABASE_URL) {
    const data: Service[] = services.filter(s => s.active !== false).map(s => ({
      ...s, id: s.slug, sortOrder: s.sortOrder ?? 0, active: true,
      features: Array.isArray(s.features) ? s.features : s.features?.set ?? [],
      createdAt: new Date("2026-12-18"), updatedAt: new Date("2026-12-18"),
    }));
    return { data, error: false };
  }
  return reviveDates(await cachedActiveServices());
}
