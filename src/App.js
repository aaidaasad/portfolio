import { Outlet, Route, Routes } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectPage } from './components/ProjectPage';

function Layout() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<Home />}>
          <Route path="/" element={null} />
          <Route path="/about" element={null} />
          <Route path="/contact" element={null} />
          <Route path="*" element={null} />
        </Route>
        <Route path="/work" element={<ProjectsPage />} />
        <Route path="/work/:category" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Route>
    </Routes>
  );
}
