type SectionIntroProps = {
  id?: string;
  eyebrow: string;
  heading: string;
  description?: string;
  className?: string;
};

export function SectionIntro({ id, eyebrow, heading, description, className = "" }: SectionIntroProps) {
  return (
    <div className={`section-intro ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="text-section-heading">{heading}</h2>
      {description ? <p className="section-intro__description text-body">{description}</p> : null}
    </div>
  );
}
