-- Starter catalogue for STR ENTERPRISES.
-- Prices are editable estimates only, not verified supplier quotations.
-- Seed only once by stable product IDs; user edits are preserved on later app launches.
INSERT OR IGNORE INTO categories (id, name) VALUES ('cat-packaging', 'Packaging');

INSERT OR IGNORE INTO products
(id, sku, name, category_id, unit, purchase_price_paise, selling_price_paise, current_stock, minimum_stock)
VALUES
('str-prod-sadha-cover', 'STR-001', 'Sadha Cover', 'cat-packaging', 'pcs', 200, 300, 0, 0),
('str-prod-golden-yellow', 'STR-002', 'Golden Yellow', 'cat-packaging', 'pcs', 200, 300, 0, 0),
('str-prod-folding-cover', 'STR-003', 'Folding Cover', 'cat-packaging', 'pcs', 300, 400, 0, 0),
('str-prod-cake-box', 'STR-004', 'Cake Box', 'cat-packaging', 'pcs', 1200, 1500, 0, 0),
('str-prod-cake-base', 'STR-005', 'Cake Base', 'cat-packaging', 'pcs', 800, 1000, 0, 0),
('str-prod-corn-cup', 'STR-006', 'Corn Cup', 'cat-packaging', 'pcs', 150, 200, 0, 0),
('str-prod-sambar-cover', 'STR-007', 'Sambar Cover', 'cat-packaging', 'pcs', 100, 150, 0, 0),
('str-prod-printed-cover', 'STR-008', 'Printed Cover', 'cat-packaging', 'pcs', 200, 300, 0, 0),
('str-prod-containers', 'STR-009', 'Containers', 'cat-packaging', 'pcs', 500, 700, 0, 0),
('str-prod-butter-sheet', 'STR-010', 'Butter Sheet', 'cat-packaging', 'pcs', 100, 150, 0, 0),
('str-prod-foil-sheet', 'STR-011', 'Foil Sheet', 'cat-packaging', 'pcs', 200, 300, 0, 0);
