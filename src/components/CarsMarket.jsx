import SectionHeader from './SectionHeader.jsx';

export default function CarsMarket({ content }) {
  return (
    <section className="page-section market-section" id="new-models">
      <SectionHeader title={content.sectionTitles.market} eyebrow="Market watch" />
      <div className="cars-grid">
        {content.cars.map((car) => (
          <article className="glass-card car-card" key={car.id}>
            <img src={car.image} alt={`${car.brand} ${car.model}`} />
            <div className="car-card-body">
              <span>{car.brand}</span>
              <h3>{car.model}</h3>
              <strong>{car.price}</strong>
              <ul>
                {car.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
