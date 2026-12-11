const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const bodyLimit = 512;

export function createStatsHandler(query, allowedOrigin) {
  return async function handleStats(request) {
    if (request.headers.get('Origin') !== allowedOrigin) {
      return new Response(null, { status: 403, headers: { Vary: 'Origin' } });
    }

    const headers = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '600',
        },
      });
    }
    if (request.method !== 'POST') return new Response(null, { status: 405, headers });

    let activity;
    try {
      const raw = await request.text();
      if (raw.length > bodyLimit) return new Response(null, { status: 413, headers });
      activity = JSON.parse(raw);
    } catch {
      return new Response(null, { status: 400, headers });
    }

    const { visitorId, viewId = null, noteId = null } = activity ?? {};
    if (typeof visitorId !== 'string' || !uuid.test(visitorId)
      || (viewId !== null && (typeof viewId !== 'string' || !uuid.test(viewId)))
      || (noteId !== null && (!viewId || typeof noteId !== 'string' || noteId.length > 80 || !slug.test(noteId)))) {
      return new Response(null, { status: 400, headers });
    }

    try {
      const { rows: [result] } = await query(
        'SELECT record_blog_activity($1, $2, $3) AS stats',
        [visitorId, viewId, noteId],
      );
      return Response.json(result.stats, { headers });
    } catch (error) {
      console.error('Blog statistics query failed', error.code ?? error.name);
      return new Response(null, { status: 503, headers });
    }
  };
}
