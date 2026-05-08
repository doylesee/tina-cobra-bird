import React from "react";

import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";

import { brandColors } from "../../tina/branding";

// 1. The Schema Definition
export const contentWithBackgroundBlockSchema: Template = {
  name: "contentWithBackground",
  label: "Content with Background",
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
      description: "This is used for internal organization and the block heading"
    },
    {
      type: "string",
      name: "backgroundColor",
      label: "Background Color",
      options: brandColors
    },
    { 
      type: "image",
      name: "image",
      label: "Background Image"
    },
    { 
      type: "image",
      name: "video",
      label: "Background Video"
    },
    { 
      type: "rich-text",
      name: "body",
      label: "Content"
    },
  ],
};

// 2. The React Component
export const ContentWithBackground = ({ data }) => {
  const hasBody = data.body && data.body.children && data.body.children.length > 0;
  return (
    <section
      data-tina-field={tinaField(data)} // Highlighting for the whole block
      className={`layout-content-w-background padded-v-xlarge ${data.backgroundColor || ''} ${!hasBody ? 'no-copy' : ''}`}
    >
      <div className="content-media">
      {data.video ? (
        <video autoPlay loop muted playsInline>
          <source src={data.video} type="video/mp4" />
        </video>
      ) : data.image ? (
        <img src={data.image} alt="" />
      ) : null}
      </div>
      <div
        data-tina-field={tinaField(data, "body")}
        className="content-copy"
      >
        <div className="row">
          <div className="columns">
            <TinaMarkdown content={data.body} />
          </div>
        </div>
      </div>
    </section>
  );
};