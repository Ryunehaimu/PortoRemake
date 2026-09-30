// Portfolio CMS API server (Express + Laragon MySQL).
// Run with: npm run api   (listens on http://127.0.0.1:8000)
// Vite proxies /api -> this server in development.
//
// Endpoints:
//   GET    /api/health            -> { ok, database, missing[] }
//   GET    /api/:resource         -> rows (ordered)
//   POST   /api/:resource         -> insert/upsert one row (JSON body)
//   DELETE /api/:resource/:id     -> delete one row

import express from 'express';
import mysql from 'mysql2/promise';

const config = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  database: process.env.DB_NAME || 'portofolio_db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || process.env.DB_PASSWORD || '',
};

const resources = {
  projects: {
    table: 'projects',
    order: 'created_at DESC',
    columns: ['id', 'title', 'category', 'subtitle', 'short_desc', 'details', 'tech', 'images', 'demo', 'github', 'dok', 'featured'],
    jsonColumns: new Set(['tech', 'images']),
    upsert: true,
  },
  experiences: {
    table: 'experiences',
    order: 'sort_order ASC, created_at ASC',
    columns: ['id', 'title', 'company', 'location', 'period', 'type', 'tag', 'description', 'skills', 'sort_order'],
    jsonColumns: new Set(['description', 'skills']),
    upsert: true,
  },
  feedbacks: {
    table: 'feedbacks',
    order: 'created_at DESC',
    columns: ['name', 'role', 'message'],
    jsonColumns: new Set(),
    upsert: false,
  },
  contact_messages: {
    table: 'contact_messages',
    order: 'created_at DESC',
    columns: ['name', 'phone', 'message'],
    jsonColumns: new Set(),
    upsert: false,
  },
};

const pool = mysql.createPool({ ...config, waitForConnections: true, connectionLimit: 5 });

const app = express();
app.use(express.json({ limit: '2mb' }));

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    message: 'Portfolio CMS API — the website runs on http://localhost:5173',
    endpoints: ['/api/health', '/api/projects', '/api/experiences', '/api/feedbacks', '/api/contact_messages'],
  });
});

app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SHOW TABLES');
    const existing = rows.map((r) => Object.values(r)[0]);
    const missing = Object.values(resources)
      .map((r) => r.table)
      .filter((t) => !existing.includes(t));
    res.json({ ok: missing.length === 0, database: config.database, missing });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/:resource', async (req, res) => {
  const cfg = resources[req.params.resource];
  if (!cfg) return res.status(404).json({ error: 'Unknown resource' });
  try {
    const [rows] = await pool.query(`SELECT * FROM \`${cfg.table}\` ORDER BY ${cfg.order}`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/:resource', async (req, res) => {
  const cfg = resources[req.params.resource];
  if (!cfg) return res.status(404).json({ error: 'Unknown resource' });
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const cols = [];
    const values = [];
    for (const col of cfg.columns) {
      if (!(col in body)) continue;
      let val = body[col];
      if (cfg.jsonColumns.has(col) && typeof val !== 'string') {
        val = JSON.stringify(val ?? []);
      }
      cols.push(`\`${col}\``);
      values.push(val);
    }
    if (cols.length === 0) return res.status(400).json({ error: 'No valid columns in body' });

    let sql = `INSERT INTO \`${cfg.table}\` (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`;
    if (cfg.upsert) {
      sql += ' ON DUPLICATE KEY UPDATE ' + cfg.columns
        .filter((c) => c !== 'id')
        .map((c) => `\`${c}\` = VALUES(\`${c}\`)`)
        .join(', ');
    }

    const [result] = await pool.query(sql, values);
    res.json({ ok: true, id: body.id ?? result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/:resource/:id', async (req, res) => {
  const cfg = resources[req.params.resource];
  if (!cfg) return res.status(404).json({ error: 'Unknown resource' });
  try {
    const [result] = await pool.query(`DELETE FROM \`${cfg.table}\` WHERE id = ?`, [req.params.id]);
    res.json({ ok: true, deleted: result.affectedRows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// In production (Hostinger Node.js) serve the built frontend too.
const distDir = new URL('../dist', import.meta.url).pathname;
app.use(express.static(distDir));
app.get(/^\/(?!api\/).*/, (_req, res) => {
  res.sendFile(distDir + '/index.html');
});

const port = Number(process.env.PORT || process.env.API_PORT || 8000);
app.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio CMS API listening on port ${port} (db: ${config.database}@${config.host}:${config.port})`);
});
