import './Page.css';

export default function Team() {
  return (
    <section className="page">
      <div className="page__inner">
        <div className="page__accent-line" />
        <h1 className="page__title">Our Team</h1>
        <p className="page__text">
          SidaKhoen Media & Events is powered by a talented team of media professionals, creative
          directors, producers, and technicians dedicated to delivering excellence on every project.
        </p>

        <div className="page__coming-soon">
          <div className="page__coming-soon-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h2>Team Information Coming Soon</h2>
          <p>
            We&apos;re preparing profiles of our talented team members. Check back soon to meet the
            people behind SidaKhoen Media & Events.
          </p>
        </div>
      </div>
    </section>
  );
}
