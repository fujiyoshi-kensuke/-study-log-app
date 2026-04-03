import '../App.css'
import StudyLogItem from '../components/StudyLogItem';
import type { StudyLog } from '../types/studyLog';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { API_BASE_URL } from '../lib/api';

function StudyListPage () {
    const [studyLogs, setStudyLogs] = useState<StudyLog[]>([]);

    const [searchKeyword, setSearchKeyword] = useState("");

    function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchKeyword(event.target.value);
    }

    async function fetchStudyLogs() {
        const response = await fetch(`${API_BASE_URL}/studies`);
        const data = await response.json();
        setStudyLogs(data);
    }

    useEffect(() => {
        fetchStudyLogs();
    }, []);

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

    async function handleDeleteStudy(id: number) {
        await fetch(`${API_BASE_URL}/studies/${id}`, {
            method: 'DELETE'
        });
        await fetchStudyLogs();
    }

    return (
        <div>
            <Header />
            <div className="app">
                <div className="page-header">
                    <h2>Study Logs</h2>
                    <Link to="/create" className="new-log-button">
                        New Log
                    </Link>
                </div>

                <div className="search-box">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="search-icon"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </svg>

                    <input
                        placeholder="Search by title, content, or tags..."
                        value={searchKeyword}
                        onChange={handleSearchChange}
                    />
                </div>

                <div className="study-section">
                    {filteredStudyLogs.length > 0 && (
                        <p>Total Study Time: {Math.floor(totalStudyMinutes / 60)} hours {totalStudyMinutes % 60} minutes</p>
                    )}
                    <div>
                        {filteredStudyLogs.length > 0 ?
                        <table className="study-table">
                            <thead>
                                <tr>
                                <th className="col-title">Title</th>
                                <th className="col-date">Study Date</th>
                                <th className="col-time">Study Time</th>
                                <th className="col-tags">Tags</th>
                                <th className="col-actions">Actions</th>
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
                                    onDelete={handleDeleteStudy}
                                    />
                                ))}
                            </tbody>
                        </table> :
                        <div className="empty-state">
                            <p className="empty-message">No study logs yet. Create your first one!</p>
                        </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudyListPage;