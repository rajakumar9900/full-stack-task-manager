const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Database
const db = new sqlite3.Database('./data/tasks.db', (err) => {
    if (err) console.error(err.message);
    db.run(`CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed BOOLEAN DEFAULT 0
    )`);
});

// API Routes
app.get('/api/tasks', (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => res.json(rows));
});

app.post('/api/tasks', (req, res) => {
    const { title } = req.body;
    db.run("INSERT INTO tasks (title) VALUES (?)", [title], function(err) {
        res.json({ id: this.lastID, title, completed: 0 });
    });
});

app.put('/api/tasks/:id', (req, res) => {
    const { completed } = req.body;
    db.run("UPDATE tasks SET completed = ? WHERE id = ?", [completed, req.params.id], () => {
        res.json({ success: true });
    });
});

app.delete('/api/tasks/:id', (req, res) => {
    db.run("DELETE FROM tasks WHERE id = ?", req.params.id, () => res.json({ success: true }));
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));
