-- Script SQL para crear la base de datos y el usuario

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS salon_belleza_db;

-- Crear usuario sin contraseña (para desarrollo local)
CREATE USER IF NOT EXISTS 'api_user'@'localhost';

-- Otorgar permisos
GRANT ALL PRIVILEGES ON salon_belleza_db.* TO 'api_user'@'localhost';

-- Aplicar cambios
FLUSH PRIVILEGES;

-- Usar la base de datos
USE salon_belleza_db;

-- Las tablas se crean automáticamente con Sequelize sync()
