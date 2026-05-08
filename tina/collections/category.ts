import { Collection } from "tinacms"; // .ts way

import { twoColumnMediaBlockSchema } from "../../components/blocks/TwoColumnMedia";
import { callToActionsBlockSchema } from "../../components/blocks/CallToActions";
import { categoryTilesBlockSchema } from "../../components/blocks/CategoryTiles";
import { contentWithBackgroundBlockSchema } from "../../components/blocks/ContentWithBackground";
import { productListBlockSchema } from "../../components/blocks/ProductList";

export const CategoryCollection: Collection = {
  name: "category",
  label: "Categories",
  path: "content/categories",
  format: "mdx", // Make sure this matches exactly
  fields: [
    {
      type: "string",
      name: "name",
      label: "Category Name",
      isTitle: true,
      required: true,
    },
    {
      type: "image", // The magic field
      name: "image",
      label: "Category Image",
    },
    {
      type: "object",
      list: true, // This allows multiple blocks to be added
      name: "blocks",
      label: "Sections",
      templates: [
        // Pull in your blocks here
        twoColumnMediaBlockSchema,
        callToActionsBlockSchema,
        categoryTilesBlockSchema,
        contentWithBackgroundBlockSchema,
        productListBlockSchema,
        // You can add more block templates here later
      ],
    },
  ],
  ui: {
    // 1. The Automated Filename Logic
    filename: {
      readonly: true, // Prevents the user from typing in the Filename box
      slugify: (values) => {
        return values?.name
          ?.toLowerCase()
          ?.replace(/[^a-zA-Z0-9\s]/g, '') // 1. Remove everything that isn't a letter, number, or space
          ?.replace(/\s+/g, '-')           // 2. Replace one or more spaces with a single dash
          ?.trim();                        // 3. Trim any hanging spaces at the start or end
      },
    },
    // UI for the 'view page' button / hide/show editing panel button - tells the UI which page to open
    router: ({ document }) => {
      // If your website shows categories at /categories/[filename]
      return `/categories/${document._sys.filename}`;
    },
  },
};