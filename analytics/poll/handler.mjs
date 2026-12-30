const origin = 'https://icearia0219.github.io';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Cache-Control': 'no-store',
  Vary: 'Origin',
};
const record = `
  INSERT INTO public.quoteflow_poll_daily AS tally (day, choice, votes)
  VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Shanghai')::date, $1, 1)
  ON CONFLICT (day, choice) DO UPDATE
  SET votes = tally.votes + 1 WHERE tally.votes < 1000
  RETURNING true
`;

async function readChoice(request) {
  // Accept only a single ASCII enum. Never parse or log a free-form message.
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let body = '';
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 64) {
      await reader.cancel();
      return;
    }
    body += decoder.decode(value);
  }
  const match = /^\s*\{\s*"choice"\s*:\s*"(price|draft|excel|delivery)"\s*\}\s*$/.exec(body);
  return match?.[1];
}

export function createPollHandler(query, now = Date.now) {
  // A modest burst limit per worker, backed by an atomic daily cap per choice.
  // This measures submissions, never unique users.
  let reset = 0;
  let attempts = 0;
  return async request => {
    if (request.headers.get('origin') !== origin) {
      return new Response(null, { status: 403, headers: { Vary: 'Origin' } });
    }
    const respond = status => new Response(null, { status, headers });
    const url = new URL(request.url);
    if (url.pathname !== '/' || url.search) return respond(404);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers,
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
      } });
    }
    if (request.method !== 'POST') return respond(405);
    if (request.headers.get('content-type') !== 'application/json') return respond(415);

    const choice = await readChoice(request).catch(() => null);
    if (!choice) return respond(400);
    const time = now();
    if (time >= reset) { reset = time + 60000; attempts = 0; }
    if (++attempts > 30) return respond(429);
    try {
      const { rows } = await query(record, [choice]);
      return respond(rows.length ? 204 : 429);
    } catch {
      return respond(503);
    }
  };
}
