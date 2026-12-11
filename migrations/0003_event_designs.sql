PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS event_designs (
  event_id INTEGER PRIMARY KEY REFERENCES events(id) ON DELETE CASCADE,
  config_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL
);
