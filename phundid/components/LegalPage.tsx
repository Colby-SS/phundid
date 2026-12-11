import { readFileSync } from "node:fs";
import { join } from "node:path";
import PageTitle from "./PageTitle";

// Legal copy is kept word for word from the original site in content/legal/*.html.
export default function LegalPage({ title, file, path }: { title: string; file: string; path: string }) {
  const html = readFileSync(join(process.cwd(), "content", "legal", file), "utf8");
  return (
    <>
      <PageTitle title={title} path={path} />
      <section className="page-body">
        <div className="wrap">
          <article className="legal" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  );
}
