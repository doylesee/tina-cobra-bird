import CategoryPage from "./category-page"; // change as needed
import client from "../../../tina/__generated__/client"; // change as needed

export async function generateStaticParams() {
  const categories = await client.queries.categoryConnection(); // change as needed
  const paths = categories.data?.categoryConnection?.edges?.map((edge) => ({ // change as needed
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
  const data = await client.queries.category({ // change as needed
    relativePath: `${params.filename.join("/")}.mdx`, // change as needed
  });

  // 2. Fetch all Categories
  // const categoryData = await client.queries.categoryConnection();

  // 3. Clean up the category data into a simple array
  // const categories = categoryData.data.categoryConnection.edges?.map(edge => edge?.node) || [];

  return (
    <CategoryPage  // change as needed
      {...data}
      // categories={categories} // Pass them down here!
    />
  );
}