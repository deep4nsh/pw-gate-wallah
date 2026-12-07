import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MobileBottomNav, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PlaylistPlayerPage } from './pages/PlaylistPlayerPage';
import { ResultsPage } from './pages/ResultsPage';
import { StartCounselingPage } from './pages/StartCounselingPage';
import { StudentLeadPopup } from './components/StudentLeadPopup';
import { initMetaPixel, trackPageView } from './lib/metaPixel';

function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  return null;
}

export function App() {
  useEffect(() => {
    initMetaPixel();
  }, []);

  return (
    <BrowserRouter>
      <RouteTracker />
      <div className="flex min-h-screen flex-col bg-black pb-16 text-white md:pb-0">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/playlists" element={<PlaylistPlayerPage />} />
            <Route path="/playlists/:playlistId" element={<PlaylistPlayerPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/start" element={<StartCounselingPage />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomNav />
        <StudentLeadPopup />
      </div>
    </BrowserRouter>
  );
}

export default App;
