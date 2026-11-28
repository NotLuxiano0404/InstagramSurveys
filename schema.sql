CREATE TABLE IF NOT EXISTS submissions (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 text1 TEXT NOT NULL CHECK(length(text1) <= 500),
 text2 TEXT NOT NULL CHECK(length(text2) <= 500),
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at);