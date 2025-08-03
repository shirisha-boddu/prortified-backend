-- INSERT INTO assets (ticker, name, asset_type, current_price) VALUES
-- ('AAPL', 'Apple Inc.', 'stock', 190.45),
-- ('USTB', 'US Treasury Bond', 'bond', 102.35),
-- ('SBI-MF', 'SBI Mutual Fund', 'mutual fund', 54.25),
-- ('NIP-ETF', 'Nippon India ETF Gold', 'ETF', 45.10),
-- ('CASH', 'Cash Reserve', 'cash', 1.00);


-- INSERT INTO Transactions (asset_id, transaction_type, quantity, price) VALUES
-- (1, 'buy', 10, 180.00),   -- Bought 10 Apple shares
-- (1, 'sell', 5, 195.00),   -- Sold 5 Apple shares
-- (2, 'buy', 3, 100.00),    -- Bought 3 Bonds
-- (3, 'buy', 50, 50.00),    -- Bought Mutual Funds
-- (4, 'buy', 20, 44.00);    -- Bought ETF


-- INSERT INTO Performance_Snapshots (ss_date, total_value, cash_balance) VALUES
-- ('2025-06-01', 5200.00, 1200.00),
-- ('2025-07-01', 5350.00, 1000.00),
-- ('2025-08-01', 5600.00, 1500.00);


-- INSERT INTO portfolio_items (asset_id, quantity, avg_buy_price, purchase_date) VALUES
-- (1, 5, 180.00, '2025-07-15'),  -- Apple shares
-- (2, 3, 100.00, '2025-07-10'),  -- Bond
-- (3, 50, 50.00, '2025-07-01'),  -- MF
-- (4, 20, 44.00, '2025-06-20');  -- ETF
select * from assets;
-- select * from performance_snapshots;
-- select * from portfolio_items;
-- select * from transactions;