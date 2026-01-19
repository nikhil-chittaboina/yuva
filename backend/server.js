import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const db = new Database('govjobs.db');
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    job_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(user_id, job_id)
  );

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    job_id TEXT NOT NULL,
    status TEXT DEFAULT 'applied',
    notes TEXT,
    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(user_id, job_id)
  );

  CREATE TABLE IF NOT EXISTS alert_preferences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    states TEXT DEFAULT '[]',
    job_types TEXT DEFAULT '[]',
    qualifications TEXT DEFAULT '[]',
    email_alerts INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access denied' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// ========== AUTH ROUTES ==========

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = db.prepare('INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)').run(email, hashedPassword, name, phone || null);

    // Create default alert preferences
    db.prepare('INSERT INTO alert_preferences (user_id) VALUES (?)').run(result.lastInsertRowid);

    const token = jwt.sign({ id: result.lastInsertRowid, email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: result.lastInsertRowid, email, name, phone }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name, phone: user.phone }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = db.prepare('SELECT id, email, name, phone, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

// ========== FAVORITES ROUTES ==========

// Get favorites
app.get('/api/favorites', authenticateToken, (req, res) => {
  const favorites = db.prepare('SELECT job_id, created_at FROM favorites WHERE user_id = ?').all(req.user.id);
  res.json({ favorites: favorites.map(f => f.job_id) });
});

// Add favorite
app.post('/api/favorites/:jobId', authenticateToken, (req, res) => {
  try {
    db.prepare('INSERT OR IGNORE INTO favorites (user_id, job_id) VALUES (?, ?)').run(req.user.id, req.params.jobId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove favorite
app.delete('/api/favorites/:jobId', authenticateToken, (req, res) => {
  db.prepare('DELETE FROM favorites WHERE user_id = ? AND job_id = ?').run(req.user.id, req.params.jobId);
  res.json({ success: true });
});

// ========== APPLICATIONS ROUTES ==========

// Get applications
app.get('/api/applications', authenticateToken, (req, res) => {
  const applications = db.prepare('SELECT * FROM applications WHERE user_id = ? ORDER BY applied_at DESC').all(req.user.id);
  res.json({ applications });
});

// Add/Update application
app.post('/api/applications/:jobId', authenticateToken, (req, res) => {
  const { status, notes } = req.body;
  try {
    db.prepare(`
      INSERT INTO applications (user_id, job_id, status, notes)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(user_id, job_id) DO UPDATE SET
        status = excluded.status,
        notes = excluded.notes,
        updated_at = CURRENT_TIMESTAMP
    `).run(req.user.id, req.params.jobId, status || 'applied', notes || null);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete application
app.delete('/api/applications/:jobId', authenticateToken, (req, res) => {
  db.prepare('DELETE FROM applications WHERE user_id = ? AND job_id = ?').run(req.user.id, req.params.jobId);
  res.json({ success: true });
});

// ========== ALERT PREFERENCES ROUTES ==========

// Get preferences
app.get('/api/alerts/preferences', authenticateToken, (req, res) => {
  let prefs = db.prepare('SELECT * FROM alert_preferences WHERE user_id = ?').get(req.user.id);
  
  if (!prefs) {
    db.prepare('INSERT INTO alert_preferences (user_id) VALUES (?)').run(req.user.id);
    prefs = db.prepare('SELECT * FROM alert_preferences WHERE user_id = ?').get(req.user.id);
  }

  res.json({
    preferences: {
      states: JSON.parse(prefs.states || '[]'),
      job_types: JSON.parse(prefs.job_types || '[]'),
      qualifications: JSON.parse(prefs.qualifications || '[]'),
      email_alerts: Boolean(prefs.email_alerts)
    }
  });
});

// Update preferences
app.put('/api/alerts/preferences', authenticateToken, (req, res) => {
  const { states, job_types, qualifications, email_alerts } = req.body;

  db.prepare(`
    INSERT INTO alert_preferences (user_id, states, job_types, qualifications, email_alerts)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      states = excluded.states,
      job_types = excluded.job_types,
      qualifications = excluded.qualifications,
      email_alerts = excluded.email_alerts,
      updated_at = CURRENT_TIMESTAMP
  `).run(
    req.user.id,
    JSON.stringify(states || []),
    JSON.stringify(job_types || []),
    JSON.stringify(qualifications || []),
    email_alerts ? 1 : 0
  );

  res.json({ success: true });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 GovJobs API running on http://localhost:${PORT}`);
});
