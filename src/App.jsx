import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Events from './pages/Events';
import Schedule from './pages/Schedule';
import Sponsors from './pages/Sponsors';
import Rules from './pages/Rules';
import Team from './pages/Team';
import Registration from './pages/Registration';
import EventDetails from './pages/EventDetails';
import ScrollToTop from './components/ScrollToTop';
import Background from './components/Background';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Background />
      <div className="flex flex-col min-h-screen relative z-0">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/team" element={<Team />} />
            <Route path="/register" element={<Registration />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
