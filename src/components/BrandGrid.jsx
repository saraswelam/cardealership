import SectionHeader from './SectionHeader.jsx';

export default function BrandGrid({ content }) {
  const isArabic = content.dir === 'rtl';

  return (
    <section className="page-section" id="brands">
      <SectionHeader title={content.sectionTitles.brands} eyebrow="Brand radar" />
      <div className="brand-grid">
        {content.brands.map(([name, logo, enDescription, arDescription, image]) => (
          <article className="glass-card brand-card" key={name}>
            <img src={image} alt={`${name} vehicle`} />
            <div className="brand-card-body">
              <span className="brand-logo">{logo}</span>
              <h3>{name}</h3>
              <p>{isArabic ? arDescription : enDescription}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
