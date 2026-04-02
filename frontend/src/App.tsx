import './App.css'
import StudyListPage from './pages/StudyListPage';
import StudyCreatePage from './pages/StudyCreatePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StudyEditPage from './pages/StudyEditPage';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudyListPage />} />
        <Route path="/create" element={<StudyCreatePage />} />
        <Route path="/edit/:id" element={<StudyEditPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App