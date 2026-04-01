import { Link, useNavigate} from "react-router-dom";
import { useState } from "react";

function StudyCreatePage() {

    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");
    const [newStudyMinutes, setNewStudyMinutes] = useState("");
    const [newStudyDate, setNewStudyDate] = useState("");
    const [newTags, setNewTags] = useState("");
    const navigate = useNavigate();

    async function handleCreateStudy() {
        if (!newTitle.trim()){
            alert("タイトルを入力してください");
            return;
        }
        const newStudyLog = {
            title: newTitle.trim(),
            studyDate: newStudyDate,
            content: newContent,
            studyMinutes: Number(newStudyMinutes),
            tags: newTags.split(",").map((tag) => tag.trim())
        }
        await fetch('http://localhost:3000/studies', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStudyLog)
        });
        navigate("/");
        console.log(newStudyLog);
    }

    return(
    <div>
        <h2>新規作成ページ</h2>
        <input
            placeholder="タイトル"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
        />
        <textarea
            placeholder="内容"
            value={newContent}
            onChange={(event) => setNewContent(event.target.value)}
        />
        <input
            placeholder="学習時間（分）"
            value={newStudyMinutes}
            onChange={(event) => setNewStudyMinutes(event.target.value)}
        />
        <input
            type="date"
            value={newStudyDate}
            onChange={(event) => setNewStudyDate(event.target.value)}
        />
        <input
            placeholder="タグ（カンマ区切り）"
            value={newTags}
            onChange={(event) => setNewTags(event.target.value)}
        />
        <button onClick={handleCreateStudy}>登録</button>
        <Link to="/">戻る</Link>
    </div>);
}

export default StudyCreatePage