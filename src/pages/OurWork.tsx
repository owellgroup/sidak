import './Page.css';

export default function OurWork() {
  return (
    <section className="page">
      <div className="page__inner">
        <div className="page__accent-line" />
        <h1 className="page__title">Our Work</h1>
        <p className="page__text">
          From commercial productions to live events and brand activations, SidaKhoen Media & Events
          has delivered impactful multimedia solutions across Namibia. Our portfolio showcases the
          breadth and quality of our creative work.
        </p>

        <div className="page__coming-soon">
          <div className="page__coming-soon-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </div>
          <h2>Portfolio Coming Soon</h2>
          <p>
            We&apos;re curating our best projects to share with you. Check back soon to explore our
            latest work in video production, live streaming, and event coverage.
          </p>
        </div>
      </div>
    </section>
  );
}
