import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {createPollHandler} from './handler.mjs';

test('allow only explicit categories and count per day with limits', async () => {
  const db = new PGlite();
  try {
    await db.exec(await readFile(new URL('./schema.sql', import.meta.url),'utf8'));
    let clock = 1000;
    const handle = createPollHandler((...args)=>db.query(...args),()=>clock);
    const vote = async (body, origin='https://icearia0219.github.io') => (await handle(new Request('https://test/', {
      method:'POST',headers:{origin,'content-type':'application/json'},body,
    }))).status;
    const valid = '{"choice":"price"}';
    assert.equal(await vote(valid,'https://other.example'),403);
    for (const invalid of ['{}','null','{"choice":"secret"}','{"choice":"price","message":"x"}','{"choice":"draft","choice":"price"}','x'.repeat(100)]) {
      assert.equal(await vote(invalid),400);
    }
    for (const choice of ['price','draft','excel','delivery']) assert.equal(await vote(JSON.stringify({choice})),204);
    for (let i=0;i<26;i++) assert.equal(await vote(valid),204);
    assert.equal(await vote(valid),429);
    clock+=61000;
    assert.equal((await db.query("select votes from quoteflow_poll_daily where choice='price'")).rows[0].votes,27);
    await db.exec("update quoteflow_poll_daily set votes=1000 where choice='price'");
    assert.equal(await vote(valid),429);
    assert.equal(await vote('{"choice":"draft"}'),204);
  } finally { await db.close(); }
});
