import { About } from "@/components/about/about";
import { SkillsMarquee } from "@/components/about/skills-marquee";
import { Stats } from "@/components/about/stats";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { Why } from "@/components/about/why";
import { Blog } from "@/components/blog/blog";
import { Contact } from "@/components/contact/contact";
import { Expertise } from "@/components/expertise/expertise";
import { Faq } from "@/components/faq/faq";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/hero/hero";
import { CtaBanner } from "@/components/layout/cta-banner";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Navbar } from "@/components/navigation/navbar";
import { Transformation } from "@/components/portfolio/transformation";
import { Work } from "@/components/portfolio/work";
import { Process } from "@/components/process/process";
import { Services } from "@/components/services/services";
import { Testimonials } from "@/components/testimonials/testimonials";
import { getBlogCategories, getPublishedPosts } from "@/lib/data/posts";
import { getPublishedProjects } from "@/lib/data/projects";
import { getActiveServices } from "@/lib/data/services";
import { getFeaturedTestimonials } from "@/lib/data/testimonials";
import { getSiteSettings } from "@/lib/settings/get-settings";

export async function generateMetadata() {
  const { seo } = await getSiteSettings();
  const images = seo.ogImage && seo.ogImage !== "/og-default.png" ? [seo.ogImage] : ["/opengraph-image"];
  return {
    title: { absolute: seo.title }, description: seo.description, keywords: seo.keywords,
    alternates: { canonical: "/" },
    openGraph: { title: seo.title, description: seo.description, images, url: "/" },
    twitter: { card: "summary_large_image" as const, title: seo.title, description: seo.description, images },
  };
}

export default async function HomePage() {
  const [settings, services, projects, testimonials, posts, categories] = await Promise.all([
    getSiteSettings(),
    getActiveServices(),
    getPublishedProjects(),
    getFeaturedTestimonials(),
    getPublishedPosts(),
    getBlogCategories(),
  ]);

  const showBlog = posts.data.length > 0;
  const formEnabled = Boolean(process.env.DATABASE_URL) && !projects.error &&
    Boolean(process.env.TURNSTILE_SECRET_KEY) === Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground">
        Skip to content
      </a>
      <Navbar showBlog={showBlog} ctaLabel={settings.cta.navLabel} name={settings.profile.name} />
      <ScrollProgress />
      <main id="main" className="flex-1">
        <Hero hero={settings.hero} availability={settings.profile.availability} />
        <SkillsMarquee items={settings.about.focusAreas} />
        <About about={settings.about} profile={settings.profile} />
        <Stats stats={settings.stats} />
        <Services services={services.data} error={services.error} />
        <Expertise name={settings.profile.name} />
        <Work projects={projects.data} error={projects.error} />
        <Transformation />
        <Process />
        <Why />
        {testimonials.data.length > 0 && <Testimonials testimonials={testimonials.data} error={testimonials.error} />}
        {showBlog && <Blog number={testimonials.data.length > 0 ? "09" : "08"} posts={posts.data} categories={categories.data} error={posts.error || categories.error} />}
        <Faq number={String(8 + Number(testimonials.data.length > 0) + Number(showBlog)).padStart(2, "0")} />
        <CtaBanner cta={settings.cta} />
        <Contact formEnabled={formEnabled} contact={settings.contact} social={settings.social} profile={settings.profile} />
      </main>
      <Footer showBlog={showBlog} profile={settings.profile} social={settings.social} />
      <CustomCursor />
    </>
  );
}
