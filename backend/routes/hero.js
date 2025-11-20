import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all hero sections (public)
router.get('/', async (req, res) => {
  try {
    const [sections] = await pool.execute(
      'SELECT * FROM hero_sections WHERE status = "active" ORDER BY order_index ASC'
    );
    
    res.json({ success: true, data: sections });
  } catch (error) {
    console.error('Get hero sections error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create hero section (admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { title, subtitle, image_url, button_text, button_link, order_index, status = 'active' } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO hero_sections (title, subtitle, image_url, button_text, button_link, order_index, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, subtitle, image_url, button_text, button_link, order_index || 0, status]
    );

    const [newSection] = await pool.execute(
      'SELECT * FROM hero_sections WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ success: true, data: newSection[0] });
  } catch (error) {
    console.error('Create hero section error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update hero section (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, image_url, button_text, button_link, order_index, status } = req.body;

    const updates = [];
    const params = [];

    if (title !== undefined) { updates.push('title = ?'); params.push(title); }
    if (subtitle !== undefined) { updates.push('subtitle = ?'); params.push(subtitle); }
    if (image_url !== undefined) { updates.push('image_url = ?'); params.push(image_url); }
    if (button_text !== undefined) { updates.push('button_text = ?'); params.push(button_text); }
    if (button_link !== undefined) { updates.push('button_link = ?'); params.push(button_link); }
    if (order_index !== undefined) { updates.push('order_index = ?'); params.push(order_index); }
    if (status !== undefined) { updates.push('status = ?'); params.push(status); }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);

    await pool.execute(
      `UPDATE hero_sections SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedSection] = await pool.execute(
      'SELECT * FROM hero_sections WHERE id = ?',
      [id]
    );

    res.json({ success: true, data: updatedSection[0] });
  } catch (error) {
    console.error('Update hero section error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete hero section (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM hero_sections WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Hero section not found' });
    }

    res.json({ success: true, message: 'Hero section deleted successfully' });
  } catch (error) {
    console.error('Delete hero section error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

