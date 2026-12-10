import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Page1 from './pages/page1/Page1.jsx';
import Page2 from './pages/page2/Page2.jsx';
import Page3 from './pages/page3/Page3.jsx';
import Page4 from './pages/page4/Page4.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Page1 />} />
                <Route path="/menu" element={<Page2 />} />
                <Route path="/about" element={<Page3 />} />
                <Route path="/contact" element={<Page4 />} />
            </Routes>
        </BrowserRouter>
    );
}