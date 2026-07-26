CREATE DATABASE farmerdb;
USE FarmerDB;

CREATE TABLE members (
    member_id VARCHAR(10) PRIMARY KEY,
    member_name VARCHAR(100) NOT NULL,
    village VARCHAR(100),
    phone VARCHAR(15),
    joining_date DATE
);

CREATE TABLE collections (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id VARCHAR(10) NOT NULL,
    produce VARCHAR(50) NOT NULL,
    quantity_kg DECIMAL(8,2),
    rate DECIMAL(8,2),
    amount DECIMAL(10,2),
    collection_date DATE,
    payment_status ENUM('Paid', 'Pending') DEFAULT 'Pending',

    CONSTRAINT fk_member
    FOREIGN KEY (member_id)
    REFERENCES members(member_id)
);

INSERT INTO members
(member_id, member_name, village, phone, joining_date)
VALUES
('M001','Ramesh Kumar','Kanchipuram','9876543210','2022-05-10'),
('M002','Priya Devi','Vellore','9876543211','2023-01-15'),
('M003','Arjun Kumar','Salem','9876543212','2021-09-05'),
('M004','Lakshmi','Madurai','9876543213','2022-12-18'),
('M005','Suresh','Coimbatore','9876543214','2023-03-20'),
('M006','Karthik','Trichy','9876543215','2022-11-11'),
('M007','Anitha','Erode','9876543216','2024-01-09'),
('M008','Priya Devi','Thanjavur','9876543217','2023-08-15'),
('M009','Mohan','Namakkal','9876543218','2022-07-25'),
('M010','Divya','Karur','9876543219','2024-04-01');

INSERT INTO collections
(member_id, produce, quantity_kg, rate, amount, collection_date, payment_status)
VALUES
('M001','Rice',120,35,4200,'2026-07-01','Paid'),
('M002','Tomato',80,25,2000,'2026-07-02','Pending'),
('M003','Milk',18,60,1080,'2026-07-03','Paid'),
('M004','Onion',95,28,2660,'2026-07-04','Pending'),
('M005','Potato',150,22,3300,'2026-07-05','Paid'),
('M006','Groundnut',65,55,3575,'2026-07-06','Pending'),
('M007','Rice',90,35,3150,'2026-07-07','Paid'),
('M008','Tomato',42,25,1050,'2026-07-08','Pending'),
('M009','Milk',25,60,1500,'2026-07-09','Paid'),
('M010','Onion',110,28,3080,'2026-07-10','Pending'),
('M001','Potato',55,22,1210,'2026-07-11','Paid'),
('M002','Rice',140,35,4900,'2026-07-12','Pending'),
('M003','Groundnut',40,55,2200,'2026-07-13','Paid'),
('M004','Milk',20,60,1200,'2026-07-14','Pending'),
('M005','Tomato',75,25,1875,'2026-07-15','Paid'),
('M006','Rice',160,35,5600,'2026-07-16','Pending'),
('M007','Onion',60,28,1680,'2026-07-17','Paid'),
('M008','Potato',130,22,2860,'2026-07-18','Pending'),
('M009','Groundnut',48,55,2640,'2026-07-19','Paid'),
('M010','Rice',100,35,3500,'2026-07-20','Pending');

INSERT INTO collections
(member_id, produce, quantity_kg, rate, amount, collection_date, payment_status)
VALUES
('M001','Rice',50,35,1750,'2019-06-15','Paid');

INSERT INTO collections
(member_id, produce, quantity_kg, rate, amount, collection_date, payment_status)
VALUES
('M002','Tomato',NULL,25,NULL,'2026-07-21','Pending');

SELECT
    c.entry_id,
    m.member_name,
    c.produce,
    c.quantity_kg,
    c.rate,
    c.amount,
    c.date,
    c.payment_status
FROM collections c
JOIN members m
ON c.member_id = m.member_id;

ALTER TABLE collections
RENAME COLUMN date TO date;