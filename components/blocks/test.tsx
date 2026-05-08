import React from "react";

import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";

import { brandColors } from "../../tina/branding";

// 1. The Schema Definition
export const categoryTilesBlockSchema: any = {
  name: "categoryTiles",
  label: "Category Tiles",
  ui: {
    // Now the sidebar will update in real-time as the client types the title!
    itemProps: (item) => ({
      label: item?.title ? `Section: ${item.title}` : "New Content Block",
    }),
  },
  fields: [
    {
      type: "string",
      name: "title",
      label: "Admin Label / Title",
      description: "This is used for internal organization and the block heading",
    },
    {
      type: "string",
      name: "backgroundColor",
      label: "Background Color",
      options: brandColors,
    },
    {
      type: "rich-text",
      name: "body",
      label: "Content"
    },
    {
      type: "object",
      name: "categoryList", // Rename to distinguish from the direct reference
      label: "Categories",
      list: true, // This makes the object repeatable
      ui: {
        itemProps: (item) => ({
          label: item?.category ? `Category: ${item.category.split('/').pop().replace('.mdx', '')}` : "Select a Category",
        }),
      },
      fields: [
        {
          type: "reference",
          name: "category", // The actual reference
          label: "Category",
          collections: ['category'],
        },
      ],
    },
  ],
};

// 2. The React Component
// components/blocks/CategoryTiles.tsx

export const CategoryTiles = ({ data }) => {
  return (
    <section className={`layout-category-tiles padded-v-xlarge ${data.backgroundColor || ''}`}>
      {/* ... Title and Body code remains the same ... */}

      <div className="row grid-wrapper" style={{ display: 'flex', flexWrap: 'wrap' }}>
        {data.categoryList?.map((item, i) => {
          const category = item?.category;
          if (!category) return null;

          // Access the filename from the _sys object
          const filename = category._sys?.filename;

          return (
            <div key={i} className="columns medium-3 small-6 tile-container">
              <div className="category-tile-card">
                {/* 1. Image Link */}
                <a href={`/categories/${filename}`}>
                  {category.image && (
                    <div className="tile-image">
                      <img src={category.image} alt={category.name} />
                    </div>
                  )}
                </a>
                
                {/* 2. Text Link */}
                <div className="tile-footer">
                  <h3 className="heading-5">{category.name}</h3>
                  <a href={`/categories/${filename}`} className="subtext">
                    View Category
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};