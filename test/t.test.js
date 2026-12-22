import test from 'node:test'; import assert from 'node:assert/strict'; import env from '../index.js';
test('types + defaults', () => assert.deepEqual(env({ PORT: { type: 'int', default: 3000 }, DEBUG: 'boolean', NAME: 'string', TAGS: 'list' }, { DEBUG: 'yes', NAME: 'x', TAGS: 'a, b' }), { PORT: 3000, DEBUG: true, NAME: 'x', TAGS: ['a', 'b'] }));
test('collects all errors', () => { try { env({ A: 'string', B: 'int', C: { type: 'string', choices: ['x'] } }, { B: 'zz', C: 'q' }); assert.fail(); } catch (e) { assert.equal(e.errors.length, 3); } });
test('optional', () => assert.equal(env({ A: { type: 'string', optional: true } }, {}).A, undefined));
test('min/max', () => assert.throws(() => env({ N: { type: 'number', max: 5 } }, { N: '9' }), /<= 5/));
test('url/json', () => { const r = env({ U: 'url', J: 'json' }, { U: 'https://a.com', J: '{"a":1}' }); assert.equal(r.U, 'https://a.com/'); assert.deepEqual(r.J, { a: 1 }); });
