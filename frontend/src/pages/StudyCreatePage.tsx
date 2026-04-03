import { Link, useNavigate} from "react-router-dom";
import { useState } from "react";
import Header from "../components/Header";
import { API_BASE_URL } from '../lib/api';

function StudyCreatePage() {

    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");
    const [newStudyMinutes, setNewStudyMinutes] = useState("");
    const [newStudyDate, setNewStudyDate] = useState(new Date().toISOString().split("T")[0]);
    const navigate = useNavigate();
    const [tagInput, setTagInput] = useState("");
    const [tags, setTags] = useState<string[]>([]);

    async function handleCreateStudy() {
        if (!newTitle.trim()){
            alert("タイトルを入力してください");
            return;
        }
        if (!newContent.trim()){
            alert("内容を入力してください");
            return;
        }
        if (!newStudyMinutes){
            alert("学習時間を入力してください");
            return;
        }
        const minutes = Number(newStudyMinutes);
        if (Number.isNaN(minutes) || minutes <= 0){
            alert("学習時間は正の数で入力してください");
            return;
        }
        if (!newStudyDate){
            alert("学習日を入力してください");
            return;
        }
        // if (!newTags.trim()){
        //     alert("タグを入力してください");
        //     return;
        // }
        const newStudyLog = {
            title: newTitle.trim(),
            studyDate: newStudyDate,
            content: newContent,
            studyMinutes: minutes,
            tags: tags
        }
        await fetch(`${API_BASE_URL}/studies`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStudyLog)
        });

        setNewTitle("");
        setNewContent("");
        setNewStudyMinutes("");
        setNewStudyDate(new Date().toISOString().split("T")[0]);
        setTags([]);
        setTagInput("");

        navigate("/");
        console.log(newStudyLog);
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

    return(
    <div>
        <Header />
        <div className="app">
            <div className="form-page">
                <h2>Create Study Log</h2>
                <form className="form-card">
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            placeholder="Enter study log title..."
                            value={newTitle}
                            onChange={(event) => setNewTitle(event.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Content</label>
                        <textarea
                            placeholder="Describe what you studied..."
                            value={newContent}
                            onChange={(event) => setNewContent(event.target.value)}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Study Date</label>
                            <input
                                type="date"
                                value={newStudyDate}
                                onChange={(event) => setNewStudyDate(event.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Duration (minutes)</label>
                            <input
                                type="number"
                                placeholder="60"
                                value={newStudyMinutes}
                                onChange={(event) => setNewStudyMinutes(event.target.value)}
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
                        <button type="button" onClick={handleCreateStudy}>Create Log</button>
                        <Link to="/">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    </div>);
}

export default StudyCreatePage