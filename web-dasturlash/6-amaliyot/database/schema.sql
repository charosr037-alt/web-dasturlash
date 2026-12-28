
CREATE DATABASE zarafshon_kafe;

USE zarafshon_kafe;

-- 1-jadval: kategoriyalar
CREATE TABLE kategoriyalar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nomi VARCHAR(100) NOT NULL
);

-- 2-jadval: taomlar
CREATE TABLE taomlar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nomi VARCHAR(150) NOT NULL,
    narx DECIMAL(12,2) NOT NULL,
    kategoriya_id INT NOT NULL,
    mavjud BOOLEAN DEFAULT TRUE,
    yaratilgan DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (kategoriya_id)
    REFERENCES kategoriyalar(id)
);
