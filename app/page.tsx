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
    description: "See what your hardware can handle and understand where your system might be holding you back.",
    href: "/tools",
  },
  {
    number: "02",
    name: "Game settings",
    description: "Find graphics and competitive settings based on your actual hardware.",
    href: "/tools",
  },
  {
    number: "03",
    name: "PC builder",
    description: "Put together a build and check whether your components work together.",
    href: "/tools",
  },
  {
    number: "04",
    name: "Hardware finder",
    description: "Research components and compare the things that actually matter.",
    href: "/hardware",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0c0b] text-[#eeeeea] selection:bg-lime-300 selection:text-black">

      {/* HERO */}
      <section className="mx-auto grid max-w-[1450px] gap-12 px-6 py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-12 lg:py-28">

        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-lime-300" />
            <p className="text-xs font-semibold tracking-[0.2em] text-neutral-400">
              GAMING · HARDWARE · PERFORMANCE
            </p>
          </div>

          <h1 className="max-w-3xl text-6xl font-bold leading-[0.98] tracking-[-0.07em] sm:text-7xl lg:text-[92px]">
            Know your
            <br />
            setup.
            <br />
            <span className="font-normal italic text-lime-300">
              Play better.
            </span>
          </h1>

          <p className="mt-9 max-w-lg text-lg leading-8 text-neutral-400">
            The games you play, the hardware you use and the settings
            that make a difference. Find it all without opening
            fifteen different tabs.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#games"
              className="bg-lime-300 px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              Browse games ↗
            </a>

            <a
              href="#tools"
              className="border border-white/20 px-7 py-4 text-sm transition hover:border-white"
            >
              Explore tools
            </a>
          </div>

          <div className="mt-16 border-t border-white/10 pt-5">
            <p className="text-xs tracking-widest text-neutral-500">
              THE IDEA BEHIND NEXUS
            </p>
            <p className="mt-3 max-w-md text-sm leading-7 text-neutral-300">
              Less guessing about your setup. Better information
              about your games, equipment and the decisions you make.
            </p>
          </div>
        </div>

        {/* FEATURED GAME IMAGE */}
        <a
          href="/games/valorant"
          className="group relative min-h-[440px] overflow-hidden border border-white/10 bg-[#171a14] sm:min-h-[570px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
            style={{ backgroundImage: "url('/images/games/valorant.jpg')" }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />

          <div className="absolute left-7 top-7">
            <span className="border border-white/30 bg-black/40 px-3 py-2 text-[10px] font-bold tracking-[0.2em]">
              GAME SPOTLIGHT
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-lime-300">
              COMPETITIVE GAMING
            </p>
            <h2 className="text-5xl font-bold tracking-[-0.05em] sm:text-6xl">
              VALORANT
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-300">
              Game information, performance guidance and competitive settings.
            </p>
            <div className="mt-8 flex items-center justify-between border-t border-white/30 pt-5 text-sm">
              <span>Explore the game</span>
              <span className="text-xl transition group-hover:translate-x-2">↗</span>
            </div>
          </div>
        </a>
      </section>

      {/* GAME LIBRARY */}
      <section id="games" className="scroll-mt-24 border-y border-white/10 bg-[#111210]">
        <div className="mx-auto max-w-[1450px] px-6 py-20 lg:px-12">

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                THE LIBRARY
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
                What are you playing?
              </h2>
            </div>

            <a href="/games" className="border-b border-lime-300 pb-2 text-sm text-lime-300 transition hover:text-white">
              All games ↗
            </a>
          </div>

          <div className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => (
              <a
                key={game.slug}
                href={`/games/${game.slug}`}
                className="group border-t border-white/15 p-4 transition hover:bg-white/[0.035] sm:border-l sm:border-t-0"
              >
                <div className="relative mb-6 h-56 overflow-hidden bg-[#20221d]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${game.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold tracking-widest text-white">
                    {game.genre}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="mb-2 text-xs text-neutral-500">{game.number}</p>
                    <h3 className="text-xl font-semibold tracking-tight transition group-hover:text-lime-300">
                      {game.name}
                    </h3>
                  </div>
                  <span className="text-neutral-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-300">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HARDWARE */}
      <section id="hardware" className="scroll-mt-24 mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
              THE HARDWARE SIDE
            </p>

            <h2 className="mt-5 text-5xl font-bold leading-[1.05] tracking-[-0.06em]">
              Know what
              <br />
              you're buying.
            </h2>

            <p className="mt-7 max-w-md text-lg leading-8 text-neutral-400">
              Choosing PC parts shouldn't mean spending hours
              comparing specifications you don't understand.
              Research components, compare products and plan
              your next upgrade.
            </p>

            <a
              href="/hardware"
              className="mt-9 inline-flex border-b border-lime-300 pb-3 text-sm font-semibold text-lime-300 transition hover:text-white"
            >
              Explore hardware ↗
            </a>
          </div>

          <div className="grid grid-cols-2 border-l border-t border-white/15">
            {[
              ["GPU", "Graphics cards"],
              ["CPU", "Processors"],
              ["DISPLAY", "Monitors"],
              ["PERIPHERALS", "Mice, keyboards & more"],
            ].map(([label, name]) => (
              <a
                key={label}
                href="/hardware"
                className="border-b border-r border-white/15 p-7 transition hover:bg-white/[0.04] sm:p-10"
              >
                <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                  {label}
                </p>
                <h3 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl">
                  {name}
                </h3>
                <p className="mt-5 text-sm text-neutral-500">Explore products ↗</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="scroll-mt-24 border-y border-white/10 bg-[#111210]">
        <div className="mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
                USEFUL THINGS
              </p>
              <h2 className="mt-5 text-5xl font-bold tracking-[-0.06em]">
                Tools, not fluff.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-neutral-400">
                Practical resources for understanding your
                hardware, improving your games and planning
                your next build.
              </p>
            </div>

            <div className="border-t border-white/15">
              {tools.map((tool) => (
                <a
                  key={tool.number}
                  href={tool.href}
                  className="group grid gap-3 border-b border-white/15 py-7 transition hover:bg-white/[0.025] sm:grid-cols-[60px_1fr_1fr_30px] sm:items-center sm:px-4"
                >
                  <span className="text-xs text-neutral-500">{tool.number}</span>
                  <h3 className="text-xl font-semibold transition group-hover:text-lime-300">
                    {tool.name}
                  </h3>
                  <p className="text-sm leading-6 text-neutral-500">
                    {tool.description}
                  </p>
                  <span className="text-lg text-neutral-500 transition group-hover:translate-x-1 group-hover:text-lime-300">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / COMMUNITY */}
      <section id="about" className="scroll-mt-24 mx-auto max-w-[1450px] px-6 py-24 lg:px-12">

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-lime-300">
              WHY WE'RE BUILDING THIS
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-[-0.05em] sm:text-5xl">
              Gaming has enough
              <br />
              scattered information.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-neutral-300">
              Game settings are on one website. Hardware
              specifications are on another. Build advice is
              somewhere else entirely.
            </p>

            <p className="mt-6 leading-8 text-neutral-500">
              Nexus is being built to bring these things together.
              We want players to understand their equipment,
              make informed choices and share what they've learned.
              Whether you're putting together your first PC or
              trying to get more out of your current setup,
              the information should be easy to find.
            </p>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs font-bold tracking-widest text-neutral-500">
                BUILT AROUND THE PEOPLE WHO PLAY
              </p>
              <a href="/account" className="mt-5 inline-block text-sm text-lime-300 transition hover:text-white">
                Explore the account area ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#070807]">
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-end lg:px-12">

          <div>
            <p className="text-3xl font-black tracking-[-0.08em]">
              nexus<span className="text-lime-300">.</span>
            </p>
            <p className="mt-3 text-sm text-neutral-500">
              Gaming, hardware and everything in between.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-neutral-500">
            <a href="/games" className="hover:text-lime-300">Games</a>
            <a href="/hardware" className="hover:text-lime-300">Hardware</a>
            <a href="/tools" className="hover:text-lime-300">Tools</a>
            <a href="/account" className="hover:text-lime-300">Account</a>
          </div>

          <p className="text-xs text-neutral-600">© 2026 Nexus</p>
        </div>
      </footer>

    </main>
  );
}