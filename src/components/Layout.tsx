import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Header from './Header';
import Footer from './Footer';
import BookModal from './BookModal';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <TopBar />
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
      <BookModal />
    </div>
  );
}
