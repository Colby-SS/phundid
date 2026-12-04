export default function PageTitle({ title }: { title: string }) {
  return (
    <>
      <section className="page-title">
        <div className="container">
          <h1>{title}</h1>
        </div>
      </section>
      <div className="wave-top" aria-hidden="true" />
    </>
  );
}
