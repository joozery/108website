import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all promotions (public)
router.get('/', async (req, res) => {
  try {
    const { status = 'active' } = req.query;
    
    let query = 'SELECT * FROM promotions WHERE 1=1';
    const params = [];

    if (status && status !== 'all') {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const [promotions] = await pool.execute(query, params);

    // Parse JSON fields
    const formattedPromotions = promotions.map(promo => {
      const formatted = { ...promo };
      if (promo.terms) {
        try {
          formatted.terms = typeof promo.terms === 'string' ? JSON.parse(promo.terms) : promo.terms;
        } catch (e) {
          formatted.terms = [];
        }
      } else {
        formatted.terms = [];
      }
      if (promo.benefits) {
        try {
          formatted.benefits = typeof promo.benefits === 'string' ? JSON.parse(promo.benefits) : promo.benefits;
        } catch (e) {
          formatted.benefits = [];
        }
      } else {
        formatted.benefits = [];
      }
      return formatted;
    });

    res.json({ success: true, data: formattedPromotions });
  } catch (error) {
    console.error('Get promotions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single promotion (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [promotions] = await pool.execute(
      'SELECT * FROM promotions WHERE id = ?',
      [id]
    );

    if (promotions.length === 0) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    // Parse JSON fields
    const promo = promotions[0];
    if (promo.terms) {
      try {
        promo.terms = typeof promo.terms === 'string' ? JSON.parse(promo.terms) : promo.terms;
      } catch (e) {
        promo.terms = [];
      }
    } else {
      promo.terms = [];
    }
    if (promo.benefits) {
      try {
        promo.benefits = typeof promo.benefits === 'string' ? JSON.parse(promo.benefits) : promo.benefits;
      } catch (e) {
        promo.benefits = [];
      }
    } else {
      promo.benefits = [];
    }

    res.json({ success: true, data: promo });
  } catch (error) {
    console.error('Get promotion error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create promotion (admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      description,
      full_description,
      image_url,
      discount_percent,
      badge,
      start_date,
      end_date,
      terms,
      benefits,
      status = 'active',
    } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [result] = await pool.execute(
      `INSERT INTO promotions 
       (title, description, full_description, image_url, discount_percent, badge, start_date, end_date, terms, benefits, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        full_description || null,
        image_url || null,
        discount_percent || 0,
        badge || null,
        start_date || null,
        end_date || null,
        terms ? JSON.stringify(terms) : null,
        benefits ? JSON.stringify(benefits) : null,
        status,
      ]
    );

    const [newPromotion] = await pool.execute(
      'SELECT * FROM promotions WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ success: true, data: newPromotion[0] });
  } catch (error) {
    console.error('Create promotion error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update promotion (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if promotion exists
    const [promotions] = await pool.execute(
      'SELECT * FROM promotions WHERE id = ?',
      [id]
    );

    if (promotions.length === 0) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    // Build update query
    const updates = [];
    const params = [];

    const allowedFields = [
      'title', 'description', 'full_description', 'image_url', 'discount_percent',
      'badge', 'start_date', 'end_date', 'terms', 'benefits', 'status'
    ];

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        updates.push(`${field} = ?`);
        // Handle JSON fields
        if (field === 'terms' || field === 'benefits') {
          params.push(updateData[field] ? JSON.stringify(updateData[field]) : null);
        } else {
          params.push(updateData[field]);
        }
      }
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);

    await pool.execute(
      `UPDATE promotions SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedPromotion] = await pool.execute(
      'SELECT * FROM promotions WHERE id = ?',
      [id]
    );

    res.json({ success: true, data: updatedPromotion[0] });
  } catch (error) {
    console.error('Update promotion error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete promotion (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM promotions WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Promotion not found' });
    }

    res.json({ success: true, message: 'Promotion deleted successfully' });
  } catch (error) {
    console.error('Delete promotion error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

