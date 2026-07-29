const pool = require("../config/db");

class Coupon {
    static async findActive({ city = null, limit = 20 }) {
        const [rows] = await pool.query(
            `SELECT
                c.id,
                c.title,
                c.subtitle,
                c.banner_image_url AS banner_image,
                c.coupon_code,
                c.vendor_id,
                v.name AS vendor_name,
                c.valid_until AS expiry,
                c.priority,
                c.campaign_type
            FROM coupons c
            LEFT JOIN vendors v ON v.id = c.vendor_id
            WHERE c.is_active = 1
              AND NOW() BETWEEN c.valid_from AND c.valid_until
              AND ( ? IS NULL OR c.city = ? OR c.city = '' )
            ORDER BY c.priority DESC, c.valid_until ASC
            LIMIT ?`,
            [city, city, Number(limit)]
        );

        return rows.map((coupon) => ({
            id: coupon.id,
            title: coupon.title,
            subtitle: coupon.subtitle,
            banner_image: coupon.banner_image,
            coupon_code: coupon.coupon_code,
            vendor: coupon.vendor_id
                ? { id: coupon.vendor_id, name: coupon.vendor_name }
                : null,
            expiry: coupon.expiry,
            priority: coupon.priority
        }));
    }
}

module.exports = Coupon;
