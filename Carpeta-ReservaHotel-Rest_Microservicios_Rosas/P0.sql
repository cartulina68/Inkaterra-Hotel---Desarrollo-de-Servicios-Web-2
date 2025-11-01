CREATE DATABASE IF NOT EXISTS `reserva-hotel-1`;
USE `reserva-hotel-1`;

-- =========================
-- TABLA CLIENTE
-- =========================
CREATE TABLE cliente (
    idcliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    dni VARCHAR(20) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    nacionalidad VARCHAR(50),
    usuarioid INT
);

INSERT INTO cliente (nombre, apellido, dni, telefono, nacionalidad, usuarioid) VALUES
('Juan', 'Perez', '12345678', '987654321', 'Peru', 1),
('Maria', 'Lopez', '87654321', '987123456', 'Chile', 2);

-- =========================
-- TABLA HABITACION
-- =========================
CREATE TABLE habitacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numerohabitacion VARCHAR(20) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    preciopornoche DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    descripcion VARCHAR(100) NOT NULL,
    imagen VARCHAR(255)
);

-- Solo habitaciones 101–108 con imágenes
INSERT INTO habitacion (numerohabitacion, tipo, preciopornoche, estado, descripcion, imagen) VALUES
('101', 'Simple', 120.00, 'Disponible', 'Habitación simple con baño privado', 'https://i.pinimg.com/originals/45/e6/31/45e631ed4311d6c1347b10365dad2eb6.jpg'),
('102', 'Doble', 180.00, 'Ocupada', 'Habitación doble con vista al mar', 'https://i.pinimg.com/474x/dc/49/36/dc4936d09c533c403363f0c28d500466.jpg'),
('103', 'Simple', 130.00, 'Disponible', 'Habitación simple con baño privado y escritorio', 'https://png.pngtree.com/background/20230617/original/pngtree-modern-luxury-bedroom-suite-in-a-resort-with-bathroom-a-3d-picture-image_3703993.jpg'),
('104', 'Doble', 190.00, 'Disponible', 'Habitación doble con vista al jardín', 'https://thumbs.dreamstime.com/b/dormitorio-moderno-con-vistas-al-jard%C3%ADn-de-estilo-tropical-rendimientos-d-habitaci%C3%B3n-moderna-las-habitaciones-tienen-suelos-228672261.jpg'),
('105', 'Suite', 300.00, 'Disponible', 'Suite con jacuzzi y balcón privado', 'https://i.pinimg.com/736x/53/e0/b6/53e0b6bfb17cf024a5beb3d5c427eae4.jpg'),
('106', 'Triple', 220.00, 'Disponible', 'Habitación triple con TV y minibar', 'https://png.pngtree.com/background/20230626/original/pngtree-gorgeous-hotel-room-suite-with-television-in-3d-rendering-picture-image_4057082.jpg'),
('107', 'Matrimonial', 250.00, 'Disponible', 'Habitación matrimonial con cama king size', 'https://i.pinimg.com/originals/52/18/a7/5218a738ab37026e7147c9e1692f2b47.jpg'),
('108', 'Simple', 125.00, 'Disponible', 'Habitación simple con aire acondicionado', 'https://img.freepik.com/foto-gratis/pequeno-interior-habitacion-hotel-cama-doble-bano_1262-12489.jpg?semt=ais_hybrid&w=740&q=80');

-- =========================
-- TABLA RESERVA
-- =========================
CREATE TABLE reserva (
    reservaid INT AUTO_INCREMENT PRIMARY KEY,
    fechainicio DATE NOT NULL,
    fechafin DATE NOT NULL,
    estado VARCHAR(20) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    habitacionid INT,
    clienteid INT,
    FOREIGN KEY (habitacionid) REFERENCES habitacion(id) ON DELETE SET NULL,
    FOREIGN KEY (clienteid) REFERENCES cliente(idcliente) ON DELETE SET NULL
);

INSERT INTO reserva (fechainicio, fechafin, estado, total, habitacionid, clienteid) VALUES
('2025-10-20', '2025-10-22', 'Reservado', 240.00, 1, 1),
('2025-10-25', '2025-10-27', 'Reservado', 360.00, 2, 2);
