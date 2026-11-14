type PlannedPageProps = {
  eyebrow: string;
  title: string;
  message: string;
};

export function PlannedPage({ eyebrow, title, message }: PlannedPageProps) {
  return (
    <main className="planned-page">
      <section className="site-container planned-page__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-page-heading">{title}</h1>
        <p className="text-body">{message}</p>
        <span className="planned-page__note">This page is reserved for a future stage.</span>
      </section>
    </main>
  );
}
