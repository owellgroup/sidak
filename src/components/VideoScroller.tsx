import './VideoScroller.css';

const SCROLLER_VIDEOS = Array.from({ length: 8 }, (_, i) => `/assets/scrollervideos/${i + 1}.mp4`);

export default function VideoScroller() {
  const videos = [...SCROLLER_VIDEOS, ...SCROLLER_VIDEOS];

  return (
    <div className="video-scroller-section">
      <p className="video-scroller-section__label">Our Work in Motion</p>

      <div className="video-scroller">
        <div className="video-scroller__track">
          {videos.map((src, index) => (
            <div key={`${src}-${index}`} className="video-scroller__item">
              <video
                src={src}
                autoPlay
                loop
                muted
                playsInline
                className="video-scroller__video"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
