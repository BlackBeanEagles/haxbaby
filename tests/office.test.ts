import { test } from 'node:test';
import assert from 'node:assert/strict';
import { suggestRoute, searchRoutes } from '../lib/office/routes.ts';
import { parseProgress } from '../lib/office/progress.ts';

test('typos and encoded paths suggest the intended existing route', () => {
  const cases = [
    ['/archvie', '/archive'],
    ['/ARCHIVE/', '/archive'],
    ['/%61bout', '/about'],
  ];
  for (const [path, expected] of cases) assert.equal(suggestRoute(path).href, expected);
});
test('unrelated, malformed and very long missing paths offer the front desk', () => {
  for (const path of ['/ghost', '/deep/lost/page', '/%ZZ', '/' + 'a'.repeat(10000)])
    assert.equal(suggestRoute(path).href, '/');
});
test('search handles whitespace, typos, empty queries and no results', () => {
  assert.equal(searchRoutes('  archvie  ')[0].href, '/archive');
  assert.equal(searchRoutes('')[0].href, '/');
  assert.equal(searchRoutes('NO SUCH FILE').length, 0);
});
test('progress rejects corrupt or out-of-range values and removes duplicates', () => {
  assert.deepEqual(parseProgress('[0,0,2,1.5,-1,3,"1",null]', 3), [0, 2]);
  for (const raw of [null, 'broken', '{}', 'null']) assert.deepEqual(parseProgress(raw, 3), []);
});
