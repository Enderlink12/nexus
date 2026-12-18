import Link from "next/link";

const games = [
  {
    name: "Valorant",
    genre: "TACTICAL FPS",
    image: "/images/games/valorant.jpg",
    slug: "valorant",
    number: "01",
  },
  {
    name: "Counter-Strike 2",
    genre: "COMPETITIVE FPS",
    image: "/images/games/counter-strike-2.jpg",
    slug: "cs2",
    number: "02",
  },
  {
    name: "Fortnite",
    genre: "BATTLE ROYALE",
    image: "/images/games/fortnite.jpg",
    slug: "fortnite",
    number: "03",
  },
  {
    name: "Minecraft",
    genre: "SANDBOX",
    image: "/images/games/minecraft.jpg",
    slug: "minecraft",
    number: "04",
  },
];

const tools = [
  {
    number: "01",
    name: "PC performance",
    description:
      "See what your hardware can handle and understand where your system might be holding you back.",
    href: "/tools",
  },
  {
    number: "02",
    name: "Game settings",
    description:
      "Find graphics and competitive settings based on your actual hardware.",
    href: "/tools",
  },
  {
    number: "03",
    name: "PC builder",
    description:
      "Put together a build and check whether your components work together.",
    href: "/tools",
  },
  {
    number: "04",
    name: "Hardware finder",
    description:
      "Research components and compare the things that actually matter.",
    href: "/hardware",
  },
];

