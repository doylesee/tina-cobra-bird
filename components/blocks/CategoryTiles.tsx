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
          ui: {
            optionComponent: (props) => {
              return props.name || props.id;
            },
          },
        },
      ],
    },
  ],
};

// 2. The React Component
// components/blocks/CategoryTiles.tsx

export const CategoryTiles = ({ data }) => {
  return (
    <section
      data-tina-field={tinaField(data)}
      className={`layout-category-tiles padded-v-xlarge ${data.backgroundColor || ''}`}
    >
      {data.body && (
        <div className="row">
          <div
            data-tina-field={tinaField(data, "body")}
            className="columns space-medium"
          >
            <TinaMarkdown content={data.body} />
          </div>
        </div>
      )}
      
      <div className="job-category">
        <div className="row row--wider job-category-outer">
          {/* We now map over 'categoryList' instead of 'selectedCategories' */}
          {data.categoryList?.map((item, i) => {
            // Reach into the object to get the referenced category data
            const category = item?.category;

            if (!category) return null;
            
            // Access the filename from the _sys object
            const filename = category._sys?.filename;

            return (
              <div
                key={i}
                data-tina-field={tinaField(category)}
                className="columns medium-6 large-3 end job-category__item-outer"
              >
                <a className="job-category__item" href={`/categories/${filename}`}>
                  {category.image && (
                    <div className="job-category__item-img">
                      <img src={category.image} alt="" loading="lazy" />
                    </div>
                  )}
                  <div className="background-1 background-dark padded-medium">
                    <h2 className="heading-5">{category.name}</h2>
                    {/* <p className="space-xsmall">16 available products</p> */}
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};