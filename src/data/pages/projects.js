// Single source of truth for every project shown on the site.
// Ordered most to least technical. `featured` items surface on the home page.
export const projectCategories = [
  { label: 'All', key: 'all' },
  { label: 'Hardware', key: 'hardware' },
  { label: 'Game Dev', key: 'games' },
  { label: 'Web', key: 'web' },
  { label: 'Experiments', key: 'experiments' },
]

export const projectsPageData = {
  title: 'projects',
  description: 'everything i have built, sorted by what it is.',
}

export const projects = [
  // ---- hardware ----
  {
    slug: 'nomad',
    title: 'Nomad',
    category: 'hardware',
    featured: true,
    building: true,
    description:
      'a custom dual motor electric scooter with a motor in each wheel and tuned regenerative braking for each motor',
    repoUrl: 'https://github.com/sahilchess/nomad',
  },
  {
    slug: 'keystone',
    title: 'Keystone',
    category: 'hardware',
    featured: true,
    building: true,
    description:
      'a custom mechanical keyboard with cherry mx switches, an rp2040, oled screen, and rgb',
    repoUrl: 'https://github.com/sahilchess/keystone',
  },
  {
    slug: 'the-flying-charizard',
    title: 'The Flying Charizard',
    category: 'hardware',
    description:
      'a custom stm32-based flight controller PCB with charizard artwork etched into the board layers',
    repoUrl: 'https://github.com/sahilchess/The-Flying-Charizard',
  },
  {
    slug: 'pokemon-devboard',
    title: 'Pokemon Devboard',
    category: 'hardware',
    description: 'a pokemon-themed rp2040 dev board designed in KiCad',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Devboard',
  },
  {
    slug: 'polysense',
    title: 'PolySense',
    category: 'hardware',
    description: 'a devboard packed with sensors, currently in design review',
    repoUrl: 'https://github.com/sahilchess/PolySense',
  },
  {
    slug: 'pokemon-usb-hub',
    title: 'Pokemon USB Hub',
    category: 'hardware',
    description:
      'a great ball-shaped USB hub PCB with USB-C in and multiple USB-A ports out',
    repoUrl: 'https://github.com/sahilchess/Pokemon-USB-Hub',
  },
  {
    slug: 'usb-hub-1-0',
    title: 'USB Hub 1.0',
    category: 'hardware',
    description: 'my first USB hub board, rebuilt from scratch because it was so fun',
    repoUrl: 'https://github.com/sahilchess/USB-HUB-1.0',
  },
  {
    slug: 'pokemon-hackpad',
    title: 'Pokemon Hackpad',
    category: 'hardware',
    featured: true,
    description:
      'a 5-key macropad with a rotary encoder and SK6812 mini RGB LEDs, running KMK firmware',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Hackpad',
  },
  {
    slug: 'retro-gas-pump',
    title: 'Retro Gas Pump',
    category: 'hardware',
    description:
      'a retro gas pump themed PCB. gerbers, BOM, and schematic all in the repo',
    repoUrl: 'https://github.com/sahilchess/retro-gas-pump',
  },
  {
    slug: 'engineering-cad',
    title: 'Engineering CAD Practice',
    category: 'hardware',
    description: 'caster wheel and sign post cad models with onshape and thingiverse links',
    repoUrl: 'https://github.com/sahilchess/Test-1-2-Engineering-Cad',
  },

  // ---- game dev ----
  {
    slug: 'godotchess',
    title: 'Godot Chess',
    category: 'games',
    description: 'a chess game built with Godot',
    repoUrl: 'https://github.com/sahilchess/GodotChess',
  },
  {
    slug: 'hackcraft',
    title: 'Hackcraft',
    category: 'games',
    description: 'a minecraft-style voxel game written in Java',
    repoUrl: 'https://github.com/sahilchess/hackcraft',
  },
  {
    slug: 'dino-game',
    title: 'Dino Game',
    category: 'games',
    description: 'a chrome-dino-style endless runner in C++',
    repoUrl: 'https://github.com/sahilchess/dino_game',
  },
  {
    slug: 'whack-a-stelle',
    title: 'Whack-A-Stelle',
    category: 'games',
    description:
      'a whack-a-mole game where you whack THE STELLE instead, made for onekey',
    repoUrl: 'https://github.com/sahilchess/WhackAStelle',
  },
  {
    slug: 'flappybird',
    title: 'Flappy Bird',
    category: 'games',
    description: 'a flappy bird clone built in Godot',
    repoUrl: 'https://github.com/sahilchess/FlappyBird',
  },
  {
    slug: 'santas-sleigh-ride',
    title: 'Santa’s Sleigh Ride',
    category: 'games',
    description: 'a festive Godot game',
    repoUrl: 'https://github.com/sahilchess/santas-sleigh-ride',
  },
  {
    slug: 'fruity-frenzy',
    title: 'Fruity Frenzy',
    category: 'games',
    description:
      'my first game dev project: a platformer where you bounce through orchard zones collecting fruit while slimes patrol the platforms',
    repoUrl: 'https://github.com/sahilchess/Fruity-Frenzy',
  },

  // ---- web ----
  {
    slug: 'mettle',
    title: 'Mettle',
    category: 'web',
    featured: true,
    description: 'an ai-powered time tracking tool, written in TypeScript',
    repoUrl: 'https://github.com/sahilchess/mettle',
  },
  {
    slug: 'story-generator',
    title: 'Story Generator',
    category: 'web',
    featured: true,
    description:
      'a choose-your-own-adventure engine where every story is generated live and your choices change what happens next',
    repoUrl: 'https://github.com/sahilchess/story-generator',
    link: 'https://story-generator.sahild.hackclub.app',
    linkLabel: 'play',
  },
  {
    slug: 'gerber-online',
    title: 'Gerber Online',
    category: 'web',
    description:
      'upload gerber files, get a public link, and view the board in the browser, no installs needed',
    repoUrl: 'https://github.com/sahilchess/gerber-online',
  },
  {
    slug: 'pokemon-web-os',
    title: 'Pokemon Web OS',
    category: 'web',
    featured: true,
    description:
      'a pokémon-themed web desktop OS built with vanilla html, css, and js, made for stardance',
    repoUrl: 'https://github.com/sahilchess/Pokemon-Web-OS',
  },
  {
    slug: 'road-to-1100',
    title: 'Road to 1100',
    category: 'web',
    description:
      'a living journal of my quest to hit 1100 on chess.com: every game logged and reflected on',
    repoUrl: 'https://github.com/sahilchess/road-to-1100',
  },
  {
    slug: 'boba-bash',
    title: 'Boba Bash',
    category: 'web',
    description:
      'brand site for an in-person teen boba meetup platform, hack club × boba drops',
    repoUrl: 'https://github.com/sahilchess/boba-bash-brand',
  },
  {
    slug: 'website',
    title: 'This Website',
    category: 'web',
    description:
      'the site you are looking at right now: react, vite, client-side routing, and entirely too many revisions',
    repoUrl: 'https://github.com/sahilchess/website',
  },

  // ---- experiments ----
  {
    slug: 'pokemon-bot',
    title: 'Pokemon Bot',
    category: 'experiments',
    description: 'my first slack bot, designed around pokemon',
    repoUrl: 'https://github.com/sahilchess/pokemon-bot',
  },
  {
    slug: 'broadcaster',
    title: 'Broadcaster',
    category: 'experiments',
    description: 'posts community announcements after head review',
    repoUrl: 'https://github.com/sahilchess/broadcaster',
  },
  {
    slug: 'everyday-app-os',
    title: 'Everyday App OS',
    category: 'experiments',
    description:
      'a collection of small everyday utilities: dice roller, roman numeral converter, stock checker',
    repoUrl: 'https://github.com/sahilchess/Everyday-App-OS',
  },
  {
    slug: 'usaco-prep-tracker',
    title: 'USACO Prep Tracker',
    category: 'experiments',
    description:
      'a lightweight cli tracker for logging usaco and codeforces practice problems and reviewing progress',
    repoUrl: 'https://github.com/sahilchess/USACO-Preparation-Tracker',
  },
  {
    slug: 'arcade',
    title: 'Arcade',
    category: 'experiments',
    description: 'all my code from the hack club summer program "arcade"',
    repoUrl: 'https://github.com/sahilchess/arcade',
  },
  {
    slug: 'hacklet',
    title: 'Hacklet',
    category: 'experiments',
    description:
      'a seasonal page-chaos bookmarklet for hack club. run it and the whole page changes seasons',
    repoUrl: 'https://github.com/sahilchess/hacklet',
    link: 'https://hacklet.hackclub.com/',
    linkLabel: 'try',
  },
  {
    slug: 'brainbytes',
    title: 'Brainbytes',
    category: 'experiments',
    description:
      'a browser prototype exploring the space between an inferred intent and spoken words: signal in, speech out. built for the new york academy of sciences',
    repoUrl: 'https://github.com/sahilchess/brainbytes',
  },
  {
    slug: 'cps-test',
    title: 'CPS Test',
    category: 'experiments',
    description: 'a clicks-per-second tester in the browser',
    repoUrl: 'https://github.com/sahilchess/cps-test',
  },
  {
    slug: 'reaction-test',
    title: 'Reaction Test',
    category: 'experiments',
    description: 'a reaction time tester in the browser',
    repoUrl: 'https://github.com/sahilchess/reaction-test',
  },
  {
    slug: 'python-calculator',
    title: 'Python Calculator',
    category: 'experiments',
    description: 'a command-line calculator, my first python project',
    repoUrl: 'https://github.com/sahilchess/python-calculator',
  },
  {
    slug: 'java-calculator-app',
    title: 'Java Calculator App',
    category: 'experiments',
    description: 'a command-line calculator built in Java for practicing fundamentals',
    repoUrl: 'https://github.com/sahilchess/Java-Calculator-App',
  },
  {
    slug: 'ts-calculator',
    title: 'TS Calculator',
    category: 'experiments',
    description: 'a calculator written in TypeScript',
    repoUrl: 'https://github.com/sahilchess/TS-Calculator',
  },
  {
    slug: 'codedex-checkpoint',
    title: 'Codedex Checkpoint',
    category: 'experiments',
    description: 'an area calculator cli app, a checkpoint project from codedex',
    repoUrl: 'https://github.com/sahilchess/Codedex-checkpoint-project',
  },
]

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured)
}

export function getBuildingProjects() {
  return projects.filter((project) => project.building)
}
