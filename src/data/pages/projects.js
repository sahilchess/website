// Single source of truth for every project shown on the site.
// Ordered roughly by how much went into them. `featured` items surface on the
// home page, `building` items show up under "building".
//
// Every project should either have a live thing to look at (`link`) or a repo
// that actually documents the build. If a demo goes down, drop the `link` or
// pull the project.
export const projectCategories = [
  { label: 'All', key: 'all' },
  { label: 'Hardware', key: 'hardware' },
  { label: 'Games', key: 'games' },
  { label: 'Web', key: 'web' },
  { label: 'Tools', key: 'tools' },
]

export const projectsPageData = {
  title: 'projects',
  description: 'boards, games, and tools i have actually shipped. most have something you can click on.',
}

const kicanvas = (path) =>
  `https://kicanvas.org/?repo=${encodeURIComponent(`https://github.com/sahilchess/${path}`)}`

export const projects = [
  // ---- hardware ----
  {
    slug: 'nomad',
    title: 'Nomad',
    category: 'hardware',
    building: true,
    description:
      'an electric scooter with a hub motor in each wheel, driven independently, with regen braking tuned per motor. still in the planning and parts stage.',
    repoUrl: 'https://github.com/sahilchess/nomad',
  },
  {
    slug: 'keystone',
    title: 'Keystone',
    category: 'hardware',
    building: true,
    description:
      'a full mechanical keyboard on an rp2040 with cherry mx switches, an oled, and rgb. schematic is done, pcb routing is underway.',
    repoUrl: 'https://github.com/sahilchess/keystone',
    link: kicanvas('keystone'),
    linkLabel: 'view pcb',
  },
  {
    slug: 'pokemon-hackpad',
    title: 'Pokemon Hackpad',
    category: 'hardware',
    featured: true,
    description:
      '5-key macropad with a rotary encoder and an oled. pcb in kicad, case in onshape, qmk firmware. built and working.',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Hackpad',
    link: 'https://sahilchess.github.io/Pokemon-Hackpad/',
    linkLabel: 'see it',
  },
  {
    slug: 'the-flying-charizard',
    title: 'The Flying Charizard',
    category: 'hardware',
    featured: true,
    description:
      'flight controller on an stm32f722 with a bmp390 barometer, imu, sd card, and lipo charging. charizard art etched into the copper.',
    repoUrl: 'https://github.com/sahilchess/The-Flying-Charizard',
    link: kicanvas('The-Flying-Charizard/tree/main/hardware'),
    linkLabel: 'view pcb',
  },
  {
    slug: 'pokemon-devboard',
    title: 'Pokemon Devboard',
    category: 'hardware',
    description:
      'the arduino shape, but with an rp2040 inside. 16mb flash, usb-c, swd header, every gpio broken out.',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Devboard',
    link: kicanvas('Pokemon-Devboard/tree/main/PCB_DESIGN'),
    linkLabel: 'view pcb',
  },
  {
    slug: 'santa-card',
    title: 'Santa Card',
    category: 'hardware',
    description:
      'a christmas tree shaped hacker card for hack club advent. the candy cane fill comes out gold with an enig finish.',
    repoUrl: 'https://github.com/sahilchess/SantaCard',
    link: kicanvas('SantaCard'),
    linkLabel: 'view pcb',
  },
  {
    slug: 'dino-game',
    title: 'Dino Game',
    category: 'hardware',
    description:
      'the chrome dino game on an esp32, a 16x2 lcd, and one button. wired on a breadboard.',
    repoUrl: 'https://github.com/sahilchess/dino_game',
    link: 'https://cdn.hackclub.com/01a156c1-c090-7db8-8c1f-4b98d3bdbec0/dino%20game%20demo.mov',
    linkLabel: 'video',
  },
  {
    slug: 'pokemon-usb-hub',
    title: 'Pokemon USB Hub',
    category: 'hardware',
    description:
      'a great ball shaped usb hub. usb-c in, usb-a out, gerbers and pick-and-place ready to order.',
    repoUrl: 'https://github.com/sahilchess/Pokemon-USB-Hub',
  },
  {
    slug: 'retro-gas-pump',
    title: 'Retro Gas Pump',
    category: 'hardware',
    description: 'a little pcb shaped like an old gas pump. gerbers, bom, and schematic included.',
    repoUrl: 'https://github.com/sahilchess/retro-gas-pump',
  },
  {
    slug: 'engineering-cad',
    title: 'Science Olympiad CAD',
    category: 'hardware',
    description:
      'caster wheel and sign post assemblies modeled in onshape while practicing for the engineering cad event.',
    repoUrl: 'https://github.com/sahilchess/Test-1-2-Engineering-Cad',
    link: 'https://cad.onshape.com/documents/15546124fb0415551d507463/w/7b8547bb61835b9a8b5694c2/e/f76a422f916789b7afd08901',
    linkLabel: 'onshape',
  },

  // ---- games ----
  {
    slug: 'godotchess',
    title: 'Godot Chess',
    category: 'games',
    featured: true,
    description:
      'chess with every rule in: castling, en passant, promotion, threefold repetition, the fifty move rule. godot 4.',
    repoUrl: 'https://github.com/sahilchess/GodotChess',
    link: 'https://sahilchess.itch.io/godot-chess',
    linkLabel: 'play',
  },
  {
    slug: 'fruity-frenzy',
    title: 'Fruity Frenzy',
    category: 'games',
    description:
      'my first real game. a platformer through fruit levels with slimes patrolling and power-ups to grab.',
    repoUrl: 'https://github.com/sahilchess/Fruity-Frenzy',
    link: 'https://sahilchess.itch.io/fruity-frenzy',
    linkLabel: 'play',
  },
  {
    slug: 'santas-sleigh-ride',
    title: 'Santa’s Sleigh Ride',
    category: 'games',
    description:
      'flappy bird, but you are santa. mostly an excuse to learn tweens and canvas layers in godot.',
    repoUrl: 'https://github.com/sahilchess/santas-sleigh-ride',
    link: 'https://sahilchess.itch.io/santas-sleigh-ride',
    linkLabel: 'play',
  },
  {
    slug: 'whack-a-stelle',
    title: 'Whack-A-Stelle',
    category: 'games',
    description: 'whack-a-mole, except it is stelle popping up. one key to play, made for onekey.',
    repoUrl: 'https://github.com/sahilchess/WhackAStelle',
    link: 'https://sahilchess.itch.io/whack-a-stelle',
    linkLabel: 'play',
  },
  {
    slug: 'new-misc-items',
    title: 'New Misc Items',
    category: 'games',
    description:
      'a fabric mod for minecraft 1.21 that adds computers, phones, and a frankly unreasonable amount of curry. made for hackcraft.',
    repoUrl: 'https://github.com/sahilchess/hackcraft',
    link: 'https://modrinth.com/mod/new-misc-items',
    linkLabel: 'modrinth',
  },

  // ---- web ----
  {
    slug: 'pokemon-web-os',
    title: 'pokéOS',
    category: 'web',
    featured: true,
    description:
      'a pokémon desktop in the browser with draggable windows, a live clock, and a team tracker app. plain html, css, and js.',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Web-OS',
    link: 'https://sahilchess.github.io/Pokemon-Web-OS/',
    linkLabel: 'open',
  },
  {
    slug: 'hacklet',
    title: 'Hacklet',
    category: 'web',
    description:
      'a bookmarklet that turns any page into a season. every word becomes emoji and every image gets swapped.',
    repoUrl: 'https://github.com/sahilchess/hacklet',
    link: 'https://hacklet.hackclub.com/',
    linkLabel: 'try',
  },
  {
    slug: 'boba-bash',
    title: 'Boba Bash Brand Guide',
    category: 'web',
    description: 'the brand guide for boba bash, a hack club × boba drops meetup for teens.',
    repoUrl: 'https://github.com/sahilchess/boba-bash-brand',
    link: 'https://boba-bash-brand.vercel.app',
    linkLabel: 'open',
  },
  {
    slug: 'cps-test',
    title: 'CPS Test',
    category: 'web',
    description: 'see how fast you can click. tracks your stats over time.',
    repoUrl: 'https://github.com/sahilchess/cps-test',
    link: 'https://cps-test-rust.vercel.app/',
    linkLabel: 'try',
  },
  {
    slug: 'reaction-test',
    title: 'Reaction Test',
    category: 'web',
    description: 'wait for green, click, get your time in ms. click early and it counts against you.',
    repoUrl: 'https://github.com/sahilchess/reaction-test',
    link: 'https://sahilchess.github.io/reaction-test/',
    linkLabel: 'try',
  },

  // ---- tools ----
  {
    slug: 'mettle',
    title: 'Mettle',
    category: 'tools',
    description:
      'a time tracker for building with ai. it only counts the minutes you were stuck and working through it, not the easy stretches.',
    repoUrl: 'https://github.com/sahilchess/mettle',
  },
  {
    slug: 'gerber-online',
    title: 'Gerber Online',
    category: 'tools',
    description: 'drop in gerber files, get a link anyone can open to see the board. no kicad needed.',
    repoUrl: 'https://github.com/sahilchess/gerber-online',
  },
  {
    slug: 'pokemon-bot',
    title: 'Pokemon Bot',
    category: 'tools',
    description:
      'a slack bot with pokémon and berry facts. installed in the hack club slack, try /pb-help.',
    repoUrl: 'https://github.com/sahilchess/pokemon-bot',
  },
  {
    slug: 'brainbytes',
    title: 'Brainbytes',
    category: 'tools',
    description:
      'a prototype for the step between what someone means and what gets said out loud. made for the new york academy of sciences.',
    repoUrl: 'https://github.com/sahilchess/brainbytes',
  },
  {
    slug: 'usaco-prep-tracker',
    title: 'USACO Prep Tracker',
    category: 'tools',
    description:
      'logs every usaco and codeforces problem i solve, then tells me which topics i keep needing help on.',
    repoUrl: 'https://github.com/sahilchess/USACO-Preparation-Tracker',
  },
]

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured)
}

export function getBuildingProjects() {
  return projects.filter((project) => project.building)
}
