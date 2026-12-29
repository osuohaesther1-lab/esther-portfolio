import { timeline } from "@/lib/data";
import { GraduationCapIcon, MapPinIcon } from "./Icons";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <p className="label">03 / Experience</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,4.8vw,3.9rem)] tracking-[-0.025em]">
              A track record of shipping.
            </h2>
            <p className="mt-4 max-w-[19rem] text-[13px] leading-relaxed text-muted">
              Independent products, team contributions, and client design work, each taken from an idea to something
              people can use.
            </p>

            <div className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-paper-2/50 p-5">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-soft/70 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <GraduationCapIcon className="h-4 w-4" />
                  </span>
                  <p className="label text-[8.5px]">Education</p>
                </div>

                <p className="display mt-4 text-[1.45rem] leading-[1.12] tracking-[-0.01em] text-ink">
                  B.Sc. Computer Science
                </p>

                <div className="mt-4 flex items-start gap-2 border-t border-line pt-3.5">
                  <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <p className="text-[12.5px] font-medium leading-snug tracking-[-0.005em] text-ink-2">
                    Nnamdi Azikiwe University
                    <span className="mt-0.5 block text-[11.5px] font-normal text-muted">Awka, Nigeria</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {timeline.map((item) => (
                <div
                  key={item.role}
                  className="grid gap-3 border-b border-line py-6 sm:grid-cols-[104px_1fr] sm:gap-8"
                  data-reveal
                >
                  <div className="flex items-start gap-2 sm:block">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:mb-2 sm:mt-0 sm:block" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{item.period}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-ink">{item.role}</h3>
                      <span className="text-[11.5px] text-muted">{item.org}</span>
                    </div>
                    <p className="mt-2 max-w-[34rem] text-[13px] leading-[1.7] text-muted">{item.text}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink-2"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
