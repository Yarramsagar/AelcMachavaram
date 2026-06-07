export default function InfoCard({ label, title, description, meta, tone = 'blue' }) {
  return (
    <article className={`info-card ${tone}`}>
      <div className="card-top">
        <span className="pill">{label}</span>
        {meta && <small>{meta}</small>}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
    </article>
  );
}
