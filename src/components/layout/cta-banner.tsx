import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/animations/magnetic";
import { Parallax } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/settings/schema";

export function CtaBanner({ cta }: { cta: SiteSettings["cta"] }) {
  return (
    <div className="container-x pb-12 md:pb-16 lg:pb-20">
      <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-border/80 bg-primary px-7 py-12 text-primary-foreground md:px-14 md:py-16 shadow-[0_30px_90px_-20px_hsl(var(--accent)/0.3)] grain shine-on-hover">
        <Parallax strength={24} className="absolute -right-24 -top-24 size-[440px] rounded-full bg-accent/30 blur-[110px]" aria-hidden>
          {null}
        </Parallax>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.06)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary-foreground)/0.06)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden />
        {/* Floating decorative dots */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <span className="absolute top-[15%] left-[10%] size-1.5 rounded-full bg-accent/60 animate-[dot-float-1_6s_ease-in-out_infinite]" />
          <span className="absolute top-[25%] right-[15%] size-1 rounded-full bg-primary-foreground/30 animate-[dot-float-2_8s_ease-in-out_infinite_1s]" />
          <span className="absolute bottom-[20%] left-[25%] size-2 rounded-full bg-accent/40 animate-[dot-float-3_7s_ease-in-out_infinite_0.5s]" />
          <span className="absolute top-[60%] right-[30%] size-1.5 rounded-full bg-primary-foreground/20 animate-[dot-float-1_9s_ease-in-out_infinite_2s]" />
          <span className="absolute bottom-[35%] left-[60%] size-1 rounded-full bg-accent/50 animate-[dot-float-2_7s_ease-in-out_infinite_1.5s]" />
          <span className="absolute top-[40%] left-[45%] size-1.5 rounded-full bg-primary-foreground/15 animate-[dot-float-3_10s_ease-in-out_infinite_3s]" />
        </div>
        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <Reveal as="div" y={10} className="mb-5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-md">
                <span className="relative flex size-2 items-center justify-center">
                  <span className="radar-beacon size-1.5 rounded-full bg-accent" />
                </span>
                Available For Next Quarter
              </span>
            </Reveal>
            <TextReveal as="h2" text={cta.bannerHeadline} className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl" />
          </div>
          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:max-w-md lg:justify-self-end">
            {cta.bannerBody && (
              <Reveal as="p" delay={0.15} className="max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">
                {cta.bannerBody}
              </Reveal>
            )}
            <Reveal delay={0.25}>
              <Magnetic>
                <Button asChild size="lg" variant="accent" data-cursor="cta" className="breathe-glow font-semibold shadow-[0_4px_30px_hsl(var(--accent)/0.6)] hover:scale-105 transition-all">
                  <a href="#contact">
                    {cta.bannerButton}
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
                  </a>
                </Button>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
