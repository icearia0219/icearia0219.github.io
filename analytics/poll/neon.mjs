import pg from 'pg';
import { createPollHandler } from './handler.mjs';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3500,
  idleTimeoutMillis: 5000,
  max: 2,
});
pool.on('error', () => console.error('Poll connection interrupted'));
export default {
  fetch: createPollHandler((...args) => pool.query(...args)),
};
