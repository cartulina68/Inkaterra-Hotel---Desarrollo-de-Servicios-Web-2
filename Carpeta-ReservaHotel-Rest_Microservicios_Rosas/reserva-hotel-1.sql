CREATE DATABASE IF NOT EXISTS `reserva_hotel_1`;
USE `reserva_hotel_1`;

-- =========================
-- TABLA CLIENTE
-- =========================
CREATE TABLE IF NOT EXISTS cliente (
    idcliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    dni VARCHAR(20) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    nacionalidad VARCHAR(50),
    email VARCHAR(100),
    usuarioid INT
);

INSERT INTO cliente (nombre, apellido, dni, telefono, nacionalidad, email, usuarioid) VALUES
('Juan', 'Perez', '12345678', '987654321', 'Peru', 'juan.perez@example.com', 1),
('Maria', 'Lopez', '87654321', '987123456', 'Chile', 'maria.lopez@example.com', 2);

-- =========================
-- TABLA HABITACION
-- =========================
CREATE TABLE IF NOT EXISTS habitacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numerohabitacion VARCHAR(20) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    preciopornoche DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    descripcion VARCHAR(100) NOT NULL,
    imagen VARCHAR(255)
);

INSERT INTO habitacion (numerohabitacion, tipo, preciopornoche, estado, descripcion, imagen) VALUES
('101', 'Simple', 120.00, 'Disponible', 'Habitación simple con baño privado', 'https://i.pinimg.com/originals/45/e6/31/45e631ed4311d6c1347b10365dad2eb6.jpg'),
('102', 'Doble', 180.00, 'Ocupada', 'Habitación doble con vista al mar', 'https://i.pinimg.com/474x/dc/49/36/dc4936d09c533c403363f0c28d500466.jpg');

-- =========================
-- TABLA RESERVA
-- =========================
CREATE TABLE IF NOT EXISTS reserva (
    reservaid INT AUTO_INCREMENT PRIMARY KEY,
    fechainicio DATE NOT NULL,
    fechafin DATE NOT NULL,
    estado VARCHAR(20) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    cantidad_personas INT,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    email VARCHAR(100),
    telefono VARCHAR(20),
    habitacionid INT NULL,
    clienteid INT NULL,
    FOREIGN KEY (habitacionid) REFERENCES habitacion(id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (clienteid) REFERENCES cliente(idcliente) ON DELETE SET NULL ON UPDATE CASCADE
);

INSERT INTO reserva (fechainicio, fechafin, estado, total, cantidad_personas, nombre, apellido, email, telefono, habitacionid, clienteid)
VALUES
('2025-10-20', '2025-10-22', 'Reservado', 240.00, 2, 'Juan', 'Perez', 'juan.perez@example.com', '987654321', 1, 1),
('2025-10-25', '2025-10-27', 'Reservado', 360.00, 3, 'Maria', 'Lopez', 'maria.lopez@example.com', '987123456', 2, 2);
