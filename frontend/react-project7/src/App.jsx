import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Page1 from './pages/page1/Page1.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Page1 />} />
                {/* Сюда позже добавим маршрут для второй страницы (например, /menu) */}
            </Routes>
        </BrowserRouter>
    );
}