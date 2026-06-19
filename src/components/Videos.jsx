import { Play } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';

export default function Videos({ content }) {
  return (
    <section className="page-section" id="videos">
      <SectionHeader title={content.sectionTitles.videos} eyebrow="Watch" />
      <div className="video-grid">
        {content.videos.map((video) => (
          <article className="video-card" key={video.title}>
            <img src={video.image} alt={video.title} />
            <span className="play-button">
              <Play size={24} fill="currentColor" />
            </span>
            <h3>{video.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
