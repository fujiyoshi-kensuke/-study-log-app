const express = require('express');
const cors = require('cors');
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

app.get('/studies', (req, res) => {
    res.json(studyLogs);
});

app.post('/studies', (req, res) => {
    const newStudyLog = req.body;
    console.log(newStudyLog);
    studyLogs.push(newStudyLog);
    res.json({ message: 'Study log added successfully', studyLog: newStudyLog });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});