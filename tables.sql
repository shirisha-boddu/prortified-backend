create database Portfolio_Manager;
use Portfolio_Manager;
CREATE TABLE assets (
    asset_id INT PRIMARY KEY AUTO_INCREMENT,
    ticker VARCHAR(100)  NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    asset_type ENUM('stock', 'bond', 'mutual fund', 'ETF', 'cash') NOT NULL,
    current_price DECIMAL(10,2)
);

create table Transactions(
transaction_id INT primary key AUTO_INCREMENT,
asset_id INT NOT NULL,
transaction_type ENUM('buy','sell') NOT NULL,
quantity INT NOT NULL,
price DECIMAL(10,2) NOT NULL,
transaction_date TIMESTAMP DEFAULT current_timestamp,
FOREIGN KEY (asset_id) REFERENCES assets(asset_id)
);
create table Performance_Snapshots(
 ss_id INT primary key auto_increment,
 ss_date DATE NOT NULL,
 total_value DECIMAL(12,2) NOT NULL,
 cash_balance DECIMAL(12,2)
 );

CREATE TABLE portfolio_items (
    item_id INT PRIMARY KEY AUTO_INCREMENT,
    asset_id INT NOT NULL,
    quantity INT NOT NULL,
    avg_buy_price DECIMAL(10,2),
    purchase_date DATE,
    FOREIGN KEY (asset_id) REFERENCES assets(asset_id)
);









