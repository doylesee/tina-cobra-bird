"use client";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { tinaField, useTina } from "tinacms/dist/react";
import type { ProductQuery } from "../../../tina/__generated__/types"; // change as needed

interface ProductProps { // change as needed
  query: string;
  variables: {
    relativePath: string;
  };
  data: ProductQuery; // change as needed
}

export default function ProductPage(props: ProductProps) { // change as needed
  // data passes though in production mode and data is updated to the sidebar data in edit-mode
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const product = data.product; // change as needed
  return (
    <div data-tina-field={tinaField(product)}> {/* Change as needed */}
      {/* <TinaMarkdown content={content} /> */}
      <section className="padded-v-large">
        <div className="row">
          <div className="columns">
            <h1 data-tina-field={tinaField(product, "name")} className="text-4xl font-bold">{product.name}</h1>
            <div data-tina-field={tinaField(product, "description")} className="space-large">
              <TinaMarkdown content={product.description} />
            </div>
            {product.image && (
              <img src={product.image} alt="" />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
