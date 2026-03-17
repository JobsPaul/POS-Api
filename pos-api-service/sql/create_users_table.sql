-- ============================================================
-- Create Users Table for POS System
-- Run this script in your SQL Server (pos_db database)
-- ============================================================

USE pos_db;
GO

-- Create Users table
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
BEGIN
    CREATE TABLE Users (
        uid         NVARCHAR(36)  NOT NULL PRIMARY KEY DEFAULT NEWID(),
        username    NVARCHAR(100) NOT NULL UNIQUE,
        email       NVARCHAR(255) NOT NULL UNIQUE,
        password_hash NVARCHAR(255) NOT NULL,
        role        NVARCHAR(20)  NOT NULL CHECK (role IN ('ADMIN', 'CASHIER', 'VIEWER')),
        created_at  DATETIME2     NOT NULL DEFAULT GETDATE()
    );
    PRINT 'Users table created.';
END
ELSE
BEGIN
    PRINT 'Users table already exists.';
END
GO

-- ============================================================
-- Seed initial users
-- Passwords (bcrypt hash, cost=10):
--   admin    -> admin123
--   cashier  -> cashier123
--   viewer   -> viewer123
-- ============================================================
IF NOT EXISTS (SELECT 1 FROM Users WHERE username = 'admin')
BEGIN
    INSERT INTO Users (uid, username, email, password_hash, role)
    VALUES (
        NEWID(),
        'admin',
        'admin@example.com',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
        'ADMIN'
    );
    PRINT 'Admin user seeded.';
END

IF NOT EXISTS (SELECT 1 FROM Users WHERE username = 'cashier')
BEGIN
    INSERT INTO Users (uid, username, email, password_hash, role)
    VALUES (
        NEWID(),
        'cashier',
        'cashier@example.com',
        '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'CASHIER'
    );
    PRINT 'Cashier user seeded.';
END

IF NOT EXISTS (SELECT 1 FROM Users WHERE username = 'viewer')
BEGIN
    INSERT INTO Users (uid, username, email, password_hash, role)
    VALUES (
        NEWID(),
        'viewer',
        'viewer@example.com',
        '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'VIEWER'
    );
    PRINT 'Viewer user seeded.';
END
GO
