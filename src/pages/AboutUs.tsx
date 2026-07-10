import './Page.css';

export default function AboutUs() {
  return (
    <section className="page">
      <div className="page__inner page__inner--wide">
        <div className="page__accent-line" />
        <h1 className="page__title">About Us</h1>

        <div className="page__overview">
          <div className="page__overview-content">
            <h2 className="page__subtitle">Company Overview</h2>
            <p className="page__text">
              SidaKhoen Media & Events cc is a Namibian-owned multimedia production company
              established in 2011 by Sebastian Gowaseb, a seasoned media practitioner, former
              Channel Manager and current Video Production Manager at Future Media Holdings.
            </p>
            <p className="page__text">
              Our company offers video production, live streaming, post-production, graphic design,
              advertising, media consultation, AV equipment sourcing, and media training. SidaKhoen
              Media & Events cc exists not only to provide professional media services but to build
              capacity in the Namibian creative industry — by creating employment, training talent,
              and developing opportunities for emerging filmmakers, editors, and media technicians.
            </p>
            <p className="page__text">
              As Namibia&apos;s media landscape evolves with the growth of digital platforms, we
              position ourselves as a bridge between corporate clients and local creative talent,
              helping organizations communicate effectively while empowering local content creators.
            </p>
          </div>
          <div className="page__overview-image">
            <img
              src="/assets/about/company-overview.png"
              alt="SidaKhoen Media & Events production team at work"
            />
          </div>
        </div>

        <div className="page__mission-grid">
          <div className="page__mission-card">
            <h2 className="page__subtitle">Mission</h2>
            <p className="page__text">
              To grow Namibia&apos;s creative economy by producing world-class visual content,
              nurturing homegrown talent, and building sustainable opportunities for media
              professionals across the country.
            </p>
          </div>
          <div className="page__mission-card">
            <h2 className="page__subtitle">Vision</h2>
            <p className="page__text">
              To be Namibia&apos;s most impactful creative media powerhouse — where innovation meets
              opportunity, and every story told creates a livelihood for Namibian talent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
