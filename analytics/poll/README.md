# QuoteFlow single-question poll

Deploy separately from the blog statistics service. Run `schema.sql` once on the selected database, then deploy the archive root `index.mjs` to a dedicated Node.js 24 function. Check the assigned URL against the trial script before publishing. The production origin is restricted to https://icearia0219.github.io. Test preflight and invalid input only on production to avoid synthetic votes.

From the analytics directory, run the following commands.

```sh
npm ci
node --test poll/poll.test.mjs
npx --no-install esbuild poll/neon.mjs --bundle --platform=node --target=node24 --format=esm --minify --external:pg-native --banner:js="import {createRequire} from 'node:module';const require=createRequire(import.meta.url);" --outfile=index.mjs
```

Only the category goes in the request body, and only the date (Asia/Shanghai), category and count are stored in the table. No unique visitor counts. Hosting infrastructure can still process ordinary network metadata. Browser origin checks, per-worker load shedding and per-category daily caps cannot guarantee distinct or genuine responses. The UI allows one acknowledged vote per page load. A retry after an interrupted response may count twice.

```sql
SELECT day, choice, votes FROM public.quoteflow_poll_daily ORDER BY day DESC, choice;
```
