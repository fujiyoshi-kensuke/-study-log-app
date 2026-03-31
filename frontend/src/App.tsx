import './App.css'
import StudyLogItem from './components/StudyLogItem';
import type { StudyLog } from './types/studyLog';

function App() {

  const studyLogs: StudyLog[] = [
    {id: 1, studyDate: "2024-06-01", title: "学習タイトル", content: "Reactの基礎を学習", studyMinutes: 120, tags:["React", "JavaScript"]},
    {id: 2, studyDate: "2024-06-02", title: "学習タイトル2", content: "JavaScriptの基礎を学習", studyMinutes: 90, tags: ["JavaScript"]}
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
            <StudyLogItem
              key={log.id}
              id={log.id}
              title={log.title}
              studyDate={log.studyDate}
              content={log.content}
              studyMinutes={log.studyMinutes}
              tags={log.tags}
            />
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App