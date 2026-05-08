import React, { useEffect, useState } from "react";

import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";
import { client } from "../../tina/__generated__/client";

import { brandColors } from "../../tina/branding";

// 1. The Schema Definition
export const productListBlockSchema: Template = {
  name: "productList",
  label: "Product List",
  ui: {
    itemProps: (item) => ({
      label: item?.category ? `Products: ${item.category}` : "New Product List",
    }),
  },
  fields: [
    {
      type: "reference",
      name: "category",
      label: "Filter by Category",
      collections: ["category"],
    },
    {
      type: "rich-text",
      name: "body",
      label: "Content"
    },
  ],
};

// 2. The React Component
export const ProductList = ({ data }) => {
  // Fix 1: Tell TypeScript this state will hold an array of "any" objects (or specific Product types)
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!data.category) {
        setLoading(false);
        return;
      }
      
      setLoading(true);
      
      try {
        const productsResponse = await client.queries.productConnection();
        // Fix 2: Cast the edges to any[] so TypeScript stops worrying about the "node" structure
        const allProducts = (productsResponse.data.productConnection.edges || []) as any[];

        const filtered = allProducts.filter((p) => {
          // Now p.node will be recognized
          const productCategoryId = p.node.category?.id || p.node.category;
          const selectedCategoryId = data.category?.id || data.category;
          return productCategoryId === selectedCategoryId;
        });

        setProducts(filtered);
      } catch (error) {
        console.error("Error fetching products for ProductList:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [data.category]);

  return (
    <section
      data-tina-field={tinaField(data)} // Highlighting for the whole block
      className={`layout-product-list padded-v-xlarge ${data.backgroundColor || ''}`}
    >
      <div className="row">
        <div className="columns">
          <TinaMarkdown content={data.body} />
        </div>
      </div>
      
      {loading && <p>Loading products...</p>}
      
      {/* ... existing loading/empty checks ... */}

      <div className="job-category">
        <div className="row row--wider job-category-outer">
          {/* Fix 3: TypeScript now knows 'p' has a 'node' property from the state type above */}
          {products.map((p) => (
            <div
              key={p.node.id}
              className="columns medium-6 large-3 end job-category__item-outer"
            >
              <a className="job-category__item" href="#">
                {p.node.image && (
                  <div className="job-category__item-img space-small">
                    <img src={p.node.image} alt="" loading="lazy" />
                  </div>
                )}
                <h3>{p.node.name}</h3>
                <p>
                  <span className="color-2">SKU: {p.node.sku}</span><br />
                  {p.node.price ? `$${p.node.price}` : 'Price on request'}
                </p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};