import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import type { StudyLog } from '../types/studyLog';
import { useNavigate } from 'react-router-dom';

function StudyEditPage() {
    const { id } = useParams();
    const [studyLog, setStudyLog] = useState<StudyLog | null>(null);
    const navigate = useNavigate();

    const [editedTitle, setEditedTitle] = useState("");
    const [editedContent, setEditedContent] = useState("");
    const [editedStudyMinutes, setEditedStudyMinutes] = useState("");
    const [editedStudyDate, setEditedStudyDate] = useState("");
    const [editedTags, setEditedTags] = useState("");

    useEffect(() => {
        async function fetchStudyLog() {
            const response = await fetch(`http://localhost:3000/studies/${id}`);
            const data = await response.json();
            setStudyLog(data);
            setEditedTitle(data.title);
            setEditedContent(data.content);
            setEditedStudyMinutes(data.studyMinutes.toString());
            setEditedStudyDate(data.studyDate);
            setEditedTags(data.tags.join(', '));

        }
        fetchStudyLog();
    }, [id]);

    async function handleUpdateStudy() {
        console.log("Update study log with ID:", id);
        const updatedStudyLog = {
            title: editedTitle.trim(),
            content: editedContent.trim(),
            studyMinutes: Number(editedStudyMinutes),
            studyDate: editedStudyDate,
            tags: editedTags.split(', ').map((tag) => tag.trim())
        }

        const response = await fetch(`http://localhost:3000/studies/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedStudyLog)
        });
        console.log("Response status:", response.status);
        navigate('/');
    }

    return (
        <div>
            <h1>Study Edit Page</h1>
            <p>Editing study log with ID: {id}</p>
            <input
                placeholder={"タイトルを編集"}
                value={editedTitle}
                onChange={(event) => setEditedTitle(event.target.value)}
            />
            <button
                onClick={handleUpdateStudy}
            >
                Save
            </button>
        </div>
    );
}

export default StudyEditPage;