import { Facebook, Instagram, Linkedin, Mail, Send, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer({ locale, content }) {
  const alternateLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <footer className="footer" id="contact">
      <div>
        <span className="brand-emblem">MP</span>
        <h2>{content.brandName}</h2>
        <p>{content.tagline}</p>
        <div className="social-row">
          <a href="#facebook" aria-label="Facebook"><Facebook size={19} /></a>
          <a href="#instagram" aria-label="Instagram"><Instagram size={19} /></a>
          <a href="#youtube" aria-label="YouTube"><Youtube size={19} /></a>
          <a href="#linkedin" aria-label="LinkedIn"><Linkedin size={19} /></a>
        </div>
      </div>
      <div>
        <h3>{content.sectionTitles.quickLinks}</h3>
        <div className="footer-links">
          {content.nav.slice(0, 6).map((item) => (
            <a href={`#${item.replace(/\s+/g, '-').toLowerCase()}`} key={item}>{item}</a>
          ))}
        </div>
      </div>
      <form className="newsletter">
        <h3>{content.sectionTitles.newsletter}</h3>
        <label>
          <Mail size={17} />
          <input type="email" placeholder={content.labels.email} />
        </label>
        <button type="submit">
          <Send size={17} />
          {content.labels.subscribe}
        </button>
        <Link to={`/${alternateLocale}`} className="language-switcher">
          {alternateLocale.toUpperCase()}
        </Link>
      </form>
    </footer>
  );
}
