import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/motion/Reveal";
import WhatsAppQuickLink from "@/components/layout/WhatsAppQuickLink";
import { getCourseBySlug } from "@/lib/data/courses";
import { fdeLaunch } from "@/lib/data/fde";
import { formatInr } from "@/lib/utils";

export default function FDESpotlight() {
  const programmes = fdeLaunch.courseSlugs
    .map((slug) => getCourseBySlug(slug))
    .filter((c) => c !== undefined);
  if (!programmes.length) return null;

  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 10%, rgba(245, 158, 11, 0.22), rgba(245, 158, 11, 0) 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-4 py-1.5 text-xs font-semibold text-amber-400 sm:text-sm">
              <Rocket className="h-4 w-4" />
              {fdeLaunch.eyebrow}
            </div>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
              {fdeLaunch.headingLead}{" "}
              <span className="text-gradient-amber">{fdeLaunch.headingAccent}</span>
            </h2>
            <p className="mt-4 text-white/70">{fdeLaunch.intro}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {programmes.map((course, i) => (
            <Reveal key={course.slug} delay={0.1 + i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {course.badge ? (
                    <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-navy-950">
                      {course.badge}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-heading text-2xl font-extrabold">{course.shortName}</h3>
                <p className="mt-2 text-sm text-white/70">{course.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/80 sm:text-sm">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-amber-400" /> {course.duration}
                  </span>
                  {course.schedule ? (
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4 text-amber-400" /> {course.schedule.split(" · ").slice(0, 2).join(" · ")}
                    </span>
                  ) : null}
                </div>

                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {(course.idealFor ?? course.highlights).slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                      {point}
                    </li>
                  ))}
                </ul>

                {course.feeDisplay ? (
                  <div className="mt-6 flex flex-wrap items-end justify-between gap-3 rounded-xl bg-white p-4 text-navy-900">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Programme Fee</p>
                      <p className="mt-0.5 text-sm font-bold text-green-700">
                        Introductory: {formatInr(course.feeDisplay.introductory)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground line-through">{formatInr(course.feeDisplay.original)}</p>
                      <p className="font-heading text-2xl font-extrabold">{formatInr(course.feeDisplay.current)}</p>
                    </div>
                  </div>
                ) : null}

                <div className="mt-6 flex flex-col gap-3 sm:mt-auto sm:flex-row sm:pt-6">
                  <Button asChild size="lg" className="bg-amber-500 text-navy-950 hover:bg-amber-400">
                    <Link href={`/courses/${course.slug}#enquire`}>
                      Enquire Now <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href={`/courses/${course.slug}`}>View Curriculum</Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Link
              href={fdeLaunch.guideHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              {fdeLaunch.guideLabel} <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="hidden text-white/30 sm:inline">·</span>
            <WhatsAppQuickLink
              message={fdeLaunch.whatsappMessage}
              className="h-10 gap-2 px-5 text-sm font-semibold"
              iconClassName="h-4 w-4"
              label="Ask about FDE on WhatsApp"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
