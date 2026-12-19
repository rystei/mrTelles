type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  light = false,
}: Props) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={titleId}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
