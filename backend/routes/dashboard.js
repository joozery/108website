import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard statistics (admin only)
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    // Get products count
    const [productsResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status = "active" THEN 1 END) as active FROM products'
    );
    const productsCount = productsResult[0]?.total || 0;
    const productsActive = productsResult[0]?.active || 0;

    // Get events count
    const [eventsResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status_type = "active" THEN 1 END) as active FROM events'
    );
    const eventsCount = eventsResult[0]?.total || 0;
    const eventsActive = eventsResult[0]?.active || 0;

    // Get promotions count
    const [promotionsResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status = "active" THEN 1 END) as active FROM promotions'
    );
    const promotionsCount = promotionsResult[0]?.total || 0;
    const promotionsActive = promotionsResult[0]?.active || 0;

    // Get blog posts count
    const [blogResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status = "published" THEN 1 END) as published FROM blog_posts'
    );
    const blogCount = blogResult[0]?.total || 0;
    const blogPublished = blogResult[0]?.published || 0;

    // Get contact messages count
    const [contactResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status = "new" THEN 1 END) as new FROM contact_messages'
    );
    const contactCount = contactResult[0]?.total || 0;
    const contactNew = contactResult[0]?.new || 0;

    // Get hero sections count
    const [heroResult] = await pool.execute(
      'SELECT COUNT(*) as total, COUNT(CASE WHEN status = "active" THEN 1 END) as active FROM hero_sections'
    );
    const heroCount = heroResult[0]?.total || 0;
    const heroActive = heroResult[0]?.active || 0;

    // Get recent activities (last 10 items from all tables)
    const recentActivities = [];

    // Recent products
    const [recentProducts] = await pool.execute(
      'SELECT id, name as title, "เพิ่มสินค้าใหม่" as action, created_at FROM products ORDER BY created_at DESC LIMIT 3'
    );
    recentProducts.forEach(p => {
      recentActivities.push({
        action: 'เพิ่มสินค้าใหม่',
        item: p.title,
        time: p.created_at,
        type: 'product'
      });
    });

    // Recent promotions
    const [recentPromotions] = await pool.execute(
      'SELECT id, title, "แก้ไขโปรโมชั่น" as action, updated_at as created_at FROM promotions ORDER BY updated_at DESC LIMIT 2'
    );
    recentPromotions.forEach(p => {
      recentActivities.push({
        action: 'แก้ไขโปรโมชั่น',
        item: p.title,
        time: p.created_at,
        type: 'promotion'
      });
    });

    // Recent blog posts
    const [recentBlogs] = await pool.execute(
      'SELECT id, title, "เผยแพร่บทความ" as action, created_at FROM blog_posts WHERE status = "published" ORDER BY created_at DESC LIMIT 2'
    );
    recentBlogs.forEach(b => {
      recentActivities.push({
        action: 'เผยแพร่บทความ',
        item: b.title,
        time: b.created_at,
        type: 'blog'
      });
    });

    // Recent events
    const [recentEvents] = await pool.execute(
      'SELECT id, title, "อัพเดทงานแสดงสินค้า" as action, updated_at as created_at FROM events ORDER BY updated_at DESC LIMIT 2'
    );
    recentEvents.forEach(e => {
      recentActivities.push({
        action: 'อัพเดทงานแสดงสินค้า',
        item: e.title,
        time: e.created_at,
        type: 'event'
      });
    });

    // Sort by time and get top 10
    recentActivities.sort((a, b) => new Date(b.time) - new Date(a.time));
    const topActivities = recentActivities.slice(0, 10).map(activity => ({
      action: activity.action,
      item: activity.item,
      time: formatTimeAgo(activity.time)
    }));

    res.json({
      success: true,
      data: {
        stats: {
          products: {
            total: productsCount,
            active: productsActive
          },
          events: {
            total: eventsCount,
            active: eventsActive
          },
          promotions: {
            total: promotionsCount,
            active: promotionsActive
          },
          blog: {
            total: blogCount,
            published: blogPublished
          },
          contacts: {
            total: contactCount,
            new: contactNew
          },
          hero: {
            total: heroCount,
            active: heroActive
          }
        },
        recentActivities: topActivities
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Helper function to format time ago
function formatTimeAgo(dateString) {
  if (!dateString) return 'ไม่ทราบเวลา';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return 'เมื่อสักครู่';
  } else if (diffMins < 60) {
    return `${diffMins} นาทีที่แล้ว`;
  } else if (diffHours < 24) {
    return `${diffHours} ชั่วโมงที่แล้ว`;
  } else if (diffDays < 7) {
    return `${diffDays} วันที่แล้ว`;
  } else {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

export default router;

