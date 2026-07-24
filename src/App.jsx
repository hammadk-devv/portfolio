import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/ThemeProvider';
import Layout from './components/Layout';
import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Tools from './components/Tools';

const App = () => {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
          <Route path="tools" element={<Tools />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
};

export default App;
