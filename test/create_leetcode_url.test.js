// The address the script's own comment gives for Microsoft, six months, Medium and Easy.
const { test } = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');

test('prints the documented company page address', () => {
  const out = execFileSync('node', ['create_leetcode_url.js'], { encoding: 'utf8' });
  assert.match(out, /https:\/\/leetcode\.com\/company\/microsoft\/\?favoriteSlug=microsoft-six-months&difficulty=MEDIUM%2CEASY\s*$/);
});
