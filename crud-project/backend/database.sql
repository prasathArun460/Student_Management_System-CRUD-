
CREATE DATABASE IF NOT EXISTS crud_app;


USE crud_app;


CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO students (name, email, age) VALUES 
('John Doe', 'john@example.com', 20),
('Jane Smith', 'jane@example.com', 22);
