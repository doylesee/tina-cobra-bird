import ProductList from "./product-list";
import { client } from "../../tina/__generated__/client";

export default async function Page() {
  const products = await client.queries.productConnection();

  return <ProductList {...pages} />;
}
