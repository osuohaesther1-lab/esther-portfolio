import { GraduationCapIcon, MapPinIcon } from "./Icons";

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-10 md:py-12">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div
          className="relative overflow-hidden rounded-2xl border border-line bg-paper-2/50 p-5 md:p-7"
          data-reveal
        >
          <div
            className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-accent-soft/70 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <GraduationCapIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="label text-[8.5px]">01 / Education</p>
                <p className="display mt-2 text-[clamp(1.7rem,3.2vw,2.35rem)] leading-[1.05] tracking-[-0.015em] text-ink">
                  B.Sc. Computer Science
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 border-t border-line pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="text-[13px] font-medium leading-snug tracking-[-0.005em] text-ink-2">
                Nnamdi Azikiwe University
                <span className="mt-1 block text-[12px] font-normal text-muted">Awka, Nigeria</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
