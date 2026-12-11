import pg from 'pg';
import { createStatsHandler } from './handler.mjs';

const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 5000,
  max: 2,
});

db.on('error', (error) => console.error('Idle blog statistics connection failed', error.code ?? error.name));

export default {
  fetch: createStatsHandler((...args) => db.query(...args), 'https://icearia0219.github.io'),
};
