// import React from "react";

// import { ContentWithBackground } from "../../components/blocks/ContentWithBackground";
// import { TwoColumnMedia } from "../../components/blocks/TwoColumnMedia";

// export const Blocks = ({ blocks }: { blocks: any[] }) => {
//   if (!blocks) return null;

//   return (
//     <>
//       {blocks.map((block, i) => {
//         switch (block.__typename) {
//           case "PageBlocksTwoColumnMedia":
//             return <TwoColumnMedia key={i} data={block} />;
//           case "PageBlocksContentWithBackground":
//             return <ContentWithBackground key={i} data={block} />;
//           default:
//             console.log("Unrecognized block:", block.__typename);
//             return null;
//         }
//       })}
//     </>
//   );
// };
import React from "react";

// Import your block components
import { TwoColumnMedia } from "../../components/blocks/TwoColumnMedia";
import { CallToActions } from "../../components/blocks/CallToActions";
import { CategoryTiles } from "../../components/blocks/CategoryTiles";
import { ContentWithBackground } from "../../components/blocks/ContentWithBackground";
import { ProductList } from "../../components/blocks/ProductList";

/**
 * A map that links the Tina template name to the actual React component.
 * The keys here should match the 'name' property defined in your block schemas.
 */
const blockComponents: Record<string, React.FC<any>> = {
  twoColumnMedia: TwoColumnMedia,
  categoryTiles: CategoryTiles,
  callToActions: CallToActions,
  contentWithBackground: ContentWithBackground,
  productList: ProductList,
};

export const Blocks = ({ blocks }: { blocks: any[] }) => {
  if (!blocks) return null;

  return (
    <>
      {blocks.map((block, i) => {
        /**
         * Tina's __typename usually follows the pattern: CollectionBlocksTemplateName
         * Example: "PageBlocksTwoColumnMedia"
         * We want to extract "TwoColumnMedia" (the template name)
         */
        
        // 1. Get the template name from the __typename
        // This regex looks for the string after "Blocks"
        const templateName = block.__typename?.split("Blocks").pop();

        // 2. Convert to camelCase to match our mapping keys if necessary.
        // If your schema 'name' is "twoColumnMedia", we ensure it matches.
        const normalizedName = templateName
          ? templateName.charAt(0).toLowerCase() + templateName.slice(1)
          : "";

        // 3. Find the component in our map
        const Component = blockComponents[normalizedName];

        if (!Component) {
          console.warn(`No component found for block type: ${block.__typename}`);
          return null;
        }

        return <Component key={i} data={block} />;
      })}
    </>
  );
};