const hardwareCategories = [
  ["GPU", "Graphics cards"],
  ["CPU", "Processors"],
  ["DISPLAY", "Monitors"],
  ["PERIPHERALS", "Mice, keyboards & more"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0b0c0b] text-white selection:bg-lime-300 selection:text-black">

      {/* HERO */}
      <section className="relative mx-auto grid max-w-[1450px] gap-12 px-6 py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-12 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-16 h-72 w-72 rounded-full bg-lime-300/[0.08] blur-3xl lg:h-[420px] lg:w-[420px]"
        />

        <div className="relative">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,0.8)]" />
            <p className="text-xs font-bold tracking-[0.2em] text-neutral-200">
              GAMING · HARDWARE · PERFORMANCE
            </p>
          </div>

          <h1 className="max-w-3xl text-balance text-6xl font-bold leading-[0.98] tracking-[-0.07em] text-white sm:text-7xl lg:text-[92px]">
            Know your
            <br />
            setup.
            <br />
            <span className="font-normal italic text-lime-300">
              Play better.
            </span>
          </h1>

          <p className="mt-9 max-w-lg text-lg leading-8 text-neutral-200">
            The games you play, the hardware you use and the settings
            that make a difference. Find it all without opening
            fifteen different tabs.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#games"
              className="bg-lime-300 px-7 py-4 text-sm font-bold text-black transition hover:bg-white hover:shadow-[0_0_24px_rgba(190,242,100,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0b]"
            >
              Browse games ↗
            </a>

            <a
              href="#tools"
              className="border border-white/45 bg-white/[0.08] px-7 py-4 text-sm font-semibold text-white transition hover:border-lime-300 hover:bg-white/[0.14] hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              Explore tools
            </a>
          </div>

          <div className="mt-16 border-l-2 border-lime-300 pl-5">
            <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
              THE IDEA BEHIND NEXUS
            </p>
            <p className="mt-3 max-w-md text-sm leading-7 text-neutral-200">
              Less guessing about your setup. Better information
              about your games, equipment and the decisions you make.
            </p>
          </div>
        </div>

        {/* FEATURED GAME IMAGE */}
        <Link
          href="/games/valorant"
          className="group relative block min-h-[440px] overflow-hidden border border-white/25 bg-[#121510] transition duration-300 hover:border-lime-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 sm:min-h-[570px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
            style={{ backgroundImage: "url('/images/games/valorant.jpg')" }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#070807] via-[#070807]/60 to-[#070807]/20" />

          <div className="absolute left-7 top-7">
            <span className="inline-flex items-center gap-2 border border-white/40 bg-black/75 px-3 py-2 text-[11px] font-bold tracking-[0.2em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              GAME SPOTLIGHT
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-lime-300">
              COMPETITIVE GAMING
            </p>
            <h2 className="text-5xl font-bold tracking-[-0.05em] text-white sm:text-6xl">
              VALORANT
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-100">
              Game information, performance guidance and competitive settings.
            </p>
            <div className="mt-8 flex items-center justify-between border-t border-white/40 pt-5 text-sm font-semibold text-white transition group-hover:border-lime-300 group-hover:text-lime-300">
              <span>Explore the game</span>
              <span className="text-xl transition group-hover:translate-x-2">↗</span>
            </div>
          </div>
        </Link>
      </section>

      {/* GAME LIBRARY */}
      <section id="games" className="scroll-mt-24 border-y border-white/20 bg-[#111210]">
        <div className="mx-auto max-w-[1450px] px-6 py-20 lg:px-12">

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                  THE LIBRARY
                </p>
              </div>
              <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">
                What are you playing?
              </h2>
            </div>

            <Link
              href="/games"
              className="border-b border-lime-300 pb-2 text-sm font-bold text-lime-300 transition hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              All games ↗
            </Link>
          </div>

          <div className="mt-12 grid gap-px border border-white/20 bg-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className="group block bg-[#111210] p-5 transition duration-300 hover:bg-[#181b16] hover:ring-1 hover:ring-inset hover:ring-lime-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-300"
              >
                <div className="relative mb-6 h-56 overflow-hidden border border-white/15 bg-[#20221d]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${game.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute bottom-3 left-3 border border-white/25 bg-black/80 px-2.5 py-1 text-[11px] font-bold tracking-[0.16em] text-white backdrop-blur-sm">
                    {game.genre}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="mb-1.5 font-mono text-xs font-semibold tabular-nums text-lime-300">
                      {game.number}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-lime-300">
                      {game.name}
                    </h3>
                  </div>
                  <span className="text-lg text-neutral-200 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-300">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HARDWARE */}
      <section id="hardware" className="scroll-mt-24 mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                THE HARDWARE SIDE
              </p>
            </div>

            <h2 className="mt-5 text-balance text-5xl font-bold leading-[1.05] tracking-[-0.06em] text-white">
              Know what
              <br />
              you&apos;re buying.
            </h2>

            <p className="mt-7 max-w-md text-lg leading-8 text-neutral-200">
              Choosing PC parts shouldn&apos;t mean spending hours
              comparing specifications you don&apos;t understand.
              Research components, compare products and plan
              your next upgrade.
            </p>

            <Link
              href="/hardware"
              className="mt-9 inline-flex border-b border-lime-300 pb-3 text-sm font-bold text-lime-300 transition hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              Explore hardware ↗
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-px border border-white/20 bg-white/20">
            {hardwareCategories.map(([label, name]) => (
              <Link
                key={label}
                href="/hardware"
                className="group block bg-[#121412] p-7 transition duration-300 hover:bg-[#191d17] hover:ring-1 hover:ring-inset hover:ring-lime-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-300 sm:p-10"
              >
                <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                  {label}
                </p>
                <h3 className="mt-10 text-xl font-semibold tracking-tight text-white transition group-hover:text-lime-300 sm:text-2xl">
                  {name}
                </h3>
                <p className="mt-5 flex items-center gap-1.5 text-sm font-medium text-neutral-200 transition group-hover:text-lime-300">
                  <span>Explore products</span>
                  <span className="transition group-hover:translate-x-1">↗</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="scroll-mt-24 border-y border-white/20 bg-[#111210]">
        <div className="mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                  USEFUL THINGS
                </p>
              </div>
              <h2 className="mt-5 text-balance text-5xl font-bold tracking-[-0.06em] text-white">
                Tools, not fluff.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-neutral-200">
                Practical resources for understanding your
                hardware, improving your games and planning
                your next build.
              </p>
            </div>

            <div className="border-t border-white/25">
              {tools.map((tool) => (
                <Link
                  key={tool.number}
                  href={tool.href}
                  className="group grid gap-3 border-b border-white/25 py-7 transition duration-200 hover:border-lime-300/60 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-300 sm:grid-cols-[64px_1fr_1.1fr_32px] sm:items-center sm:px-4"
                >
                  <span className="font-mono text-xs font-bold tabular-nums text-lime-300">
                    {tool.number}
                  </span>
                  <h3 className="text-xl font-semibold text-white transition group-hover:text-lime-300">
                    {tool.name}
                  </h3>
                  <p className="text-sm leading-6 text-neutral-200">
                    {tool.description}
                  </p>
                  <span className="text-lg text-neutral-200 transition group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-lime-300">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / COMMUNITY */}
      <section id="about" className="scroll-mt-24 mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                WHY WE&apos;RE BUILDING THIS
              </p>
            </div>
            <h2 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-[-0.05em] text-white sm:text-5xl">
              Gaming has enough
              <br />
              scattered information.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-white">
              Game settings are on one website. Hardware
              specifications are on another. Build advice is
              somewhere else entirely.
            </p>

            <p className="mt-6 leading-8 text-neutral-200">
              Nexus is being built to bring these things together.
              We want players to understand their equipment,
              make informed choices and share what they&apos;ve learned.
              Whether you&apos;re putting together your first PC or
              trying to get more out of your current setup,
              the information should be easy to find.
            </p>

            <div className="mt-10 border-t border-white/20 pt-6">
              <p className="text-xs font-bold tracking-[0.2em] text-neutral-300">
                BUILT AROUND THE PEOPLE WHO PLAY
              </p>
              <Link
                href="/account"
                className="mt-5 inline-block border-b border-lime-300 pb-1.5 text-sm font-bold text-lime-300 transition hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              >
                Explore the account area ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/20 bg-[#070807]">
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-end lg:px-12">

          <div>
            <p className="text-3xl font-black tracking-[-0.08em] text-white">
              nexus<span className="text-lime-300">.</span>
            </p>
            <p className="mt-3 text-sm text-neutral-300">
              Gaming, hardware and everything in between.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-neutral-200">
            <Link href="/games" className="transition hover:text-lime-300">Games</Link>
            <Link href="/hardware" className="transition hover:text-lime-300">Hardware</Link>
            <Link href="/tools" className="transition hover:text-lime-300">Tools</Link>
            <Link href="/account" className="transition hover:text-lime-300">Account</Link>
          </div>

          <p className="text-xs font-medium text-neutral-300">© 2026 Nexus</p>
        </div>
      </footer>

    </main>
  );
}