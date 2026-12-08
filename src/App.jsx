import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

/**
 * The site is one continuous story. Legacy routes (/projects, /contact,
 * /tools) still resolve and land on their matching chapter.
 * Clear routes defined.
 */
const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="projects" element={<Home section="work" />} />
      <Route path="work" element={<Home section="work" />} />
      <Route path="tools" element={<Home section="stack" />} />
      <Route path="contact" element={<Home section="contact" />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
