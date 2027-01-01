-- Indicative starter rates for STR ENTERPRISES packaging catalogue.
-- Values are per piece, except foil roll/sheet is an approximate per-sheet estimate.
-- Only replace the original seed placeholders; preserve any prices already edited by the user.
UPDATE products SET purchase_price_paise = CASE id
  WHEN 'str-prod-sadha-cover' THEN 250
  WHEN 'str-prod-golden-yellow' THEN 300
  WHEN 'str-prod-folding-cover' THEN 300
  WHEN 'str-prod-cake-box' THEN 1400
  WHEN 'str-prod-cake-base' THEN 900
  WHEN 'str-prod-corn-cup' THEN 200
  WHEN 'str-prod-sambar-cover' THEN 150
  WHEN 'str-prod-printed-cover' THEN 300
  WHEN 'str-prod-containers' THEN 500
  WHEN 'str-prod-butter-sheet' THEN 135
  WHEN 'str-prod-foil-sheet' THEN 200
  ELSE purchase_price_paise END
WHERE (id='str-prod-sadha-cover' AND purchase_price_paise=200)
   OR (id='str-prod-golden-yellow' AND purchase_price_paise=200)
   OR (id='str-prod-folding-cover' AND purchase_price_paise=300)
   OR (id='str-prod-cake-box' AND purchase_price_paise=1200)
   OR (id='str-prod-cake-base' AND purchase_price_paise=800)
   OR (id='str-prod-corn-cup' AND purchase_price_paise=150)
   OR (id='str-prod-sambar-cover' AND purchase_price_paise=100)
   OR (id='str-prod-printed-cover' AND purchase_price_paise=200)
   OR (id='str-prod-containers' AND purchase_price_paise=500)
   OR (id='str-prod-butter-sheet' AND purchase_price_paise=100)
   OR (id='str-prod-foil-sheet' AND purchase_price_paise=200);

UPDATE products SET selling_price_paise = CASE id
  WHEN 'str-prod-sadha-cover' THEN 350
  WHEN 'str-prod-golden-yellow' THEN 400
  WHEN 'str-prod-folding-cover' THEN 450
  WHEN 'str-prod-cake-box' THEN 1800
  WHEN 'str-prod-cake-base' THEN 1200
  WHEN 'str-prod-corn-cup' THEN 300
  WHEN 'str-prod-sambar-cover' THEN 200
  WHEN 'str-prod-printed-cover' THEN 400
  WHEN 'str-prod-containers' THEN 700
  WHEN 'str-prod-butter-sheet' THEN 175
  WHEN 'str-prod-foil-sheet' THEN 250
  ELSE selling_price_paise END
WHERE (id='str-prod-sadha-cover' AND selling_price_paise=300)
   OR (id='str-prod-golden-yellow' AND selling_price_paise=300)
   OR (id='str-prod-folding-cover' AND selling_price_paise=400)
   OR (id='str-prod-cake-box' AND selling_price_paise=1500)
   OR (id='str-prod-cake-base' AND selling_price_paise=1000)
   OR (id='str-prod-corn-cup' AND selling_price_paise=200)
   OR (id='str-prod-sambar-cover' AND selling_price_paise=150)
   OR (id='str-prod-printed-cover' AND selling_price_paise=300)
   OR (id='str-prod-containers' AND selling_price_paise=700)
   OR (id='str-prod-butter-sheet' AND selling_price_paise=150)
   OR (id='str-prod-foil-sheet' AND selling_price_paise=300);
