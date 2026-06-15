const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.POSTGRES_USER || 'user',
  password: process.env.POSTGRES_PASSWORD || 'password',
  host: process.env.POSTGRES_HOST || 'db',
  port: process.env.POSTGRES_PORT || 5432,
  database: process.env.POSTGRES_DB || 'task_db'
});

app.get('/health', (req, res) => res.json({ status: 'OK' }));

// 最小: 一覧取得
app.get('/api/data_allowances', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM data_allowances'
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch table data' });
  }
});

// plans テーブルへ1件追加（plan_idはDBの自動採番に任せる）
app.post('/api/plans', async (req, res) => {
  try {
    // req.body からは carrier_id と plan_name のみを受け取る
    const { carrier_id, plan_name } = req.body;

    const result = await pool.query(
      'INSERT INTO plans (carrier_id, plan_name) VALUES ($1, $2) RETURNING *',
      [carrier_id, plan_name]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to insert plan' });
  }
});

// シンプルなエラーハンドラ
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));