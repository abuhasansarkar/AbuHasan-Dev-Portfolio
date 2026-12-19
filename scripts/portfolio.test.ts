import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { randomBytes } from "node:crypto";
import { projects } from "../prisma/seed-data/projects";
import { builtInProject, bundledProjects, publicCatalog } from "../src/lib/data/project-catalog";
import { isCollageCover, portfolioImage } from "../src/lib/portfolio-images";

test("legacy production rows keep custom uploads and expose all bundled galleries", () => {
  const legacy = bundledProjects.filter(p => ["trenchless-today", "lmk-technologies", "nautisoftwash", "hinkley-aesthetics"].includes(p.slug))
    .map(p => ({
      ...p, slug: p.slug === "nautisoftwash" ? "nautisoft-wash" : p.slug,
      coverImage: p.slug === "trenchless-today" ? "/custom.jpg" : "/demo/cover.svg",
    }));
  const catalog = publicCatalog(legacy, []);
  assert.equal(catalog.length, 31);
  assert.equal(catalog.flatMap(p => p.images).length, 44);
  assert.equal(catalog.find(p => p.slug === "trenchless-today")?.coverImage, "/custom.jpg");
  assert.equal(catalog.find(p => p.slug === "nautisoft-wash")?.coverImage, "/projects/nautisoftwash.png");
  // Deleting a demo copy leaves the built-in version in its place.
  const remaining = publicCatalog(legacy.filter(p => p.slug !== "nautisoft-wash"), []);
  assert.equal(remaining.length, 31);
  assert.deepEqual(remaining.find(p => p.slug === "nautisoftwash"), builtInProject("nautisoft-wash"));
  assert.equal(builtInProject("my-own-project"), undefined);
  assert.ok(!publicCatalog([], ["better-career"]).some(p => p.slug === "better-career"));
  assert.equal(publicCatalog(bundledProjects, []).flatMap(p => p.images).length, 44);
  // Rows seeded with the old local gallery paths switch to the uploads instead of showing each picture twice.
  const seeded = bundledProjects.map(p => ({ ...p, images: p.images.map((image, i) => ({ ...image, url: `/case-studies/${p.slug}/${i}.webp` })) }));
  const migrated = publicCatalog(seeded, []).flatMap(p => p.images);
  assert.equal(migrated.length, 44);
  assert.ok(migrated.every(image => image.url.startsWith("https://ik.imagekit.io/")));
});
import { services } from "../prisma/seed-data/services";
import { siteSettings } from "../prisma/seed-data/settings";
import { projectSchema, serviceSchema, imagePath } from "../src/lib/validation/admin";
import { settingsSchema } from "../src/lib/settings/schema";
import { contactFormSchema } from "../src/lib/validation/contact";
import { signSessionToken, verifySessionToken } from "../src/lib/auth/token";

test("every project has a distinct route, a usable cover and valid admin fields", () => {
  assert.ok(projects.length >= 15);
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  for (const project of projects) {
    projectSchema.parse({ projectUrl: "", ...project });
    if (project.coverImage.startsWith("/")) {
      assert.ok(existsSync("public" + project.coverImage), project.slug);
    }
  }
});

test("settings, portrait, resume and service records are usable", () => {
  settingsSchema.parse(siteSettings);
  assert.ok(existsSync("public" + siteSettings.profile.avatar));
  assert.equal(readFileSync("public/abuhasan-cv.pdf").subarray(0, 5).toString(), "%PDF-");
  for (const service of services) serviceSchema.parse({ active: true, ...service });
});

test("contact form accepts optional links and rejects invalid details", () => {
  const form = { name: "Test User", email: "test@example.com", projectType: "Landing page", message: "A new course website." };
  for (const projectLink of ["", "https://example.com/project", undefined]) {
    contactFormSchema.parse({ ...form, projectLink });
  }
  for (const invalid of [{ message: "Hi" }, { email: "bad" }, { projectType: "" }, { projectLink: "javascript:void(0)" }]) {
    assert.equal(contactFormSchema.safeParse({ ...form, ...invalid }).success, false);
  }
});

test("image paths match the supported hosting options", () => {
  for (const src of ["/abuhasan.jpg", "https://ik.imagekit.io/user/x.jpg", "https://demo.public.blob.vercel-storage.com/a.png"]) {
    imagePath.parse(src);
  }
  for (const src of ["//example.com/a.png", "https://example.com/a.png", "data:text/plain,hello"]) {
    assert.equal(imagePath.safeParse(src).success, false);
  }
});

test("admin sessions validate only with the signing secret", async () => {
  const original = process.env.AUTH_SECRET;
  try {
    process.env.AUTH_SECRET = randomBytes(32).toString("hex");
    const payload = { sub: "test", name: "Test", email: "test@example.com" };
    const token = await signSessionToken(payload);
    assert.deepEqual(await verifySessionToken(token), payload);
    process.env.AUTH_SECRET = randomBytes(32).toString("hex");
    assert.equal(await verifySessionToken(token), null);
  } finally {
    if (original === undefined) delete process.env.AUTH_SECRET;
    else process.env.AUTH_SECRET = original;
  }
});

test("case studies include all 44 distinct screenshots in reading order", () => {
  const galleries = projects.filter(p => p.images.length);
  assert.equal(galleries.length, 22);
  assert.equal(new Set(galleries.map(p => p.coverImage)).size, 22);
  assert.ok(galleries.every(p => isCollageCover(p.coverImage)));
  const urls = new Set<string>();
  for (const project of galleries) {
    assert.equal(project.images.length, 2);
    project.images.forEach(image => {
      const file = image.url.split("/").pop() ?? "";
      assert.equal(image.url, portfolioImage(file));
      assert.ok(existsSync("portfolio-image/" + file), file);
      assert.ok(image.caption && image.alt.includes(project.client));
      urls.add(image.url);
    });
  }
  assert.equal(urls.size, 44);
});
