-- Add status column to users table if not exists
ALTER TABLE users ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'active';

-- Add rating column to vendors table if not exists
ALTER TABLE vendors ADD COLUMN IF NOT EXISTS rating DECIMAL(3,2) DEFAULT 0.00;

-- Add total_bookings view for vendors
CREATE OR REPLACE VIEW vendor_bookings AS
SELECT 
    v.id AS vendor_id,
    COUNT(b.id) AS total_bookings,
    COALESCE(AVG(b.rating), 0) AS average_rating
FROM vendors v
LEFT JOIN bookings b ON b.vendor_id = v.id
GROUP BY v.id;

-- Update vendor ratings based on booking ratings
UPDATE vendors v 
SET rating = (
    SELECT average_rating 
    FROM vendor_bookings 
    WHERE vendor_id = v.id
);

-- Add created_at column to users table if not exists
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;