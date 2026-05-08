import React from "react";

import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Template } from "tinacms";
import { tinaField } from "tinacms/dist/react";

import { brandColors } from "../../tina/branding";

// 1. The Schema Definition
export const callToActionsBlockSchema: Template = {
  name: "callToActions",
  label: "Call-to-Actions",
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
    // This is your REPEATER field
    {
      type: "object",
      name: "ctaBoxes",
      label: "CTA Boxes",
      list: true, // This enables the "Add New Item" functionality
      ui: {
        // This labels each item in the sidebar list based on its own title
        itemProps: (item) => ({
          label: item?.heading || "New CTA Box", // change as needed
        }),
      },
      fields: [
        {
          type: "image",
          name: "image",
          label: "Image",
        },
        {
          type: "string",
          name: "heading",
          label: "Heading",
        },
        {
          type: "rich-text",
          name: "blurb",
          label: "Blurb",
        },
        {
          type: "string",
          name: "link",
          label: "Link (URL)",
        },
      ],
    },
  ],
};

// 2. The React Component
export const CallToActions = ({ data }) => {
  return (
    <section
      data-tina-field={tinaField(data)} // Highlighting for the whole block
      className={`layout-call-to-actions padded-v-xlarge ${data.backgroundColor || ''}`}
    >
      <div className="row">
        <div
          data-tina-field={tinaField(data, "body")}
          className="columns"
        >
          <TinaMarkdown content={data.body} />
        </div>
      </div>

      <div className="row">
        {/* 'ctaBoxes' is the array created by our 'list: true' schema.
          We use ?.map to safely loop through the items.
        */}
        {data.ctaBoxes?.map((box, i) => (
          <div
            key={i}
            data-tina-field={tinaField(box)}
            className="columns cta__item-outer space-small"
          >
            <span className="cta__item">
              {box.image && (
              <div
                data-tina-field={tinaField(box, "image")}
                className="cta__item-image space-medium"
              >
                <img src={box.image} alt="" className="space-small" loading="lazy" />
              </div>
              )}
              <h3
                data-tina-field={tinaField(box, "heading")}
                className="heading-4"
              >
                {box.heading}
              </h3>
              <div data-tina-field={tinaField(box, "blurb")}>
                <TinaMarkdown content={box.blurb} />
              </div>
              {box.link && (
              <p><a href="{box.link" data-tina-field={tinaField(box, "link")}>Read more</a></p>
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}