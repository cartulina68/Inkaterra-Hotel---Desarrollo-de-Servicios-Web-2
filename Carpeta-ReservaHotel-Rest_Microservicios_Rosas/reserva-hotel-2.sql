-- =========================================================
-- BASE DE DATOS: reserva-hotel-2
-- =========================================================
CREATE DATABASE IF NOT EXISTS `reserva_hotel_2`;
USE `reserva_hotel_2`;

-- =========================
-- TABLA ROLES
-- =========================
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO roles (nombre_rol) VALUES 
('ADMIN'),
('USER');

-- =========================
-- TABLA USUARIO
-- =========================
CREATE TABLE IF NOT EXISTS usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Contraseñas de ejemplo (sin cifrar para simplicidad)
INSERT INTO usuario (name, email, password) VALUES
('Juan Pérez', 'juan.perez@admin.com', 'admin123'),
('María López', 'maria.lopez@user.com', 'user123');

-- =========================
-- TABLA USUARIOS_ROLES
-- =========================
CREATE TABLE IF NOT EXISTS usuarios_roles (
    id_usuario INT NOT NULL,
    id_rol INT NOT NULL,
    PRIMARY KEY (id_usuario, id_rol),
    FOREIGN KEY (id_usuario) REFERENCES usuario(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (id_rol) REFERENCES roles(id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- Relación de ejemplo: Juan -> ADMIN, María -> USER
INSERT INTO usuarios_roles (id_usuario, id_rol) VALUES
(1, 1),  
(2, 2);
