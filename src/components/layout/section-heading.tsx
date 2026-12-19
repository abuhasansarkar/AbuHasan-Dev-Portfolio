import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  number?: string;
  title: string;
  description?: string;
  highlight?: string[];
  muted?: string[];
  /** Extra content for the right-hand column, e.g. carousel controls. */
  aside?: ReactNode;
  className?: string;
  as?: "h2" | "h3";
  id?: string;
};

/** Title on the left, description on the right from `lg` up; stacked below that. */
export function SectionHeading({ eyebrow, number, title, description, highlight, muted, aside, className, as = "h2", id }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {(eyebrow || number) && (
        <Reveal as="div" className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground" y={12}>
          {number && <span className="font-display text-accent">{number}</span>}
          {number && eyebrow && <span className="h-px w-6 bg-border" aria-hidden />}
          {eyebrow && <span>{eyebrow}</span>}
        </Reveal>
      )}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-x-12">
        <TextReveal
          id={id}
          as={as}
          text={title}
          highlight={highlight}
          muted={muted}
          className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:col-span-7"
        />
        {(description || aside) && (
          <div className="flex flex-col gap-5 lg:col-span-5 lg:w-full lg:max-w-md lg:justify-self-end">
            {description && (
              <Reveal as="p" delay={0.15} className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {description}
              </Reveal>
            )}
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
