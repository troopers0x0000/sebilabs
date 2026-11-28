import { ArrowUpRight, Sparkles } from "lucide-react"

export function ComingSoon() {
  return (
    <main className="relative isolate flex min-h-screen overflow-hidden bg-[#0d1110] text-white" id="main-content">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-40 -top-44 size-[34rem] rounded-full bg-emerald-400/10 blur-[110px]" />
        <div className="absolute -bottom-60 -left-40 size-[38rem] rounded-full bg-amber-200/[0.07] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-7 sm:px-10 sm:py-9 lg:px-16">
        <header className="flex items-center justify-between">
          <a href="/" className="group inline-flex items-center gap-3" aria-label="Sebilabs home">
            <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] font-semibold tracking-tight text-emerald-200 transition-colors group-hover:bg-white/10">S</span>
            <span className="text-lg font-medium tracking-[-0.04em]">sebilabs</span>
          </a>
          <div className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/45 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.8)]" />
            Independent digital studio
          </div>
        </header>

        <section className="grid flex-1 items-center gap-16 py-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:py-16" aria-labelledby="coming-soon-title">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/15 bg-emerald-100/[0.06] px-4 py-2 text-sm text-emerald-100/90">
              <Sparkles className="size-4" aria-hidden="true" />
              <span>A new chapter is taking shape</span>
            </div>
            <h1 id="coming-soon-title" className="max-w-[12ch] text-6xl font-medium leading-[0.98] tracking-[-0.075em] text-white sm:text-7xl lg:text-[6.5rem]">
              Good things are <span className="text-emerald-200">in the works.</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-8 text-white/60 sm:text-xl sm:leading-9">
              Sebilabs is creating a more thoughtful way to build on the web. Our new home is nearly ready. Come back soon to see what we&apos;ve been working on.
            </p>
            <div className="mt-10 inline-flex items-center gap-3 text-sm font-medium text-white/80">
              <span className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                <ArrowUpRight className="size-4 text-emerald-200" aria-hidden="true" />
              </span>
              <span>Built with intention. Launching soon.</span>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[27rem]" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-full border border-white/[0.08]" />
            <div className="absolute inset-[20%] rounded-full border border-white/[0.11]" />
            <div className="absolute inset-[32%] rounded-full border border-white/[0.14]" />
            <div className="absolute inset-[12%] animate-[spin_42s_linear_infinite] rounded-full border border-dashed border-emerald-100/20" />
            <div className="absolute left-[13%] top-[28%] size-3 rounded-full bg-emerald-200 shadow-[0_0_24px_rgba(167,243,208,.75)]" />
            <div className="absolute right-[15%] top-[22%] size-2 rounded-full bg-amber-100/90 shadow-[0_0_20px_rgba(254,243,199,.6)]" />
            <div className="absolute bottom-[17%] right-[23%] size-2.5 rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,.5)]" />
            <div className="absolute inset-[23%] grid place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(167,243,208,.16),rgba(13,17,16,.88)_68%)] shadow-[0_0_100px_rgba(110,231,183,.08)]">
              <div className="flex size-28 items-center justify-center rounded-[2rem] border border-emerald-100/20 bg-white/[0.04] shadow-2xl backdrop-blur sm:size-32">
                <span className="bg-gradient-to-br from-white via-emerald-100 to-emerald-300 bg-clip-text text-7xl font-medium tracking-[-0.1em] text-transparent sm:text-8xl">S</span>
              </div>
            </div>
            <div className="absolute bottom-[10%] left-[7%] rounded-full border border-white/10 bg-[#111715]/80 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white/50 backdrop-blur">
              Made for what&apos;s next
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/[0.09] pt-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sebilabs</span>
          <span>Ideas deserve a better internet.</span>
        </footer>
      </div>
    </main>
  )
}
