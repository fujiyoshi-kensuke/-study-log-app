import './App.css'

function App() {

  const studyLogs = [
    {id: 1, studyDate: "2024-06-01", title: "学習タイトル", content: "Reactの基礎を学習", studyMinutes: 120, tags: "React, JavaScript"},
    {id: 2, studyDate: "2024-06-02", title: "学習タイトル2", content: "JavaScriptの基礎を学習", studyMinutes: 90, tags: "JavaScript"}
  ];

  const totalStudyMinutes = studyLogs.reduce((total, log) => {
      return total + log.studyMinutes;
    }, 0);
  return (
    <div>
      <div>
        <h1>Study Log App</h1>
        <p>学習記録アプリ</p>
      </div>

      <div>
        <input placeholder="検索..." />
      </div>

      <div>
        <h2>学習記録</h2>
        <p>合計学習時間: {Math.floor(totalStudyMinutes / 60)}時間 {totalStudyMinutes % 60}分</p>
        <ul>
          {studyLogs.map((log) => (
            <li key={log.id}>
              <h3>{log.title}</h3>
              <p>学習日付: {log.studyDate}</p>
              <p>{log.content}</p>
              <p>学習時間: {log.studyMinutes}分</p>
              <p>タグ: {log.tags}</p>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App