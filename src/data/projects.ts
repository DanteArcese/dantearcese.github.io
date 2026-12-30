import type { ImageMetadata } from 'astro';
import ghost from '../assets/ghost-football.jpg';
import grit from '../assets/gritmark-workout.png';

export interface Project {
  id: string;
  name: string;
  kind: string;
  line: string;
  body: string[];
  links: { label: string; href: string }[];
  image?: { src: ImageMetadata; alt: string };
}

export const projects: Project[] = [
  {
    id: 'ghost-controller',
    name: 'Ghost Controller',
    kind: 'YouTube channel',
    line: 'AI plays video games, and cartoon ghosts act out what happened.',
    body: [
      'Each game is played by an AI that writes a report when a season ends: what happened, and why it made the calls it did. The project turns those reports into videos, with an AI voice explaining each decision.',
      'It started with sports management games. There is also a chess bot that began knowing only the rules, and a Minecraft bot that learns from every life it loses.',
    ],
    links: [
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/@GhostController' },
      { label: 'Follow the chess bot on Lichess', href: 'https://lichess.org/@/GhostController' },
      { label: 'Source on GitHub', href: 'https://github.com/DanteArcese/ghostcontroller' },
    ],
    image: { src: ghost, alt: 'Three cartoon ghosts in football helmets standing in the rain, under the score 12-2.' },
  },
  {
    id: 'gritmark',
    name: 'Gritmark',
    kind: 'Android app',
    line: 'Lifting, running and food in one tracker that stays on your phone.',
    body: [
      'A strength log, a GPS tracker for runs and rides, and a food diary that covers 38 nutrients. It has no account, no server and no ads, so what you log stays on the phone unless you export or share it.',
      'It is free and open source, and it imports your history from Strong, Hevy or a CSV file.',
    ],
    links: [
      { label: 'Download the latest version', href: 'https://github.com/DanteArcese/gritmark/releases/latest' },
      { label: 'Source on GitHub', href: 'https://github.com/DanteArcese/gritmark' },
    ],
    image: { src: grit, alt: 'Gritmark during a workout, with sets of bench press and back squat next to the numbers from last time.' },
  },
  {
    id: 'par-for-all',
    name: 'Par For All',
    kind: 'Android app',
    line: 'A golf app with nothing behind a paywall.',
    body: [
      'Keep score, see GPS distances to the green, track your shots, work out your handicap and play side games with friends. Course maps come from OpenStreetMap, and you can fix a green yourself while you are standing on it.',
      'It is free and open source, with no accounts, ads or tracking.',
    ],
    links: [
      { label: 'Download the latest version', href: 'https://github.com/DanteArcese/parforall/releases/latest' },
      { label: 'Source on GitHub', href: 'https://github.com/DanteArcese/parforall' },
    ],
  },
];
