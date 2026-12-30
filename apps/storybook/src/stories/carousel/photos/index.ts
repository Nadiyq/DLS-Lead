// Sample photos for the carousel stories, the same as in the Figma playground
import astronaut from './astronaut.webp';
import car from './car.webp';
import city from './city.webp';
import leopard from './leopard.webp';
import sea from './sea.webp';
import tree from './tree.webp';

export const PHOTOS = {
  tree: { src: tree, alt: 'Blossoming tree in a field at sunset' },
  car: { src: car, alt: 'Red sports car in a garage' },
  leopard: { src: leopard, alt: 'Leopard in profile' },
  astronaut: { src: astronaut, alt: 'Astronaut walking towards a rover' },
  sea: { src: sea, alt: 'Waves in the sun' },
  city: { src: city, alt: 'City street between tall buildings' },
};

export type PhotoName = keyof typeof PHOTOS;
