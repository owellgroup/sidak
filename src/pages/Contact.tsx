import { useBookModal } from '../context/BookModalContext';
import './Page.css';

export default function Contact() {
  const { openBookModal } = useBookModal();

  return (
    <section className="page">
      <div className="page__inner">
        <div className="page__accent-line" />
        <h1 className="page__title">Contact Us</h1>
        <p className="page__text">
          Ready to start your next project? Get in touch with our team and let&apos;s create
          something extraordinary together.
        </p>

        <div className="page__contact-list">
          <div className="page__contact-item">
            <img src="/assets/phone.png" alt="" />
            <a href="tel:+246814712964">+246 81 47 12 964</a>
          </div>
          <div className="page__contact-item">
            <img src="/assets/mail.png" alt="" />
            <a href="mailto:info@sidakhoenmedia.com">info@sidakhoenmedia.com</a>
          </div>
          <div className="page__contact-item">
            <svg
              className="page__contact-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              ERF 3990, Akureyri Street
              <br />
              Otjomuise, Windhoek
            </span>
          </div>
          <div className="page__contact-item">
            <svg
              className="page__contact-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <a
              href="https://www.sidakhoenmedia.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.sidakhoenmedia.com
            </a>
          </div>
        </div>

        <button
          type="button"
          className="btn-book"
          onClick={openBookModal}
          style={{ marginTop: '40px' }}
        >
          Book a Consultation
        </button>
      </div>
    </section>
  );
}
