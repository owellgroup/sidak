import './TopBar.css';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar__inner">
        <div className="top-bar__contact">
          <a href="tel:+246814712964" className="top-bar__item">
            <img src="/assets/phone.png" alt="" className="top-bar__icon" />
            <span>+246 81 47 12 964</span>
          </a>
          <a href="mailto:info@sidakhoenmedia.com" className="top-bar__item">
            <img src="/assets/mail.png" alt="" className="top-bar__icon" />
            <span>info@sidakhoenmedia.com</span>
          </a>
        </div>
      </div>
    </div>
  );
}
