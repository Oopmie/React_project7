import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Page1 from './pages/page1/Page1.jsx';
import Page2 from './pages/page2/Page2.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Page1 />} />
                <Route path="menu" element={<Page2 />} />
                {/* <Route path="about" element={<Page3 />} />
                <Route path="more" element={<Page4 />} /> */}
                {/* Сюда позже добавим маршрут для второй страницы (например, /menu) */}
            </Routes>
        </BrowserRouter>
    );
}