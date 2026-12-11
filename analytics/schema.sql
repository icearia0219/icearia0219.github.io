CREATE TABLE IF NOT EXISTS blog_view_totals (
  page_key text PRIMARY KEY,
  views bigint NOT NULL CHECK (views >= 0)
);

CREATE TABLE IF NOT EXISTS blog_view_receipts (
  view_id uuid PRIMARY KEY,
  received_at timestamptz NOT NULL DEFAULT statement_timestamp()
);

CREATE INDEX IF NOT EXISTS blog_view_receipts_received_at ON blog_view_receipts (received_at);

CREATE TABLE IF NOT EXISTS blog_online (
  visitor_id uuid PRIMARY KEY,
  seen_at timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS blog_online_seen_at ON blog_online (seen_at);

CREATE OR REPLACE FUNCTION record_blog_activity(visitor uuid, page_view uuid, note_slug text)
RETURNS jsonb
LANGUAGE plpgsql
AS $function$
DECLARE
  requested_at timestamptz := statement_timestamp();
BEGIN
  -- Keep recent receipt IDs for retries, without tying them to visitor identities.
  DELETE FROM blog_view_receipts WHERE received_at < requested_at - interval '1 day';
  DELETE FROM blog_online WHERE seen_at < requested_at - interval '90 seconds';

  IF page_view IS NOT NULL THEN
    INSERT INTO blog_view_receipts (view_id) VALUES (page_view) ON CONFLICT DO NOTHING;
    IF FOUND THEN
      INSERT INTO blog_view_totals (page_key, views) VALUES ('@site', 1)
      ON CONFLICT (page_key) DO UPDATE SET views = blog_view_totals.views + 1;
      IF note_slug IS NOT NULL THEN
        INSERT INTO blog_view_totals (page_key, views) VALUES (note_slug, 1)
        ON CONFLICT (page_key) DO UPDATE SET views = blog_view_totals.views + 1;
      END IF;
    END IF;
  END IF;

  INSERT INTO blog_online (visitor_id, seen_at) VALUES (visitor, requested_at)
  ON CONFLICT (visitor_id) DO UPDATE SET seen_at = excluded.seen_at
  WHERE blog_online.seen_at < excluded.seen_at - interval '12 seconds';

  RETURN jsonb_build_object(
    'siteViews', COALESCE((SELECT views FROM blog_view_totals WHERE page_key = '@site'), 0),
    'online', (SELECT count(*) FROM blog_online WHERE seen_at >= requested_at - interval '90 seconds'),
    'noteViews', COALESCE((SELECT jsonb_object_agg(page_key, views) FROM blog_view_totals WHERE page_key <> '@site'), '{}'::jsonb)
  );
END;
$function$;
