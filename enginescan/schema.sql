-- One row per visitor of the pay test, and one row per day of AI chat usage.
CREATE TABLE IF NOT EXISTS visitors (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  first_seen TEXT NOT NULL,
  last_seen TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS chat_usage (
  day TEXT PRIMARY KEY,
  turns INTEGER NOT NULL DEFAULT 0
);
