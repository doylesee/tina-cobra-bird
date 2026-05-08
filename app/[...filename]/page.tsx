import ClientPage from "./client-page";
import client from "../../tina/__generated__/client";

export async function generateStaticParams() {
  const pages = await client.queries.pageConnection();
  const paths = pages.data?.pageConnection?.edges?.map((edge) => ({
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
  const data = await client.queries.page({
    relativePath: `${params.filename}.mdx`,
  });

  // 2. Fetch all Categories
  // const categoryData = await client.queries.categoryConnection();

  // 3. Clean up the category data into a simple array
  // const categories = categoryData.data.categoryConnection.edges?.map(edge => edge?.node) || [];

  return (
    <ClientPage 
      {...data}
      // categories={categories} // Pass them down here!
    />
  );
}