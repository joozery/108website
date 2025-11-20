-- Initialize database with default admin user
-- Password: admin123 (will be hashed on first login)

USE 108alunet_db;

-- Insert or update default admin user
INSERT INTO admin_users (email, password, name, role) 
VALUES ('admin@108alunet.com', 'admin123', 'Admin User', 'admin')
ON DUPLICATE KEY UPDATE 
  name = 'Admin User',
  role = 'admin';

-- Note: Password will be automatically hashed on first login

