import './App.css'
import StudyListPage from './pages/StudyListPage';
import StudyCreatePage from './pages/StudyCreatePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudyListPage />} />
        <Route path="/create" element={<StudyCreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App