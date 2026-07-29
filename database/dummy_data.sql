USE roameo;

-- Reward Tiers
INSERT INTO reward_tiers (tier_name, tier_level, min_earnings, min_bookings, benefits) VALUES 
('Bronze', 1, 0.00, 0, '{"discount": "5%"}'),
('Silver', 2, 1000.00, 10, '{"discount": "10%"}'),
('Gold', 3, 5000.00, 50, '{"discount": "15%"}'),
('Platinum', 4, 10000.00, 100, '{"discount": "20%"}');

-- Users
INSERT INTO users (name, email, password, phone, role_id, city, country) VALUES
('John Doe', CONCAT('john', RAND(), '@example.com'), 'password', '1234567890', 3, 'New York', 'USA'),
('Jane Smith', CONCAT('jane', RAND(), '@example.com'), 'password', '0987654321', 3, 'Los Angeles', 'USA'),
('Admin User', CONCAT('admin', RAND(), '@example.com'), 'password', '5555555555', 1, 'Chicago', 'USA'),
('Vendor Bob', CONCAT('bob', RAND(), '@vendor.com'), 'password', '1112223333', 2, 'Miami', 'USA');

-- Categories
INSERT INTO categories (category_name, parent_id, level, display_order) VALUES 
('Activities', NULL, 1, 4),
('Outdoor', NULL, 2, 1),
('Water Sports', NULL, 3, 1);

-- Vendors
INSERT INTO vendors (name, email, phone, address, business_description, latitude, longitude, tier_id)
SELECT CONCAT('Vendor ', RAND()), CONCAT('ven', RAND(), '@vendor.com'), '1112223333', '123 St', 'Desc', 40.71, -74.00, (SELECT id FROM reward_tiers LIMIT 1);
INSERT INTO vendors (name, email, phone, address, business_description, latitude, longitude, tier_id)
SELECT CONCAT('Vendor ', RAND()), CONCAT('ven', RAND(), '@vendor.com'), '1112223333', '123 St', 'Desc', 40.71, -74.00, (SELECT id FROM reward_tiers LIMIT 1);
INSERT INTO vendors (name, email, phone, address, business_description, latitude, longitude, tier_id)
SELECT CONCAT('Vendor ', RAND()), CONCAT('ven', RAND(), '@vendor.com'), '1112223333', '123 St', 'Desc', 40.71, -74.00, (SELECT id FROM reward_tiers LIMIT 1);
INSERT INTO vendors (name, email, phone, address, business_description, latitude, longitude, tier_id)
SELECT CONCAT('Vendor ', RAND()), CONCAT('ven', RAND(), '@vendor.com'), '1112223333', '123 St', 'Desc', 40.71, -74.00, (SELECT id FROM reward_tiers LIMIT 1);

-- Listings
INSERT INTO listings (title, description, category_id, vendor_id, city, price, discount_percentage)
SELECT CONCAT('Listing ', RAND()), 'Description', (SELECT id FROM categories LIMIT 1), (SELECT id FROM vendors LIMIT 1), 'City', 10.00, 0;
INSERT INTO listings (title, description, category_id, vendor_id, city, price, discount_percentage)
SELECT CONCAT('Listing ', RAND()), 'Description', (SELECT id FROM categories LIMIT 1), (SELECT id FROM vendors LIMIT 1), 'City', 10.00, 0;
INSERT INTO listings (title, description, category_id, vendor_id, city, price, discount_percentage)
SELECT CONCAT('Listing ', RAND()), 'Description', (SELECT id FROM categories LIMIT 1), (SELECT id FROM vendors LIMIT 1), 'City', 10.00, 0;
INSERT INTO listings (title, description, category_id, vendor_id, city, price, discount_percentage)
SELECT CONCAT('Listing ', RAND()), 'Description', (SELECT id FROM categories LIMIT 1), (SELECT id FROM vendors LIMIT 1), 'City', 10.00, 0;

-- Coupons
INSERT INTO coupons (title, coupon_code, vendor_id, valid_from, valid_until)
SELECT 'Coupon 1', CONCAT('C', RAND()), (SELECT id FROM vendors LIMIT 1), NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY);
INSERT INTO coupons (title, coupon_code, vendor_id, valid_from, valid_until)
SELECT 'Coupon 2', CONCAT('C', RAND()), (SELECT id FROM vendors LIMIT 1), NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY);
INSERT INTO coupons (title, coupon_code, vendor_id, valid_from, valid_until)
SELECT 'Coupon 3', CONCAT('C', RAND()), (SELECT id FROM vendors LIMIT 1), NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY);
INSERT INTO coupons (title, coupon_code, vendor_id, valid_from, valid_until)
SELECT 'Coupon 4', CONCAT('C', RAND()), (SELECT id FROM vendors LIMIT 1), NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY);

-- Booking History
INSERT INTO booking_history (listing_id, user_id, status)
SELECT l.id, u.id, 'completed' FROM listings l JOIN users u LIMIT 4;

-- Listing Views
INSERT INTO listing_views (listing_id, user_id)
SELECT l.id, u.id FROM listings l JOIN users u LIMIT 4;

-- Wishlist Items
INSERT INTO wishlist_items (user_id, listing_id)
SELECT u.id, l.id FROM users u JOIN listings l LIMIT 4;

-- Reviews
INSERT INTO reviews (listing_id, user_id, rating, comment)
SELECT l.id, u.id, 5, 'Great!' FROM listings l JOIN users u LIMIT 4;
