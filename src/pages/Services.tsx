import './Page.css';

const services = [
  {
    title: 'Premium Vodcast Studio Rentals',
    image: '/assets/services/vodcast-studio.png',
    description:
      'State-of-the-art studio spaces with professional lighting, acoustics, and equipment for podcast and vodcast production.',
  },
  {
    title: 'Commercial Video Production',
    image: '/assets/services/commercial-video.png',
    description:
      'High-quality commercial, corporate, and brand video production tailored to elevate your message and reach your audience.',
  },
  {
    title: 'Digital Content Production',
    image: '/assets/services/digital-content.png',
    description:
      'Engaging digital content for social media, web platforms, and online campaigns that connect with modern audiences.',
  },
  {
    title: 'Livestreaming',
    image: '/assets/services/livestreaming.png',
    description:
      'Professional live broadcast solutions for conferences, launches, events, and virtual experiences with multi-camera setups.',
  },
  {
    title: 'Small Event Setups',
    image: '/assets/services/event-setups.png',
    description:
      'Complete AV and media setups for intimate corporate events, launches, workshops, and private gatherings.',
  },
  {
    title: 'Audio-Visual (AV) Equipment Rentals',
    image: '/assets/services/av-equipment.png',
    description:
      'Premium speakers, projectors, screens, mixers, and lighting equipment available for hire with technical support.',
  },
  {
    title: 'Marketing / Advertising Campaigns',
    image: '/assets/services/marketing-campaigns.png',
    description:
      'End-to-end creative campaigns across video, print, and digital channels to amplify your brand presence.',
  },
  {
    title: 'Activations',
    image: '/assets/services/activations.png',
    description:
      'Experiential brand activations and promotional events that create memorable audience engagement and impact.',
  },
  {
    title: 'Post-Production & Animation',
    image: '/assets/services/post-production.png',
    description:
      'Expert editing, colour grading, motion graphics, and animation to polish your content to broadcast standards.',
  },
];

export default function Services() {
  return (
    <section className="page">
      <div className="page__inner page__inner--wide">
        <div className="page__accent-line" />
        <h1 className="page__title">Our Services</h1>
        <p className="page__text">
          SidaKhoen Media & Events offers a comprehensive range of multimedia services designed to
          help your brand stand out. From concept to delivery, we bring Namibia&apos;s creative
          vision to life.
        </p>

        <div className="page__services-grid">
          {services.map((service) => (
            <article key={service.title} className="page__service-card">
              <div className="page__service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="page__service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
