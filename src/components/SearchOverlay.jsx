export default function SearchOverlay({ content, query, results, clear }) {
  if (!query.trim()) {
    return null;
  }

  return (
    <aside className="search-overlay">
      <div className="search-results glass-card">
        {results.length ? (
          results.map((result) => (
            <button type="button" key={`${result.type}-${result.title}`} onClick={clear}>
              {result.logo ? <span className="mini-logo">{result.logo}</span> : null}
              <span>
                <small>{result.type}</small>
                <strong>{result.title}</strong>
                <em>{result.meta}</em>
              </span>
            </button>
          ))
        ) : (
          <p>{content.labels.noResults}</p>
        )}
      </div>
    </aside>
  );
}
