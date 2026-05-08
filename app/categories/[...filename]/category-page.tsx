"use client";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { tinaField, useTina } from "tinacms/dist/react";
import type { CategoryQuery } from "../../../tina/__generated__/types"; // change as needed

import { Blocks } from "../../../components/layout/Blocks"; // Adjust path if needed

interface CategoryProps { // change as needed
  query: string;
  variables: {
    relativePath: string;
  };
  data: CategoryQuery; // change as needed
  //categories: any[]; // <--- Added this to the interface
}

export default function CategoryPage(props: CategoryProps) { // change as needed
  // data passes though in production mode and data is updated to the sidebar data in edit-mode
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const category = data.category; // change as needed
  return (
    <div data-tina-field={tinaField(category)}>
      {/* <section className="padded-v-large">
        <div className="row">
          <div className="columns">
            <h1 data-tina-field={tinaField(category, "name")} className="text-4xl font-bold">{category.name}</h1>
            <TinaMarkdown content={content} />
          </div>
        </div>
      </section> */}

      <Blocks blocks={data.category.blocks ?? []} />
    </div>
  );
}
