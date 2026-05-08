import { Collection } from "tinacms";

export const ProductCollection: Collection = {
  name: "product",
  label: "Products",
  path: "content/products",
  format: "mdx", // Make sure this matches exactly
  fields: [
    {
      type: "string",
      name: "name",
      label: "Product Name",
      isTitle: true,
      required: true,
    },
    {
      type: "string",
      name: "sku",
      label: "Product SKU / ID",
      required: true,
    },
    {
      type: "number",
      name: "price",
      label: "Price",
    },
    {
      type: "reference",
      name: "category",
      label: "Product Category",
      collections: ["category"],
      ui: {
        optionComponent: (props) => {
          return props.name || props.id;
        },
      },
    },
    {
      type: "image", // The magic field
      name: "image",
      label: "Product Image",
    },
    {
      type: "rich-text", // The magic field
      name: "description",
      label: "Product Description",
    },
  ],
  ui: {
    // 1. The Automated Filename Logic
    filename: {
      readonly: true, // Prevents the user from typing in the Filename box
      slugify: (values) => {
        return values?.sku
          ?.toLowerCase()
          ?.replace(/[^a-zA-Z0-9\s]/g, '') // 1. Remove everything that isn't a letter, number, or space
          ?.replace(/\s+/g, '-')           // 2. Replace one or more spaces with a single dash
          ?.trim();                        // 3. Trim any hanging spaces at the start or end
      },
    },
    // UI for the 'view page' button / hide/show editing panel button - tells the UI which page to open
    router: ({ document }) => {
      // If your website shows categories at /categories/[filename]
      return `/products/${document._sys.filename}`;
    },
  },
};