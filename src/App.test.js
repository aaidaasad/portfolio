import { categories, inCategory, projects, heroSlides, ringPanels, bySlug } from './data/projects';

test('every project is in at least one real section', () => {
  const ids = categories.map((c) => c.id);
  projects.forEach((p) => {
    expect(p.categories.length).toBeGreaterThan(0);
    p.categories.forEach((c) => expect(ids).toContain(c));
  });
  expect(inCategory('all')).toHaveLength(projects.length);
});

test('carousels only point at projects that exist', () => {
  [...heroSlides, ...ringPanels].forEach((s) => expect(bySlug(s.slug)).toBeDefined());
});
