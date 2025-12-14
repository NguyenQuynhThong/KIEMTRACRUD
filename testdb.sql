-- tao database
CREATE DATABASE testdb;
USE testdb;

-- tao bang san pham
CREATE table products (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
price INT
);

-- them san pham 
INSERT INTO products (name, price) VALUES
('but bi',5000),
('sach',10000);

select *from products;