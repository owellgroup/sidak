import { useEffect, type FormEvent } from 'react';
import { useBookModal } from '../context/BookModalContext';
import './BookModal.css';

export default function BookModal() {
  const { isOpen, closeBookModal } = useBookModal();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    closeBookModal();
  };

  return (
    <div className="book-modal__overlay" onClick={closeBookModal} role="presentation">
      <div
        className="book-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-modal-title"
      >
        <button
          type="button"
          className="book-modal__close"
          onClick={closeBookModal}
          aria-label="Close"
        >
          &times;
        </button>

        <h2 id="book-modal-title" className="book-modal__title">
          Book a Service
        </h2>
        <p className="book-modal__subtitle">
          Fill in your details and we&apos;ll get back to you shortly.
        </p>

        <form className="book-modal__form" onSubmit={handleSubmit}>
          <div className="book-modal__field">
            <label htmlFor="book-name">Full Name</label>
            <input id="book-name" name="name" type="text" required placeholder="Your name" />
          </div>

          <div className="book-modal__field">
            <label htmlFor="book-email">Email</label>
            <input
              id="book-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="book-modal__field">
            <label htmlFor="book-phone">Phone</label>
            <input id="book-phone" name="phone" type="tel" placeholder="+246 ..." />
          </div>

          <div className="book-modal__field">
            <label htmlFor="book-service">Service</label>
            <select id="book-service" name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option value="vodcast-studio">Premium Vodcast Studio Rentals</option>
              <option value="commercial-video">Commercial Video Production</option>
              <option value="digital-content">Digital Content Production</option>
              <option value="livestreaming">Livestreaming</option>
              <option value="event-setups">Small Event Setups</option>
              <option value="av-equipment">AV Equipment Rentals</option>
              <option value="marketing">Marketing / Advertising Campaigns</option>
              <option value="activations">Activations</option>
              <option value="post-production">Post-Production & Animation</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="book-modal__field">
            <label htmlFor="book-message">Message</label>
            <textarea
              id="book-message"
              name="message"
              rows={4}
              placeholder="Tell us about your project..."
            />
          </div>

          <button type="submit" className="book-modal__submit">
            Submit Booking
          </button>
        </form>
      </div>
    </div>
  );
}
