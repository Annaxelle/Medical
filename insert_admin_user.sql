-- Insert admin user for testing
-- Password is 'admin123' hashed with BCrypt
INSERT INTO users (id, email, password_hash, first_name, last_name, employee_id, role, department, position, is_active, email_verified, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'admin@dmshospital.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'System', 'Administrator', 'ADMIN001', 'ADMIN', 'IT', 'System Administrator', true, true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

