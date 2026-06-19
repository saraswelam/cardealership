export default function Ticker({ label, items }) {
  return (
    <section className="ticker">
      <strong>{label}</strong>
      <div className="ticker-track">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </section>
  );
}
