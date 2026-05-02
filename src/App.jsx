import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Travel from './pages/Travel';
import Food from './pages/Food';
import Contact from './pages/Contact';
import './index.css';

const PAGES = { home: Home, experience: Experience, travel: Travel, food: Food, contact: Contact };

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const PageComponent = PAGES[activePage] || Home;

  return (
    <>
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(prev => !prev)}
      />
      <MainLayout>
        <PageComponent onNavigate={handleNavigate} />
      </MainLayout>
    </>
  );
}
