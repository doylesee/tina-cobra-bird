import Link from "next/link";

export default function CategoryList(props) {
  return (
    <>
      <h1>Categories</h1>
      <div>
        {props.data.postConnection.edges.map((post) => (
          <div key={post.node.id}>
            <Link href={`/posts/${post.node._sys.filename}`}>
              {post.node._sys.filename}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
