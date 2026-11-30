/**
 * Technology showcase catalog — business data separated from UI.
 * Logos are local SVG assets (Simple Icons / brand-colored variants).
 * Showcase list does not change the website technology stack.
 * Confirm actual company technology use before production publication.
 */

export const TECHNOLOGIES = [
  {
    id: 'laravel',
    name: 'Laravel',
    logo: '/assets/technologies/laravel.svg',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'php',
    name: 'PHP',
    logo: '/assets/technologies/php.svg',
    displayOrder: 2,
    active: true,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    logo: '/assets/technologies/mysql.svg',
    displayOrder: 3,
    active: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    logo: '/assets/technologies/javascript.svg',
    displayOrder: 4,
    active: true,
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    logo: '/assets/technologies/bootstrap.svg',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'vue',
    name: 'Vue.js',
    logo: '/assets/technologies/vue.svg',
    displayOrder: 6,
    active: true,
  },
  {
    id: 'react',
    name: 'React',
    logo: '/assets/technologies/react.svg',
    displayOrder: 7,
    active: true,
  },
  {
    id: 'flutter',
    name: 'Flutter',
    logo: '/assets/technologies/flutter.svg',
    displayOrder: 8,
    active: true,
  },
];

export function getActiveTechnologies() {
  return TECHNOLOGIES.filter((tech) => tech.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}
