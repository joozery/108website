# 108 Alu-Net Backend API

Backend API สำหรับเว็บไซต์ 108 Alu-Net

## เทคโนโลยีที่ใช้

- **Node.js** + **Express.js** - Web framework
- **MySQL** - Database
- **Cloudinary** - Image upload และ storage
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## การติดตั้ง

1. ติดตั้ง dependencies:
```bash
cd backend
npm install
```

2. สร้างไฟล์ `.env` จาก `.env.example`:
```bash
cp .env.example .env
```

3. ตั้งค่า database:
```bash
# เชื่อมต่อ MySQL และรัน schema
mysql -h 145.223.21.117 -u debian-sys-maint -p < database/schema.sql
```

4. เริ่มต้น server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (requires auth)

### Blog
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single blog post
- `POST /api/blog` - Create blog post (admin only)
- `PUT /api/blog/:id` - Update blog post (admin only)
- `DELETE /api/blog/:id` - Delete blog post (admin only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Upload
- `POST /api/upload/image` - Upload single image (admin only)
- `POST /api/upload/images` - Upload multiple images (admin only)
- `DELETE /api/upload/image/:publicId` - Delete image (admin only)

### Hero Sections
- `GET /api/hero` - Get all hero sections
- `POST /api/hero` - Create hero section (admin only)
- `PUT /api/hero/:id` - Update hero section (admin only)
- `DELETE /api/hero/:id` - Delete hero section (admin only)

### Contact
- `POST /api/contact` - Submit contact message
- `GET /api/contact` - Get all messages (admin only)
- `PUT /api/contact/:id` - Update message status (admin only)

## Authentication

ใช้ JWT token สำหรับ authentication:

1. Login ที่ `/api/auth/login` เพื่อรับ token
2. ส่ง token ใน header: `Authorization: Bearer <token>`

## Database Schema

ดูไฟล์ `database/schema.sql` สำหรับโครงสร้าง database

## Environment Variables

- `DB_HOST` - MySQL host
- `DB_USER` - MySQL user
- `DB_PASSWORD` - MySQL password
- `DB_NAME` - Database name
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `JWT_SECRET` - JWT secret key
- `PORT` - Server port (default: 5000)

## Default Admin Account

- Email: `admin@108alunet.com`
- Password: `admin123`

**⚠️ ควรเปลี่ยน password ทันทีหลังจากติดตั้งครั้งแรก!**

