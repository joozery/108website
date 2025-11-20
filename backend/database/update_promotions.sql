-- Update promotions table to add new fields
-- Note: Run these one by one, ignore errors if column already exists

ALTER TABLE promotions ADD COLUMN full_description TEXT AFTER description;
ALTER TABLE promotions ADD COLUMN badge VARCHAR(100) AFTER discount_percent;
ALTER TABLE promotions ADD COLUMN terms JSON AFTER end_date;
ALTER TABLE promotions ADD COLUMN benefits JSON AFTER terms;

