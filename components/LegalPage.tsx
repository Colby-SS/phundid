import { readFileSync } from "node:fs";
import { join } from "node:path";
import PageTitle from "./PageTitle";

// Legal copy is kept word-for-word from the live site in content/legal/*.html.
export default function LegalPage({ title, file }: { title: string; file: string }) {
  const html = readFileSync(join(process.cwd(), "content", "legal", file), "utf8");
  return (
    <>
      <PageTitle title={title} />
      <section className="page-body">
        <div className="container">
          <article className="legal" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  );
}
