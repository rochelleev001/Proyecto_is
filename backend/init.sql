-- init.sql
CREATE DATABASE IF NOT EXISTS escuela_cocina;
USE escuela_cocina;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de talleres
CREATE TABLE IF NOT EXISTS talleres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    instructor VARCHAR(100),
    precio DECIMAL(10,2),
    duracion VARCHAR(50),
    imagen VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    taller_id INT,
    fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('pendiente', 'confirmada', 'cancelada') DEFAULT 'pendiente',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (taller_id) REFERENCES talleres(id)
);

-- Insertar datos de prueba
INSERT IGNORE INTO usuarios (id, nombre, email, password) VALUES 
(1, 'Rochelle Vargas', 'rochelleev@gmail.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.KB4s7e6JNZ1kM3dJkqk7u2a6Yz2QbO'), -- password: roch1234
(2, 'Usuario Test', 'test@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.KB4s7e6JNZ1kM3dJkqk7u2a6Yz2QbO');

INSERT IGNORE INTO talleres (id, nombre, descripcion, instructor, precio, duracion, imagen) VALUES 
(1, 'Taller de Pizza Italiana', 'Aprende a hacer auténtica pizza italiana desde cero', 'Chef Mario', 50.00, '2 horas', '/img/pizza.jpg'),
(2, 'Taller de Sushi Japonés', 'Domina el arte del sushi tradicional japonés', 'Chef Akio', 80.00, '3 horas', '/img/sushi.jpg'),
(3, 'Taller de Postres Franceses', 'Crema pastelera, macarons y éclairs profesionales', 'Chef Pierre', 60.00, '2.5 horas', '/img/postres.jpg');

INSERT IGNORE INTO reservas (usuario_id, taller_id, estado) VALUES 
(1, 1, 'confirmada'),
(1, 2, 'pendiente');

SELECT '✅ Base de datos inicializada correctamente' as status;