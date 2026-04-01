const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Backend server is running');
});

const studyLogs = [
        { id: 1, title: 'Reactの基礎', studyDate: '2024-06-01', content: 'Reactの基本的な使い方を学習', studyMinutes: 120, tags: ['React', 'JavaScript'] },
        { id: 2, title: 'Node.jsの基礎', studyDate: '2024-06-02', content: 'Node.jsの基本的な使い方を学習', studyMinutes: 90, tags: ['Node.js', 'JavaScript'] },
    ];

app.get('/studies', async (req, res) => {
    const result = await pool.query('SELECT * FROM studies');
    const formattedStudies = result.rows.map(study => ({
        id: study.id,
        title: study.title,
        studyDate: study.study_date.toISOString().slice(0, 10),
        content: study.content,
        studyMinutes: study.study_minutes,
        tags: study.tags
    }));
    res.json(formattedStudies);
});

app.post('/studies', async (req, res) => {
    const { title, studyDate, content, studyMinutes, tags } = req.body;
    const query = 'INSERT INTO studies (title, study_date, content, study_minutes, tags) VALUES ($1, $2, $3, $4, $5)';
    const values = [title, studyDate, content, studyMinutes, tags];
    await pool.query(query, values);
    res.json({ message: 'Study log added successfully'});
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});