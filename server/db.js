// Cơ sở dữ liệu SQLite (dùng node:sqlite có sẵn trong Node, không cần cài thêm).
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY,
  email         TEXT    NOT NULL UNIQUE,
  password_hash TEXT    NOT NULL,
  display_name  TEXT    NOT NULL,
  status        TEXT    NOT NULL DEFAULT 'active',
  created_at    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT    PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);

-- xp_at / week_xp_at: thời điểm đạt điểm hiện tại, để xếp ai đạt trước lên trên khi bằng điểm.
CREATE TABLE IF NOT EXISTS progress (
  user_id    INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  state      TEXT,
  xp         INTEGER NOT NULL DEFAULT 0,
  xp_at      INTEGER NOT NULL DEFAULT 0,
  week_id    TEXT,
  week_xp    INTEGER NOT NULL DEFAULT 0,
  week_xp_at INTEGER NOT NULL DEFAULT 0,
  streak     INTEGER NOT NULL DEFAULT 0,
  last_day   TEXT,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS progress_all  ON progress(xp DESC, xp_at);
CREATE INDEX IF NOT EXISTS progress_week ON progress(week_id, week_xp DESC, week_xp_at);

-- Điểm từng tuần và giải đấu (0 Đồng, 1 Bạc, 2 Vàng, 3 Kim cương) của tuần đó.
CREATE TABLE IF NOT EXISTS weekly (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_id TEXT    NOT NULL,
  xp      INTEGER NOT NULL DEFAULT 0,
  xp_at   INTEGER NOT NULL DEFAULT 0,
  league  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, week_id)
);
CREATE INDEX IF NOT EXISTS weekly_league ON weekly(week_id, league, xp DESC, xp_at);
`;

export function openDb(file) {
  if (file !== ':memory:') mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec(SCHEMA);
  return db;
}
