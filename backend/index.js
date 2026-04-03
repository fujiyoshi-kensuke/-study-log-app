const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
const PORT = process.env.PORT || 3000;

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
    try {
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch studies' });
    }
});

app.post('/studies', async (req, res) => {
    try {
        const { title, studyDate, content, studyMinutes, tags } = req.body;
        const query = 'INSERT INTO studies (title, study_date, content, study_minutes, tags) VALUES ($1, $2, $3, $4, $5)';
        const values = [title, studyDate, content, studyMinutes, tags];
        await pool.query(query, values);
        res.json({ message: 'Study log added successfully'});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to add study log' });
    }
});

app.delete('/studies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM studies WHERE id = $1';
        const values = [id];
        await pool.query(query, values);
        res.json({ message: 'Study log deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to delete study log' });
    }
});

app.get('/studies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM studies WHERE id = $1';
        const values = [id];
        const result = await pool.query(query, values);
        const study = result.rows[0];
        const formattedStudy = {
            id: study.id,
            title: study.title,
            studyDate: study.study_date.toISOString().slice(0, 10),
            content: study.content,
            studyMinutes: study.study_minutes,
            tags: study.tags
        };
        res.json(formattedStudy);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch study log' });
    }
});

app.put('/studies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, studyDate, content, studyMinutes, tags } = req.body;
        const query = 'UPDATE studies SET title = $1, study_date = $2, content = $3, study_minutes = $4, tags = $5 WHERE id = $6';
        const values = [title, studyDate, content, studyMinutes, tags, id];
        await pool.query(query, values);
        res.json({ message: 'Study log updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update study log' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});