import { useMemo, useState } from 'react';
import BrandGrid from '../components/BrandGrid.jsx';
import CarComparison from '../components/CarComparison.jsx';
import CarsMarket from '../components/CarsMarket.jsx';
import Footer from '../components/Footer.jsx';
import Gallery from '../components/Gallery.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import LatestNews from '../components/LatestNews.jsx';
import Navbar from '../components/Navbar.jsx';
import SearchOverlay from '../components/SearchOverlay.jsx';
import Ticker from '../components/Ticker.jsx';
import Videos from '../components/Videos.jsx';

export default function HomePage({ locale, content }) {
  const [query, setQuery] = useState('');
  const isArabic = locale === 'ar';

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return [];
    }

    const cars = content.cars
      .filter((car) => `${car.brand} ${car.model}`.toLowerCase().includes(normalized))
      .map((car) => ({ type: isArabic ? 'سيارة' : 'Car', title: `${car.brand} ${car.model}`, meta: car.price }));

    const brands = content.brands
      .filter(([name]) => name.toLowerCase().includes(normalized))
      .map(([name, logo, enDescription, arDescription]) => ({
        type: isArabic ? 'علامة' : 'Brand',
        title: name,
        meta: isArabic ? arDescription : enDescription,
        logo,
      }));

    const articles = content.articles
      .filter((article) => `${article.localizedTitle} ${article.category}`.toLowerCase().includes(normalized))
      .map((article) => ({ type: isArabic ? 'خبر' : 'Article', title: article.localizedTitle, meta: article.date }));

    return [...cars, ...brands, ...articles].slice(0, 8);
  }, [content, isArabic, query]);

  return (
    <div className="site-shell" lang={content.lang} dir={content.dir}>
      <Navbar locale={locale} content={content} query={query} setQuery={setQuery} />
      <SearchOverlay content={content} query={query} results={results} clear={() => setQuery('')} />
      <main>
        <HeroCarousel slides={content.hero} dir={content.dir} />
        <Ticker label={content.tickerLabel} items={content.ticker} />
        <BrandGrid content={content} />
        <LatestNews content={content} />
        <CarsMarket content={content} />
        <CarComparison content={content} />
        <Gallery content={content} />
        <Videos content={content} />
      </main>
      <Footer locale={locale} content={content} />
    </div>
  );
}
