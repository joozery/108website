import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Get all blog posts (public or admin)
router.get('/', async (req, res) => {
  try {
    const { category, featured, limit = 10, offset = 0, status, all } = req.query;
    
    // Check if user is admin (from token)
    const authHeader = req.headers.authorization;
    let isAdmin = false;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.substring(7);
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        isAdmin = decoded.role === 'admin';
      } catch (e) {
        // Not authenticated or invalid token
      }
    }
    
    let query = 'SELECT * FROM blog_posts WHERE 1=1';
    const params = [];

    // If not admin, only show published posts
    if (!isAdmin && all !== 'true') {
      query += ' AND status = "published"';
    } else if (status && status !== 'all') {
      query += ' AND status = ?';
      params.push(status);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (featured === 'true') {
      query += ' AND featured = 1';
    }

    query += ' ORDER BY created_at DESC';
    
    // Use template literals for LIMIT and OFFSET to avoid "Incorrect arguments to mysqld_stmt_execute"
    if (limit) {
      const parsedLimit = parseInt(limit);
      const parsedOffset = parseInt(offset) || 0;
      query += ` LIMIT ${parsedLimit} OFFSET ${parsedOffset}`;
    }

    const [posts] = await pool.execute(query, params);
    
    res.json({ success: true, data: posts });
  } catch (error) {
    console.error('Get blog posts error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Get single blog post (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE id = ? AND status = "published"',
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    // Update views
    await pool.execute(
      'UPDATE blog_posts SET views = views + 1 WHERE id = ?',
      [id]
    );

    res.json({ success: true, data: posts[0] });
  } catch (error) {
    console.error('Get blog post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create blog post (admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      category,
      image_url,
      read_time,
      featured = false,
      status = 'draft',
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const [result] = await pool.execute(
      `INSERT INTO blog_posts 
       (title, excerpt, content, category, image_url, read_time, status, author_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, 
        excerpt || null, 
        content, 
        category || null, 
        image_url || null, 
        read_time || 5, 
        status, 
        req.user.id || null
      ]
    );

    const [newPost] = await pool.execute(
      'SELECT * FROM blog_posts WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ success: true, data: newPost[0] });
  } catch (error) {
    console.error('Create blog post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update blog post (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      excerpt,
      content,
      category,
      image_url,
      read_time,
      featured,
      status,
    } = req.body;

    // Check if post exists
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE id = ?',
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    // Build update query
    const updates = [];
    const params = [];

    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (excerpt !== undefined) {
      updates.push('excerpt = ?');
      params.push(excerpt);
    }
    if (content !== undefined) {
      updates.push('content = ?');
      params.push(content);
    }
    if (category !== undefined) {
      updates.push('category = ?');
      params.push(category);
    }
    if (image_url !== undefined) {
      updates.push('image_url = ?');
      params.push(image_url);
    }
    if (read_time !== undefined) {
      updates.push('read_time = ?');
      params.push(read_time);
    }
    if (featured !== undefined) {
      updates.push('featured = ?');
      params.push(featured);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);

    await pool.execute(
      `UPDATE blog_posts SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedPost] = await pool.execute(
      'SELECT * FROM blog_posts WHERE id = ?',
      [id]
    );

    res.json({ success: true, data: updatedPost[0] });
  } catch (error) {
    console.error('Update blog post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete blog post (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM blog_posts WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    res.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('Delete blog post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

