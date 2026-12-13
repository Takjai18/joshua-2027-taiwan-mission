CREATE TABLE IF NOT EXISTS role_assignments (
  role_id TEXT NOT NULL,
  member_name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (role_id, member_name)
);
