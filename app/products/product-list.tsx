import Link from "next/link";

export default function ProductList(props) {
  return (
    <>
      <h1>Products</h1>
      <div>
        {props.data.productConnection.edges.map((post) => (
          <div key={post.node.id}>
            <Link href={`/products/${post.node._sys.filename}`}>
              {post.node._sys.filename}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
