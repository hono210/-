CREATE TABLE IF NOT EXISTS carriers (
    carrier_id INTEGER PRIMARY KEY,
    carrier_name VARCHAR(32) NOT NULL
);

CREATE TABLE IF NOT EXISTS data_allowances (
    data_id INTEGER PRIMARY KEY,
    data_amount VARCHAR(32) NOT NULL,
    -- CHECK制約で「無制限」か「0より大きく000未満の数値」のみを許可
    CONSTRAINT chk_data_amount_decimal CHECK (
        data_amount = '無制限' 
        OR (
            -- 1. 整数または小数（例: 5, 10.5, 0.2）の形式にマッチするかチェック
            data_amount ~ '^[0-9]+(\.[0-9]+)?$' 
            -- 2. 値の範囲をチェック
            AND data_amount::NUMERIC > 0 
            AND data_amount::NUMERIC < 1000
        )
    )
);

CREATE TABLE IF NOT EXISTS plans (
    plan_id INTEGER PRIMARY KEY,
    carrier_id INTEGER NOT NULL,
    plan_name VARCHAR(255) NOT NULL,
);

CREATE TABLE IF NOT EXISTS pricing_plans (
    plan_id INTEGER NOT NULL,
    data_id INTEGER NOT NULL,
    monthly_fee INTEGER NOT NULL,
    PRIMARY KEY (plan_id, data_id),

);