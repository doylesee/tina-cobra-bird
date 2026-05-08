import ProductPage from "./product-page"; // change as needed
import client from "../../../tina/__generated__/client"; // change as needed

export async function generateStaticParams() {
  const products = await client.queries.productConnection(); // change as needed
  const paths = products.data?.productConnection?.edges?.map((edge) => ({ // change as needed
    filename: edge?.node?._sys.breadcrumbs,
  }));

  return paths || [];
}

export default async function Page({
  params,
}: {
  params: { filename: string[] };
}) {
  // 1. Fetch Page data
  const data = await client.queries.product({ // change as needed
    relativePath: `${params.filename.join("/")}.mdx`, // change as needed
  });

  return (
    <ProductPage  // change as needed
      {...data}
    />
  );
}