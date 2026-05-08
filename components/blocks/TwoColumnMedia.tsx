import React from "react";

import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";

import { brandColors } from "../../tina/branding";

// 1. The Schema Definition
export const twoColumnMediaBlockSchema: Template = {
  name: "twoColumnMedia",
  label: "2-Column Media",
  ui: {
    // Now the sidebar will update in real-time as the client types the title!
    itemProps: (item) => ({
      label: item?.title ? `Section: ${item.title}` : "New Content Block", // change as needed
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
      type: "string",
      name: "textPosition",
      label: "Text Position",
      required: true,
      options: [
        {
          value: "text-left",
          label: "Left"
        },
        {
          value: "text-right",
          label: "Right"
        }
      ]
    },
    {
      type: "image",
      name: "image", 
      label: "Image"
    },
    {
      type: "string",
      name: "imageAlt",
      label: "Alt text",
      description: "Describe the image for SEO and accessibility"
    },
  ],
};

// 2. The React Component
export const TwoColumnMedia = ({ data }) => {
  const hasBody = data.body && data.body.children && data.body.children.length > 0;
  return (
    <section
      data-tina-field={tinaField(data)} // Highlighting for the whole block
      className={`layout-two-column-media padded-v-xlarge ${data.textPosition} ${data.backgroundColor || ''}`}
    >
      <div className="row">
        {data.image && (
        <div 
          data-tina-field={tinaField(data, "image")}
          className="columns two-column-media__media"
        >
          <img src={data.image} alt={data.imageAlt} className="full-width" loading="lazy" />
        </div>
        )}
        <div
          data-tina-field={tinaField(data, "body")}
          className="columns two-column-media__copy"
        >
          <TinaMarkdown content={data.body} />
        </div>
      </div>
    </section>
  );
};