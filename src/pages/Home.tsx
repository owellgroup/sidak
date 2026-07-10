import VideoScroller from '../components/VideoScroller';
import './Home.css';

export default function Home() {
  return (
    <>
      <section className="hero">
        <video
          className="hero__video"
          autoPlay
          loop
          muted
          playsInline
          src="/assets/lendingpagevideo.mp4"
        />
        <div className="hero__overlay" />

        <div className="hero__inner">
          <div className="hero__content">
            <div className="hero__accent" />
            <div className="hero__text">
              <h1 className="hero__title">Namibia&apos;s Premier Media Powerhouse</h1>
              <p className="hero__description">
                From premium vodcast rentals to commercial video production, SidaKhoen Media
                delivers high-impact multimedia solutions that elevate your brand while empowering
                Namibia&apos;s creative economy.
              </p>
            </div>
          </div>

          <VideoScroller />
        </div>
      </section>
    </>
  );
}
