import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import Header from '../components/Header';
import { API_BASE_URL } from '../lib/api';

function StudyEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [editedTitle, setEditedTitle] = useState("");
    const [editedContent, setEditedContent] = useState("");
    const [editedStudyMinutes, setEditedStudyMinutes] = useState("");
    const [editedStudyDate, setEditedStudyDate] = useState("");
    const [tagInput, setTagInput] = useState("");
    const [tags, setTags] = useState<string[]>([]);

    useEffect(() => {
        async function fetchStudyLog() {
            const response = await fetch(`${API_BASE_URL}/studies/${id}`);
            const data = await response.json();
            setEditedTitle(data.title);
            setEditedContent(data.content);
            setEditedStudyMinutes(data.studyMinutes.toString());
            setEditedStudyDate(data.studyDate);
            setTags(data.tags);

        }
        fetchStudyLog();
    }, [id]);

    async function handleUpdateStudy() {
        if (!editedTitle.trim()){
            alert("タイトルを入力してください");
            return;
        }
        if (!editedContent.trim()){
            alert("内容を入力してください");
            return;
        }
        if (!editedStudyMinutes){
            alert("学習時間を入力してください");
            return;
        }
        const minutes = Number(editedStudyMinutes);
        if (Number.isNaN(minutes) || minutes <= 0){
            alert("学習時間は正の数で入力してください");
            return;
        }
        if (!editedStudyDate){
            alert("学習日を入力してください");
            return;
        }
        const updatedStudyLog = {
            title: editedTitle.trim(),
            content: editedContent.trim(),
            studyMinutes: minutes,
            studyDate: editedStudyDate,
            tags: tags
        }

        const response = await fetch(`${API_BASE_URL}/studies/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedStudyLog)
        });
        console.log("Response status:", response.status);
        if (response.ok) {
            navigate('/');
        }else{
            alert("学習記録の更新に失敗しました");
            return;
        }
    }

    function handleAddTag() {
        const trimmedTag = tagInput.trim();
        if (trimmedTag && !tags.includes(trimmedTag)) {
            setTags([...tags, trimmedTag]);
        }
        setTagInput("");
    }

    function handleRemoveTag(tagToRemove: string) {
        setTags(tags.filter(tag => tag !== tagToRemove));
    }


    return (
        <div>
        <Header />
        <div className="app">
            <div className="form-page">
                <h2>Edit Study Log</h2>
                <form className="form-card">
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            placeholder="Enter study log title..."
                            value={editedTitle}
                            onChange={(event) => setEditedTitle(event.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Content</label>
                        <textarea
                            placeholder="Describe what you studied..."
                            value={editedContent}
                            onChange={(event) => setEditedContent(event.target.value)}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Study Date</label>
                            <input
                                type="date"
                                value={editedStudyDate}
                                onChange={(event) => setEditedStudyDate(event.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Duration (minutes)</label>
                            <input
                                type="number"
                                placeholder="60"
                                value={editedStudyMinutes}
                                onChange={(event) => setEditedStudyMinutes(event.target.value)}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Tags</label>
                        <div className="tag-input-row">
                            <input
                            placeholder="Add a tag..."
                            value={tagInput}
                            onChange={(event) => setTagInput(event.target.value)}
                            />
                            <button type="button" onClick={handleAddTag}>
                                Add
                            </button>
                        </div>
                    </div>
                    {tags.length > 0 && (
                        <div className="tag-list">
                            {tags.map((tag, index) => (
                            <span key={index} className="tag-pill">
                                {tag}
                                <button type="button" onClick={() => handleRemoveTag(tag)}>
                                ×
                                </button>
                            </span>
                            ))}
                        </div>
                    )}
                    <div className="form-actions">
                        <button type="button" onClick={handleUpdateStudy}>Save Changes</button>
                        <Link to="/">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    </div>
    );
}

export default StudyEditPage;