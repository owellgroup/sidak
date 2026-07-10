import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookModalProvider } from './context/BookModalContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import OurWork from './pages/OurWork';
import Team from './pages/Team';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BookModalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="our-work" element={<OurWork />} />
            <Route path="team" element={<Team />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookModalProvider>
  );
}
