import { Outlet, Route, Routes } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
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
        {/* One Home element for all of these, so changing section never reloads the page */}
        <Route element={<Home />}>
          <Route path="/" element={null} />
          <Route path="/about" element={null} />
          <Route path="/work" element={null} />
          <Route path="/work/:category" element={null} />
          <Route path="/contact" element={null} />
          <Route path="*" element={null} />
        </Route>
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Route>
    </Routes>
  );
}
