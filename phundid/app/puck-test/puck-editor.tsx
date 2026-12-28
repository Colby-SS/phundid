"use client";

import { Puck, type Config, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

type HeroProps = { title: string; body: string };

const config: Config<{ Hero: HeroProps }> = {
  components: {
    Hero: {
      fields: {
        title: { type: "text" },
        body: { type: "textarea" },
      },
      defaultProps: {
        title: "Dental financing that makes sense",
        body: "Test section. Edit me in the editor.",
      },
      render: ({ title, body }) => (
        <section style={{ padding: "3rem 1.5rem" }}>
          <h1>{title}</h1>
          <p>{body}</p>
        </section>
      ),
    },
  },
};

const initialData: Data<{ Hero: HeroProps }> = {
  content: [
    {
      type: "Hero",
      props: { id: "Hero-1", title: "Dental financing that makes sense", body: "Test section." },
    },
  ],
  root: { props: {} },
};

export default function PuckEditor() {
  return (
    <Puck
      config={config}
      data={initialData}
      onPublish={() => {
        // Test only: nothing is saved anywhere.
      }}
    />
  );
}
