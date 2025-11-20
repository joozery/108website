import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all events (public)
router.get('/', async (req, res) => {
  try {
    const { status_type = 'active' } = req.query;
    
    let query = 'SELECT * FROM events WHERE 1=1';
    const params = [];

    if (status_type && status_type !== 'all') {
      query += ' AND status_type = ?';
      params.push(status_type);
    }

    query += ' ORDER BY created_at DESC';

    const [events] = await pool.execute(query, params);

    res.json({ success: true, data: events });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single event (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [events] = await pool.execute(
      'SELECT * FROM events WHERE id = ?',
      [id]
    );

    if (events.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ success: true, data: events[0] });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create event (admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      description,
      image_url,
      date,
      location,
      status,
      status_type = 'active',
    } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    try {
      const [result] = await pool.execute(
        `INSERT INTO events 
         (title, description, image_url, date, location, status, status_type)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          description || null,
          image_url || null,
          date || null,
          location || null,
          status || 'กำลังมาถึง',
          status_type,
        ]
      );

      const [newEvent] = await pool.execute(
        'SELECT * FROM events WHERE id = ?',
        [result.insertId]
      );

      res.status(201).json({ success: true, data: newEvent[0] });
    } catch (dbError) {
      console.error('Database error:', dbError);
      console.error('SQL Error details:', dbError.message);
      throw dbError;
    }

  } catch (error) {
    console.error('Create event error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Update event (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if event exists
    const [events] = await pool.execute(
      'SELECT * FROM events WHERE id = ?',
      [id]
    );

    if (events.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Build update query
    const updates = [];
    const params = [];

    const allowedFields = [
      'title', 'description', 'image_url', 'date', 'location', 'status', 'status_type'
    ];

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        updates.push(`${field} = ?`);
        params.push(updateData[field]);
      }
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);

    await pool.execute(
      `UPDATE events SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedEvent] = await pool.execute(
      'SELECT * FROM events WHERE id = ?',
      [id]
    );

    res.json({ success: true, data: updatedEvent[0] });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete event (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM events WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

