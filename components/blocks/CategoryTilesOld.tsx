import React from "react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";

// 1. The Schema Definition
export const categoryTilesBlockSchema: Template = {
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
      type: "rich-text",
      name: "body",
      label: "Content"
    },
  ],
};

// 2. The React Component
export const CategoryTiles = ({ data, categories }) => { // Changed posts to categories
  const hasBody = data.body && data.body.children && data.body.children.length > 0;
  const hasCategories = categories && categories.length > 0;

  return (
    <section className="layout-category-tiles padded-v-large">
      {hasBody && (
        <div className="row">
          <div className="columns space-medium">
            <TinaMarkdown content={data.body} />
          </div>
        </div>
      )}
      <div className="job-category">
        {hasCategories ? (
          <div className="row row--wider job-category-outer">
            {categories.map((category) => (
              <div key={category.id} className="columns medium-6 large-3 end job-category__item-outer">
                {/* Updated link to /categories/ */}
                <a className="job-category__item" href={`/categories/${category._sys.filename}`}>
                  <div className="job-category__item-img">
                    {/* Make sure 'image' or 'thumbnail' matches your Category schema */}
                    <img 
                      src={category.image || '/assets/cobra-bird__default.jpg'} 
                      alt={category.name || "Category"} 
                      loading="lazy" 
                    />
                  </div>
                  <div className="background-1 background-dark padded-medium">
                    <h2 className="heading-5">{category.name}</h2>
                  </div>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="row">
            <div className="columns">
              <br />
              <p>There are no categories at the moment.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};