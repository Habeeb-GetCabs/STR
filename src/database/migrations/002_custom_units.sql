-- User-managed units. Products keep a text unit value so custom units remain
-- portable and existing product rows are not broken by renaming/deleting options.

CREATE TABLE IF NOT EXISTS units (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL COLLATE NOCASE UNIQUE,
  symbol TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  is_system INTEGER NOT NULL DEFAULT 0 CHECK (is_system IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO units (id, name, symbol, is_system) VALUES
  ('unit-pcs', 'Pieces', 'pcs', 1),
  ('unit-packets', 'Packets', 'pkt', 1),
  ('unit-boxes', 'Boxes', 'box', 1),
  ('unit-kg', 'Kilograms', 'kg', 1),
  ('unit-g', 'Grams', 'g', 1),
  ('unit-l', 'Litres', 'L', 1),
  ('unit-ml', 'Millilitres', 'ml', 1),
  ('unit-m', 'Metres', 'm', 1),
  ('unit-cm', 'Centimetres', 'cm', 1),
  ('unit-dozen', 'Dozens', 'doz', 1),
  ('unit-rolls', 'Rolls', 'roll', 1),
  ('unit-bundles', 'Bundles', 'bundle', 1),
  ('unit-pairs', 'Pairs', 'pair', 1),
  ('unit-sets', 'Sets', 'set', 1),
  ('unit-sheets', 'Sheets', 'sheet', 1),
  ('unit-bags', 'Bags', 'bag', 1);

CREATE INDEX IF NOT EXISTS idx_units_active_name ON units(is_active, name);
