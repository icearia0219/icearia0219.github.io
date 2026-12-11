import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { createStatsHandler } from './handler.mjs';

test('shared counts, retries, browser deduplication, and presence expiry', async () => {
  const db = new PGlite();
  const origin = 'https://icearia0219.github.io';
  const handler = createStatsHandler((...args) => db.query(...args), origin);

  async function post(data, from = origin) {
    return handler(new Request('https://stats.example', {
      method: 'POST',
      headers: { Origin: from, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }));
  }

  async function report(data) {
    const res = await post(data);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), origin);
    return res.json();
  }

  try {
    await db.exec(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
    const alice = randomUUID();
    const bob = randomUUID();
    const noteView = { visitorId: alice, viewId: randomUUID(), noteId: 'agent-evaluation' };
    const initial = { siteViews: 1, online: 1, noteViews: { 'agent-evaluation': 1 } };

    const preflight = await handler(new Request('https://stats.example', {
      method: 'OPTIONS',
      headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' },
    }));
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
    assert.equal((await post(noteView, 'https://irrelevant.example')).status, 403);
    assert.equal((await post({ visitorId: 'invalid' })).status, 400);
    assert.equal((await post({ visitorId: alice, noteId: 'agent-evaluation' })).status, 400);
    assert.deepEqual(await report(noteView), initial);
    assert.deepEqual(await report(noteView), initial);
    assert.deepEqual(await report({ visitorId: alice }), initial);
    assert.deepEqual(await report({ visitorId: bob, viewId: randomUUID() }), {
      ...initial, siteViews: 2, online: 2,
    });
    assert.deepEqual(await report({ ...noteView, viewId: randomUUID() }), {
      siteViews: 3, online: 2, noteViews: { 'agent-evaluation': 2 },
    });

    await db.query("UPDATE blog_online SET seen_at = now() - interval '91 seconds' WHERE visitor_id = $1", [bob]);
    assert.deepEqual(await report({ visitorId: alice }), {
      siteViews: 3, online: 1, noteViews: { 'agent-evaluation': 2 },
    });
  } finally {
    await db.close();
  }
});
