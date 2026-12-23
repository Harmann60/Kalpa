import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const entries = name => JSON.parse(read('public/data/' + name + '.json'));
const guides = entries('experiences');
const stays = entries('stays');

test('each listing has a distinct booking page, photo and location', () => {
  assert.equal(new Set(stays.map(s => s.id)).size, stays.length);
  assert.equal(new Set(stays.map(s => s.bookingUrl)).size, stays.length);
  for (const stay of stays) {
    const url = new URL(stay.bookingUrl);
    assert.equal(url.protocol, 'https:');
    assert.ok(url.pathname.length > 1);
    assert.ok(stay.provider && stay.area && stay.town && stay.alt);
    assert.ok(['Hotel', 'Hostel', 'Homestay'].includes(stay.type));
    if (stay.coords) {
      const [lat, lng] = stay.coords;
      assert.ok(lat > 30 && lat < 33 && lng > 77 && lng < 80, stay.title);
    }
  }
});

test('guide links resolve to published routes and map destinations', () => {
  const sitemap = read('public/sitemap.xml');
  const locations = read('src/components/KalpaMapExplorer.jsx');
  const ids = new Set(guides.map(guide => guide.id));
  assert.equal(ids.size, guides.length);
  for (const guide of guides) {
    assert.ok(sitemap.includes('/experiences/' + guide.id + '</loc>'));
    assert.ok(locations.includes("id: '" + guide.place + "'"), guide.id);
    for (const id of guide.nearby) assert.ok(ids.has(id) && id !== guide.id, id);
    assert.ok(guide.heroAlt && guide.sections.some(s => s.image));
    for (const part of guide.sections) if (part.image) assert.ok(part.photoAlt);
  }
});

test('content photos exist and are assigned to only one primary placement', () => {
  const photos = new Set();
  function check(src) {
    assert.ok(src.startsWith('/asset/'), src);
    assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
    assert.ok(!photos.has(src), 'Reused photograph ' + src);
    photos.add(src);
  }
  for (const item of [...entries('events'), ...stays]) check(item.image);
  for (const guide of guides) {
    check(guide.image);
    check(guide.heroImage);
    if (guide.homeImage) check(guide.homeImage);
    for (const step of guide.sections) if (step.image) check(step.image);
  }
  for (const match of read('src/pages/HomePage.jsx').matchAll(/['"](\/asset\/[^'"\s]+)['"]/g)) check(match[1]);
  for (const match of read('src/components/Hero.jsx').matchAll(/^  \['([^']+)'/gm)) check('/asset/' + match[1] + '.webp');
  for (const name of ['ContactSection', 'Planning', 'FAQs', 'Testimonials']) {
    const source = read('src/components/' + name + '.jsx');
    check('/asset/' + source.match(/<PageHeading image="([^"]+)"/)[1] + '.webp');
  }
  check(read('src/components/Experiences.jsx').match(/<img src="([^"]+)"/)[1]);
});
