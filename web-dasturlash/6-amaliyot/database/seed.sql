
USE zarafshon_kafe;

-- Kategoriyalar
INSERT INTO kategoriyalar (nomi) VALUES
('Milliy taomlar'),
('Salatlar'),
('Ichimliklar'),
('Shirinliklar');

-- Taomlar
INSERT INTO taomlar
(nomi, narx, kategoriya_id, mavjud)
VALUES
('Osh', 35000, 1, TRUE),
('Manti', 30000, 1, TRUE),
('Lagmon', 32000, 1, TRUE),
('Shashlik', 25000, 1, TRUE),
('Norin', 28000, 1, TRUE),
('Chuchvara', 27000, 1, TRUE),
('Achchiq-chuchuk', 12000, 2, TRUE),
('Olivye', 18000, 2, TRUE),
('Sezar', 25000, 2, TRUE),
('Suzma', 10000, 2, TRUE),
('Coca-Cola', 12000, 3, TRUE),
('Fanta', 12000, 3, TRUE),
('Choy', 5000, 3, TRUE),
('Medovik', 20000, 4, TRUE),
('Napoleon', 22000, 4, TRUE);
