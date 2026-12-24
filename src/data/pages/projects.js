// Single source of truth for every project shown on the site.
// Ordered roughly by how much went into them. `featured` items surface on the
// home page, `building` items show up under "building".
//
// Logged hours come from Hackatime and are matched by repo name, ignoring case
// and punctuation. If a project was also tracked under other names, list them
// in `hackatime`.
//
// Some demos open on the site instead of leaving it (see demoPath below):
//   `embed` makes a game playable at /play/<slug>. `upload` is the id in
//           itch.io's "Embed game" link; it changes if the build is re-uploaded
//           as a new file, so update it then.
//   `pcb`   lists KiCad files in the repo to show in the viewer at /pcb/<slug>.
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
  description:
    'boards, games, and tools i have shipped, plus a few still on the bench. most have something you can click on.',
}

const kicanvas = (path) =>
  `https://kicanvas.org/?repo=${encodeURIComponent(`https://github.com/sahildasari/${path}`)}`

export const projects = [
  // ---- hardware ----
  {
    slug: 'pokemon-hackpad',
    title: 'Pokemon Hackpad',
    category: 'hardware',
    featured: true,
    description:
      '5-key macropad with a rotary encoder and an oled. pcb in kicad, case in onshape, qmk firmware. built and working.',
    repoUrl: 'https://github.com/sahildasari/Pokemon-Hackpad',
    hackatime: ['Pokemon Hackpad Phantom'],
    link: 'https://sahildasari.github.io/Pokemon-Hackpad/',
    linkLabel: 'see it',
  },
  {
    slug: 'pokemon-devboard',
    title: 'Pokemon Devboard',
    category: 'hardware',
    description:
      'the arduino shape, but with an rp2040 inside. 16mb flash, usb-c, swd header, every gpio broken out.',
    repoUrl: 'https://github.com/sahildasari/Pokemon-Devboard',
    hackatime: ['The-Pikachu-Devboard'],
    link: kicanvas('Pokemon-Devboard/tree/main/PCB_DESIGN'),
    linkLabel: 'view pcb',
    pcb: ['PCB_DESIGN/pokemon_devboard.kicad_pcb', 'PCB_DESIGN/pokemon_devboard.kicad_sch'],
  },
  {
    slug: 'teeter',
    title: 'Teeter',
    category: 'hardware',
    building: true,
    description:
      'a palm-sized two wheeled robot that balances itself on my own rp2040 board, reading tilt from an imu and correcting with a tuned pid loop.',
    repoUrl: 'https://github.com/sahildasari/teeter',
  },
  {
    slug: 'polysense',
    title: 'PolySense',
    category: 'hardware',
    building: true,
    description: 'a devboard with sensors built right onto the board.',
    repoUrl: 'https://github.com/sahildasari/PolySense',
    link: kicanvas('PolySense'),
    linkLabel: 'view pcb',
    pcb: ['PolySense.kicad_pcb', 'PolySense.kicad_sch'],
  },
  {
    slug: 'nomad',
    title: 'Nomad',
    category: 'hardware',
    building: true,
    description:
      'an electric scooter with a hub motor in each wheel, driven independently, with regen braking tuned per motor. still in the planning and parts stage.',
    repoUrl: 'https://github.com/sahildasari/nomad',
  },
  {
    slug: 'keystone',
    title: 'Keystone',
    category: 'hardware',
    building: true,
    description:
      'a full mechanical keyboard on an rp2040 with cherry mx switches, an oled, and rgb. schematic is done, pcb routing is underway.',
    repoUrl: 'https://github.com/sahildasari/keystone',
    link: kicanvas('keystone'),
    linkLabel: 'view pcb',
    pcb: ['keystone.kicad_pcb', 'keystone.kicad_sch'],
  },
  {
    slug: 'the-flying-charizard',
    title: 'The Flying Charizard',
    category: 'hardware',
    featured: true,
    description:
      'flight controller on an stm32f722 with a bmp390 barometer, imu, sd card, and lipo charging. charizard art etched into the copper.',
    repoUrl: 'https://github.com/sahildasari/The-Flying-Charizard',
    link: kicanvas('The-Flying-Charizard/tree/main/hardware'),
    linkLabel: 'view pcb',
    pcb: ['hardware/The Flying Charizard.kicad_pcb', 'hardware/The Flying Charizard.kicad_sch'],
  },
  {
    slug: 'santa-card',
    title: 'Santa Card',
    category: 'hardware',
    description:
      'a christmas tree shaped hacker card for hack club advent. the candy cane fill comes out gold with an enig finish.',
    repoUrl: 'https://github.com/sahildasari/SantaCard',
    link: kicanvas('SantaCard'),
    linkLabel: 'view pcb',
    pcb: ['SantaCard.kicad_pcb', 'SantaCard.kicad_sch'],
  },
  {
    slug: 'dino-game',
    title: 'Dino Game',
    category: 'hardware',
    description:
      'the chrome dino game on an esp32, a 16x2 lcd, and one button. wired on a breadboard.',
    repoUrl: 'https://github.com/sahildasari/dino_game',
    link: 'https://cdn.hackclub.com/01a156c1-c090-7db8-8c1f-4b98d3bdbec0/dino%20game%20demo.mov',
    linkLabel: 'video',
  },
  {
    slug: 'poke-ornament',
    title: 'Poké Ornament',
    category: 'hardware',
    description:
      'a poké ball christmas ornament with 8 leds chasing around it, driven by a 555 timer and a 4017 counter. no microcontroller.',
    repoUrl: 'https://github.com/sahildasari/poke-ornament',
    link: kicanvas('poke-ornament'),
    linkLabel: 'view pcb',
    pcb: ['poke-ornament.kicad_pcb', 'poke-ornament.kicad_sch'],
  },
  {
    slug: 'pokemon-usb-hub',
    title: 'Pokemon USB Hub',
    category: 'hardware',
    description:
      'a great ball shaped usb hub. usb-c in, usb-a out, gerbers and pick-and-place ready to order.',
    repoUrl: 'https://github.com/sahildasari/Pokemon-USB-Hub',
  },
  {
    slug: 'retro-gas-pump',
    title: 'Retro Gas Pump',
    category: 'hardware',
    description: 'a little pcb shaped like an old gas pump. gerbers, bom, and schematic included.',
    repoUrl: 'https://github.com/sahildasari/retro-gas-pump',
  },
  {
    slug: 'engineering-cad',
    title: 'Science Olympiad CAD',
    category: 'hardware',
    description:
      'caster wheel and sign post assemblies modeled in onshape while practicing for the engineering cad event.',
    repoUrl: 'https://github.com/sahildasari/Test-1-2-Engineering-Cad',
    hackatime: ['caster wheel', 'Small Sign Post'],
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
      'chess in godot 4 with every rule in, from en passant to the fifty move rule. play the computer, a friend online with a room code, or someone next to you.',
    repoUrl: 'https://github.com/sahildasari/GodotChess',
    hackatime: ['chess king♟️👑', 'CursedChess', 'sahilchess'],
    embed: { upload: 21768161, width: 900, height: 900 },
    link: 'https://sahilchess.itch.io/godot-chess',
    linkLabel: 'play',
  },
  {
    slug: 'fruity-frenzy',
    title: 'Fruity Frenzy',
    category: 'games',
    description:
      'my first real game. a platformer through fruit levels with slimes patrolling and power-ups to grab.',
    repoUrl: 'https://github.com/sahildasari/Fruity-Frenzy',
    hackatime: ['awesome-game'],
    link: 'https://sahilchess.itch.io/fruity-frenzy',
    linkLabel: 'play',
    embed: { upload: 14419958, width: 1152, height: 648 },
  },
  {
    slug: 'santas-sleigh-ride',
    title: 'Santa’s Sleigh Ride',
    category: 'games',
    description:
      'flappy bird, but you are santa. mostly an excuse to learn tweens and canvas layers in godot.',
    repoUrl: 'https://github.com/sahildasari/santas-sleigh-ride',
    link: 'https://sahilchess.itch.io/santas-sleigh-ride',
    linkLabel: 'play',
    // Square: the game letterboxes itself inside itch.io's wider frame.
    embed: { upload: 21520369, width: 640, height: 640 },
  },
  {
    slug: 'whack-a-stelle',
    title: 'Whack-A-Stelle',
    category: 'games',
    description: 'whack-a-mole, except it is stelle popping up. one key to play, made for onekey.',
    repoUrl: 'https://github.com/sahildasari/WhackAStelle',
    hackatime: ['onekey project 1'],
    link: 'https://sahilchess.itch.io/whack-a-stelle',
    linkLabel: 'play',
    embed: { upload: 18417261, width: 1000, height: 1000 },
  },
  {
    slug: 'new-misc-items',
    title: 'New Misc Items',
    category: 'games',
    description:
      'a fabric mod for minecraft 1.21 that adds computers, phones, and a frankly unreasonable amount of curry. made for hackcraft.',
    repoUrl: 'https://github.com/sahildasari/hackcraft',
    hackatime: ['Hackcraft-Mod-1.21.X'],
    link: 'https://modrinth.com/mod/new-misc-items',
    linkLabel: 'modrinth',
  },

  // ---- web ----
  {
    slug: 'receipts',
    title: 'Receipts',
    category: 'web',
    description:
      'your group chat\'s year, itemized. drop in a whatsapp, instagram, groupme, or telegram export and see who yapped the most. runs entirely in your browser.',
    repoUrl: 'https://github.com/sahildasari/receipts',
    link: 'https://receipts-rust-three.vercel.app',
    linkLabel: 'try',
  },
  {
    slug: 'capitol-watch',
    title: 'Capitol Watch',
    category: 'web',
    description:
      'pick topics you care about and see which bills in congress touch them, in plain english. built in 24 hours for blind spot 2026.',
    repoUrl: 'https://github.com/sahildasari/legislative-watchdog',
  },
  {
    slug: 'pokemon-web-os',
    title: 'pokéOS',
    category: 'web',
    featured: true,
    description:
      'a pokémon desktop in the browser with draggable windows, a live clock, and a team tracker app. plain html, css, and js.',
    repoUrl: 'https://github.com/sahildasari/Pokemon-Web-OS',
    hackatime: ['Pokemon-Web-S'],
    link: 'https://sahildasari.github.io/Pokemon-Web-OS/',
    linkLabel: 'open',
  },
  {
    slug: 'hacklet',
    title: 'Hacklet',
    category: 'web',
    description:
      'a bookmarklet that turns any page into a season. every word becomes emoji and every image gets swapped.',
    repoUrl: 'https://github.com/sahildasari/hacklet',
    link: 'https://hacklet.hackclub.com/',
    linkLabel: 'try',
  },
  {
    slug: 'boba-bash',
    title: 'Boba Bash Brand Guide',
    category: 'web',
    description: 'the brand guide for boba bash, a hack club × boba drops meetup for teens.',
    repoUrl: 'https://github.com/sahildasari/boba-bash-brand',
    link: 'https://boba-bash-brand.vercel.app',
    linkLabel: 'open',
  },
  {
    slug: 'cps-test',
    title: 'CPS Test',
    category: 'web',
    description: 'see how fast you can click. tracks your stats over time.',
    repoUrl: 'https://github.com/sahildasari/cps-test',
    link: 'https://cps-test-rust.vercel.app/',
    linkLabel: 'try',
  },
  {
    slug: 'reaction-test',
    title: 'Reaction Test',
    category: 'web',
    description: 'wait for green, click, get your time in ms. click early and it counts against you.',
    repoUrl: 'https://github.com/sahildasari/reaction-test',
    link: 'https://sahildasari.github.io/reaction-test/',
    linkLabel: 'try',
  },

  // ---- tools ----
  {
    slug: 'locker',
    title: 'Locker',
    category: 'tools',
    description:
      'an agent-first ai ide. open a folder, chat with an ai that edits your code, and switch biomes (frc, godot, general) to give it the right tools. in beta.',
    repoUrl: 'https://github.com/sahildasari/locker',
    link: 'https://github.com/sahildasari/locker/releases',
    linkLabel: 'download',
  },
  {
    slug: 'mettle',
    title: 'Mettle',
    category: 'tools',
    description:
      'a time tracker for building with ai. it only counts the minutes you were stuck and working through it, not the easy stretches.',
    repoUrl: 'https://github.com/sahildasari/mettle',
  },
  {
    slug: 'gerber-online',
    title: 'Gerber Online',
    category: 'tools',
    description: 'drop in gerber files, get a link anyone can open to see the board. no kicad needed.',
    repoUrl: 'https://github.com/sahildasari/gerber-online',
  },
  {
    slug: 'pokemon-bot',
    title: 'Pokemon Bot',
    category: 'tools',
    description:
      'a slack bot with pokémon and berry facts. installed in the hack club slack, try /pb-help.',
    repoUrl: 'https://github.com/sahildasari/pokemon-bot',
  },
  {
    slug: 'sssantas-snake-slack-bot',
    title: 'Sssanta’s Snake',
    category: 'tools',
    description:
      'a christmas slack bot that hisses at you, counts down to christmas, and announces who slithers in and out of its channel.',
    repoUrl: 'https://github.com/sahildasari/sssantas-snake-slack-bot',
  },
  {
    slug: 'brainbytes',
    title: 'Brainbytes',
    category: 'tools',
    description:
      'a prototype for the step between what someone means and what gets said out loud. made for the new york academy of sciences.',
    repoUrl: 'https://github.com/sahildasari/brainbytes',
  },
  {
    slug: 'usaco-prep-tracker',
    title: 'USACO Prep Tracker',
    category: 'tools',
    description:
      'logs every usaco and codeforces problem i solve, then tells me which topics i keep needing help on.',
    repoUrl: 'https://github.com/sahildasari/USACO-Preparation-Tracker',
  },
]

// Where a project's demo opens on the site, or null if it opens elsewhere.
export function demoPath(project) {
  if (project.embed) return `/play/${project.slug}`
  if (project.pcb) return `/pcb/${project.slug}`
  return null
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured)
}

export function getBuildingProjects() {
  return projects.filter((project) => project.building)
}
