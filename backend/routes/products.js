import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all products (public)
router.get('/', async (req, res) => {
  try {
    const { category, status = 'active', limit = 50, offset = 0 } = req.query;
    
    // Ensure limit and offset are integers
    const limitInt = parseInt(limit, 10) || 50;
    const offsetInt = parseInt(offset, 10) || 0;
    
    let query = 'SELECT * FROM products WHERE status = ?';
    const params = [status];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    // Use template literal for LIMIT and OFFSET to avoid parameter binding issues
    query += ` ORDER BY created_at DESC LIMIT ${limitInt} OFFSET ${offsetInt}`;

    const [products] = await pool.execute(query, params);
    
    // Parse JSON fields with error handling
    // Note: mysql2 may auto-parse JSON fields, so we check type first
    const formattedProducts = products.map(product => {
      const formatted = { ...product };
      
      // Handle images
      if (product.images !== null && product.images !== undefined) {
        if (typeof product.images === 'string') {
          try {
            formatted.images = JSON.parse(product.images);
          } catch (e) {
            console.error('Error parsing images for product:', product.id, e);
            formatted.images = [];
          }
        } else if (Array.isArray(product.images)) {
          formatted.images = product.images;
        } else {
          formatted.images = [];
        }
      } else {
        formatted.images = [];
      }
      
      // Handle specifications
      if (product.specifications !== null && product.specifications !== undefined) {
        if (typeof product.specifications === 'string') {
          try {
            formatted.specifications = JSON.parse(product.specifications);
          } catch (e) {
            console.error('Error parsing specifications for product:', product.id, e);
            formatted.specifications = {};
          }
        } else if (typeof product.specifications === 'object' && !Array.isArray(product.specifications)) {
          formatted.specifications = product.specifications;
        } else {
          formatted.specifications = {};
        }
      } else {
        formatted.specifications = {};
      }
      
      // Handle features
      if (product.features !== null && product.features !== undefined) {
        if (typeof product.features === 'string') {
          try {
            formatted.features = JSON.parse(product.features);
          } catch (e) {
            console.error('Error parsing features for product:', product.id, e);
            formatted.features = [];
          }
        } else if (Array.isArray(product.features)) {
          formatted.features = product.features;
        } else {
          formatted.features = [];
        }
      } else {
        formatted.features = [];
      }
      
      return formatted;
    });

    res.json({ success: true, data: formattedProducts });
  } catch (error) {
    console.error('Get products error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ error: 'Internal server error', details: process.env.NODE_ENV === 'development' ? error.message : undefined });
  }
});

// Get single product (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [products] = await pool.execute(
      'SELECT * FROM products WHERE id = ? OR slug = ?',
      [id, id]
    );

    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const product = products[0];
    try {
      product.images = product.images ? (typeof product.images === 'string' ? JSON.parse(product.images) : product.images) : [];
      product.specifications = product.specifications ? (typeof product.specifications === 'string' ? JSON.parse(product.specifications) : product.specifications) : {};
      product.features = product.features ? (typeof product.features === 'string' ? JSON.parse(product.features) : product.features) : [];
    } catch (parseError) {
      console.error('Error parsing JSON for product:', product.id, parseError);
      product.images = [];
      product.specifications = {};
      product.features = [];
    }

    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create product (admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const {
      name,
      slug,
      category,
      description,
      price,
      original_price,
      discount,
      rating,
      reviews,
      image_url,
      images,
      specifications,
      features,
      badge,
      status = 'active',
    } = req.body;

    if (!name || !slug) {
      return res.status(400).json({ error: 'Name and slug are required' });
    }

    const [result] = await pool.execute(
      `INSERT INTO products 
       (name, slug, category, description, price, original_price, discount, rating, reviews, 
        image_url, images, specifications, features, badge, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        slug,
        category,
        description,
        price,
        original_price,
        discount || 0,
        rating || 0,
        reviews || 0,
        image_url,
        images ? JSON.stringify(images) : null,
        specifications ? JSON.stringify(specifications) : null,
        features ? JSON.stringify(features) : null,
        badge || null,
        status,
      ]
    );

    const [newProduct] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [result.insertId]
    );

    const product = newProduct[0];
    try {
      product.images = product.images ? (typeof product.images === 'string' ? JSON.parse(product.images) : product.images) : [];
      product.specifications = product.specifications ? (typeof product.specifications === 'string' ? JSON.parse(product.specifications) : product.specifications) : {};
      product.features = product.features ? (typeof product.features === 'string' ? JSON.parse(product.features) : product.features) : [];
    } catch (parseError) {
      console.error('Error parsing JSON for new product:', parseError);
      product.images = [];
      product.specifications = {};
      product.features = [];
    }

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    console.error('Create product error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Product slug already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if product exists
    const [products] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (products.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Build update query
    const updates = [];
    const params = [];

    const allowedFields = [
      'name', 'slug', 'category', 'description', 'price', 'original_price',
      'discount', 'rating', 'reviews', 'image_url', 'images', 'specifications',
      'features', 'badge', 'status'
    ];

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        if (['images', 'specifications', 'features'].includes(field)) {
          updates.push(`${field} = ?`);
          params.push(JSON.stringify(updateData[field]));
        } else {
          updates.push(`${field} = ?`);
          params.push(updateData[field]);
        }
      }
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(id);

    await pool.execute(
      `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedProduct] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    const product = updatedProduct[0];
    try {
      product.images = product.images ? (typeof product.images === 'string' ? JSON.parse(product.images) : product.images) : [];
      product.specifications = product.specifications ? (typeof product.specifications === 'string' ? JSON.parse(product.specifications) : product.specifications) : {};
      product.features = product.features ? (typeof product.features === 'string' ? JSON.parse(product.features) : product.features) : [];
    } catch (parseError) {
      console.error('Error parsing JSON for updated product:', parseError);
      product.images = [];
      product.specifications = {};
      product.features = [];
    }

    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM products WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

