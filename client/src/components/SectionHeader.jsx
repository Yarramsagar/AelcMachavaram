export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="section-header">
      {eyebrow && <p>{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <span>{description}</span>}
    </div>
  );
}
