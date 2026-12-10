import { Pool } from "pg";

// TypeScript definition to attach the pool to the global node runtime scope during development
const globalForPool = globalThis as unknown as {
  pool: Pool | undefined;
};

export const pool =
  globalForPool.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    // Optional scaling settings for production:
    max: 20, // Maximum number of clients in the pool
    idleTimeoutMillis: 30000, // How long a client is allowed to remain idle before being closed
    connectionTimeoutMillis: 2000, // How long to wait before timing out when connecting a new client
  });

if (process.env.NODE_ENV !== "production") {
  globalForPool.pool = pool;
}
