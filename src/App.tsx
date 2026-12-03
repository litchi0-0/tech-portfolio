import { Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './layouts/SiteLayout';
import Home from './pages/Home';
import PatternList from './pages/PatternList';
import PatternDetail from './pages/PatternDetail';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="/:platform" element={<PatternList />} />
        <Route path="/:platform/:category" element={<PatternList />} />
        <Route path="/:platform/:category/:slug" element={<PatternDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
