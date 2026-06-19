import { Gauge, Settings2, Zap } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from './SectionHeader.jsx';

export default function CarComparison({ content }) {
  const [firstId, setFirstId] = useState(content.cars[0].id);
  const [secondId, setSecondId] = useState(content.cars[2].id);
  const first = content.cars.find((car) => car.id === firstId);
  const second = content.cars.find((car) => car.id === secondId);
  const metrics = [
    ['horsepower', 'hp', <Zap size={18} />],
    ['torque', 'torque', <Gauge size={18} />],
    ['engine', 'engine', <Settings2 size={18} />],
    ['transmission', 'transmission', <Settings2 size={18} />],
    ['fuel', 'fuel', <Gauge size={18} />],
  ];

  return (
    <section className="page-section comparison-section" id="comparisons">
      <SectionHeader title={content.sectionTitles.compare} eyebrow="Spec duel" />
      <div className="comparison-panel glass-card">
        <div className="compare-selectors">
          <label>
            <span>{content.sectionTitles.selectOne}</span>
            <select value={firstId} onChange={(event) => setFirstId(event.target.value)}>
              {content.cars.map((car) => (
                <option value={car.id} key={car.id}>
                  {car.brand} {car.model}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{content.sectionTitles.selectTwo}</span>
            <select value={secondId} onChange={(event) => setSecondId(event.target.value)}>
              {content.cars.map((car) => (
                <option value={car.id} key={car.id}>
                  {car.brand} {car.model}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="compare-table">
          {metrics.map(([labelKey, valueKey, icon]) => (
            <div className="compare-row" key={labelKey}>
              <span className="metric-label">
                {icon}
                {content.labels[labelKey]}
              </span>
              <strong>{first[valueKey]}</strong>
              <strong>{second[valueKey]}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
