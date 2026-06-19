import { Maximize2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';

export default function Gallery({ content }) {
  const [filter, setFilter] = useState('All');
  const [preview, setPreview] = useState(null);
  const isArabic = content.dir === 'rtl';

  const categories = useMemo(() => {
    const unique = [...new Set(content.gallery.map((item) => item.category))];
    return ['All', ...unique];
  }, [content.gallery]);

  const filtered = filter === 'All' ? content.gallery : content.gallery.filter((item) => item.category === filter);

  return (
    <section className="page-section" id="gallery">
      <SectionHeader title={content.sectionTitles.gallery} eyebrow="Visual garage" />
      <div className="filter-row">
        {categories.map((category) => (
          <button className={category === filter ? 'active' : ''} type="button" key={category} onClick={() => setFilter(category)}>
            {category === 'All' ? content.labels.all : isArabic ? content.gallery.find((item) => item.category === category)?.arCategory : category}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {filtered.map((item) => (
          <button className="gallery-item" type="button" key={`${item.title}-${item.image}`} onClick={() => setPreview(item)}>
            <img src={item.image} alt={item.title} />
            <span>
              <Maximize2 size={18} />
              {isArabic ? item.arCategory : item.category}
            </span>
          </button>
        ))}
      </div>
      {preview ? (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setPreview(null)}>
          <button className="icon-button close-lightbox" type="button" aria-label="Close preview">
            <X size={22} />
          </button>
          <img src={preview.image} alt={preview.title} />
        </div>
      ) : null}
    </section>
  );
}
