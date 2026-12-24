const aboutLanguageBadges = [
  '<html>',
  '>>> py',
  '{ style }',
  'C++',
  'console.log()',
  'public class',
  '.ino',
  'cad',
  'kicad',
]

export const aboutPageData = {
  title: 'about',
  description: 'the longer version.',
  sections: [
    {
      title: 'hi',
      blocks: [
        {
          type: 'paragraph',
          text: "i'm sahil, a high schooler in georgia. i design circuit boards, build robots, make small games, and every so often get up on a stage and talk. almost everything i make ends up on github.",
        },
      ],
    },
    {
      title: 'robotics',
      blocks: [
        {
          type: 'paragraph',
          text: 'vex iq is how i got into engineering. in my second season my team qualified for the world championship, and we came home with the innovate award. getting to work next to teams from all over the world changed how i think about building things.',
        },
        {
          type: 'paragraph',
          text: "now i'm programming lead on my frc team. bigger robots, bigger teams, harder problems.",
        },
      ],
    },
    {
      title: 'hack club',
      blocks: [
        {
          type: 'paragraph',
          text: 'most of my projects started as hack club programs: hackpad, onekey, arcade, advent, hackcraft. it is where i learned to route a pcb, ship a game, and actually finish things instead of leaving them at 80%.',
        },
      ],
    },
    {
      title: 'speaking',
      blocks: [
        {
          type: 'paragraph',
          text: "i compete in fbla speaking events and the optimist oratorical contest. in fbla, i've placed 1st at state and 4th at nationals.",
        },
      ],
    },
    {
      title: 'everything else',
      blocks: [
        {
          type: 'paragraph',
          text: "chess, percussion, reading, writing, sketching, and photography. i also do olympiads like science olympiad and usaco, because i like problems that don't care how clever you think you are.",
        },
        { type: 'subheading', text: 'what i write in' },
        { type: 'badges', items: aboutLanguageBadges },
      ],
    },
    {
      title: "what's next",
      blocks: [
        {
          type: 'list',
          items: [
            'build something that makes a difference in the world',
            'contribute to my frc team and help them win states and qualify for worlds',
            'build a company around a real technical problem',
            'get into an ivy',
          ],
          className: 'feature-list',
        },
      ],
    },
  ],
}
