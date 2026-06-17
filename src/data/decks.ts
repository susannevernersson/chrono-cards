import type { Deck } from '../types';

export const decks: Deck[] = [
  {
    id: 'world-history',
    title: 'World History',
    description: 'Landmark political, cultural, and social turning points.',
    events: [
      { id: 'giza-pyramid', title: 'The Great Pyramid of Giza is completed', year: -2560, era: 'Ancient Egypt', hint: 'A monumental project from the Old Kingdom.' },
      { id: 'caesar-assassinated', title: 'Julius Caesar is assassinated', year: -44, era: 'Roman Republic', hint: 'A turning point before imperial Rome.' },
      { id: 'magna-carta', title: 'The Magna Carta is sealed', year: 1215, era: 'Medieval England', hint: 'A famous limit on royal authority.' },
      { id: 'columbus-caribbean', title: 'Columbus reaches the Caribbean', year: 1492, era: 'Age of Sail', hint: 'A voyage that changed Atlantic history.' },
      { id: 'us-independence', title: 'The United States declares independence', year: 1776, era: 'Revolutions', hint: 'A July declaration in Philadelphia.' },
      { id: 'berlin-wall-falls', title: 'The Berlin Wall falls', year: 1989, era: 'Cold War', hint: 'A symbolic end to a divided Europe.' },
    ],
  },
  {
    id: 'science-tech',
    title: 'Science & Tech',
    description: 'Inventions and discoveries that changed how people understand and use the world.',
    events: [
      { id: 'gutenberg-press', title: "Gutenberg's movable-type press spreads", year: 1450, era: 'Printing', hint: 'Books become easier to reproduce.' },
      { id: 'newton-principia', title: 'Newton publishes Principia', year: 1687, era: 'Physics', hint: 'Gravity gets its mathematical stage.' },
      { id: 'darwin-origin', title: 'Darwin publishes On the Origin of Species', year: 1859, era: 'Biology', hint: 'Natural selection enters public debate.' },
      { id: 'wright-fly', title: 'The Wright brothers fly at Kitty Hawk', year: 1903, era: 'Aviation', hint: 'A short flight with long consequences.' },
      { id: 'apollo-11', title: 'Apollo 11 lands on the Moon', year: 1969, era: 'Space', hint: 'A small step becomes a global broadcast.' },
      { id: 'iphone', title: 'The first iPhone is introduced', year: 2007, era: 'Mobile', hint: 'A phone, an iPod, and an internet communicator.' },
    ],
  },
  {
    id: 'nordic-moments',
    title: 'Nordic Moments',
    description: 'Regional milestones from medieval unions to modern infrastructure.',
    events: [
      { id: 'kalmar-union', title: 'The Kalmar Union is formed', year: 1397, era: 'Union', hint: 'Nordic crowns are brought under one monarch.' },
      { id: 'sweden-vasa', title: 'Sweden leaves the Kalmar Union', year: 1523, era: 'Vasa', hint: 'Gustav Vasa becomes king.' },
      { id: 'norway-eidsvoll', title: "Norway's constitution is signed at Eidsvoll", year: 1814, era: 'Constitution', hint: 'A national day starts here.' },
      { id: 'sweden-norway-dissolve', title: 'The union between Sweden and Norway dissolves', year: 1905, era: 'Independence', hint: 'A peaceful political separation.' },
      { id: 'finland-independence', title: 'Finland declares independence', year: 1917, era: 'Independence', hint: "It happens during Russia's revolutionary year." },
      { id: 'oresund-bridge', title: 'The Oresund Bridge opens', year: 2000, era: 'Connection', hint: 'Copenhagen and Malmo become linked by road and rail.' },
    ],
  },
];

export function getDeck(deckId: string): Deck {
  return decks.find((deck) => deck.id === deckId) ?? decks[0];
}
