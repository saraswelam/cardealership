import ArrowButton from './atoms/ArrowButton.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function LatestNews({ content }) {
  return (
    <section className="page-section" id="news">
      <SectionHeader title={content.sectionTitles.news} eyebrow="Magazine" />
      <div className="news-grid">
        {content.articles.map((article, index) => (
          <article className={`glass-card article-card article-${index + 1}`} key={article.localizedTitle}>
            <img src={article.image} alt={article.localizedTitle} />
            <div className="article-body">
              <span className="badge">{article.category}</span>
              <h3>{article.localizedTitle}</h3>
              <time>{article.date}</time>
              <ArrowButton label={content.labels.readMore} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
