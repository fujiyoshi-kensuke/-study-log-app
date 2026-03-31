import './App.css'
import StudyLogItem from './components/StudyLogItem';
import type { StudyLog } from './types/studyLog';
import { useState } from 'react';

function App() {

  const studyLogs: StudyLog[] = [
    {id: 1, studyDate: "2024-06-01", title: "学習タイトル", content: "Reactの基礎を学習", studyMinutes: 120, tags:["React", "JavaScript"]},
    {id: 2, studyDate: "2024-06-02", title: "学習タイトル2", content: "JavaScriptの基礎を学習", studyMinutes: 90, tags: ["JavaScript"]}
  ];

  const [searchKeyword, setSearchKeyword] = useState("");

  function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchKeyword(event.target.value);
  }

  const filteredStudyLogs = studyLogs.filter((log) => {
    const keyword = searchKeyword.toLowerCase();
    return (
      log.title.toLowerCase().includes(keyword) ||
      log.content.toLowerCase().includes(keyword) ||
      log.tags.some(tag => tag.toLowerCase().includes(keyword))
    );
  });

  const totalStudyMinutes = filteredStudyLogs.reduce((total, log) => {
      return total + log.studyMinutes;
    }, 0);
  return (
    <div className="app">
      <div className="header">
        <h1>Study Log App</h1>
        <p>学習記録アプリ</p>
      </div>

      <div className="search-area">
        <input
          placeholder="検索..."
          value={searchKeyword}
          onChange={handleSearchChange}
        />
      </div>

      <div className="study-section">
        <h2>学習記録</h2>
        <p>合計学習時間: {Math.floor(totalStudyMinutes / 60)}時間 {totalStudyMinutes % 60}分</p>
        <div>
          {filteredStudyLogs.length > 0 ?
            <table className="study-table">
              <thead>
                <tr>
                  <th>タイトル</th>
                  <th>学習日付</th>
                  <th>内容</th>
                  <th>学習時間</th>
                  <th>タグ</th>
                </tr>
              </thead>
              <tbody>
              {filteredStudyLogs.map((log) => (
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
              </tbody>
            </table> : 
            <p className="empty-message">該当する学習記録がありません。</p>}
        </div>
      </div>

    </div>
  );
}

export default App