import { Routes, Route } from 'react-router-dom';
import HomePage from './app/page';
import ColaboradorPage from './app/colaborador/page';
import GestorPage from './app/gestor/page';
import AdminPage from './app/admin/page';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/colaborador" element={<ColaboradorPage />} />
      <Route path="/gestor" element={<GestorPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
