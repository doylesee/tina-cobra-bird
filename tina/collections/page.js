/**
* @type {import('tinacms').Collection} // .js way
*/

import { twoColumnMediaBlockSchema } from "../../components/blocks/TwoColumnMedia";
import { callToActionsBlockSchema } from "../../components/blocks/CallToActions";
import { categoryTilesBlockSchema } from "../../components/blocks/CategoryTiles";
import { contentWithBackgroundBlockSchema } from "../../components/blocks/ContentWithBackground";

export default {
  label: "Page",
  name: "page",
  path: "content/page",
  format: "mdx",
  fields: [
    {
      type: "string",
      label: "Title",
      name: "title",
      isTitle: true,
      required: true,
    },
    // {
    //   name: "body",
    //   label: "Main Content",
    //   type: "rich-text",
    //   isBody: true,
    // },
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
        // You can add more block templates here later
      ],
    },
  ],

  ui: {
    // 1. The Automated Filename Logic
    filename: {
      readonly: true, // Prevents the user from typing in the Filename box
      slugify: (values) => {
        return values?.title
          ?.toLowerCase()
          ?.replace(/[^a-zA-Z0-9\s]/g, '') // 1. Remove everything that isn't a letter, number, or space
          ?.replace(/\s+/g, '-')           // 2. Replace one or more spaces with a single dash
          ?.trim();                        // 3. Trim any hanging spaces at the start or end
      },
    },
    // UI for the 'view page' button / hide/show editing panel button - tells the UI which page to open
    router: ({ document }) => {
      if (document._sys.filename === "home") {
        return `/`;
      }
      return `/${document._sys.filename}`;
    },
  },
};
