import { Globe2, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ locale, content, query, setQuery }) {
  const [open, setOpen] = useState(false);
  const alternateLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="nav-wrap">
      <nav className="navbar" aria-label="Primary navigation">
        <Link className="brand-mark" to={`/${locale}`}>
          <span className="brand-emblem">MP</span>
          <span>
            <strong>{content.brandName}</strong>
            <small>{content.tagline}</small>
          </span>
        </Link>

        <button className="icon-button menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {content.nav.map((item) => (
            <a key={item} href={`#${item.replace(/\s+/g, '-').toLowerCase()}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <label className="search-field">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={content.searchPlaceholder} />
          </label>
          <Link className="language-pill" to={`/${alternateLocale}`}>
            <Globe2 size={17} />
            {alternateLocale.toUpperCase()}
          </Link>
        </div>
      </nav>
    </header>
  );
}
