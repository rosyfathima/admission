CREATE DATABASE admission;

USE admission;

CREATE TABLE admission (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    phonenumber VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
select*from admission