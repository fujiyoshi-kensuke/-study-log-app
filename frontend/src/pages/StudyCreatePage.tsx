import { Link, useNavigate} from "react-router-dom";
import { useState } from "react";

function StudyCreatePage() {

    const [newTitle, setNewTitle] = useState("");
    const navigate = useNavigate();

    async function handleCreateStudy() {
        const newStudyLog = {
            id: 4,
            title: newTitle,
            studyDate: "2024-06-01",
            content: "新しい学習記録の内容",
            studyMinutes: 90,
            tags: ["React", "TypeScript"]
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
        <button onClick={handleCreateStudy}>登録</button>
        <Link to="/">戻る</Link>
    </div>);
}

export default StudyCreatePage