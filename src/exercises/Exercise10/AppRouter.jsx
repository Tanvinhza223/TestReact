import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AppNavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import BookList from './pages/BookList';
import BookForm from './pages/BookForm';
import BookDetail from './pages/BookDetail';

export default function AppRouter() {
  return (
    // TODO 1: Bọc toàn bộ trong <MemoryRouter>

    // TODO 2: Render <AppNavBar /> ở trên cùng

    // TODO 3: Phần nội dung bên dưới NavBar (ví dụ <div style={{ minHeight: '80vh' }}>):
    //         Thêm <Routes> với các <Route>:
    //         - path="/"               → element={<Dashboard />}
    //         - path="/books"          → element={<BookList />}
    //         - path="/books/new"      → element={<BookForm />}
    //         - path="/books/edit/:id" → element={<BookForm />}
    //         - path="/books/:id"      → element={<BookDetail />}

    <div>Chưa cài đặt Routing — hãy hoàn thành các TODO</div>
  );
}
