import { Post } from "@/utils/types";
import Link from "next/link";

export default function PostView({ post }: { post: Post }) {
  const POST_MIN_COUNT = 1;
  const POST_MAX_COUNT = 100;

  return (
    <section className="container mx-auto">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <p>{post.body}</p>

      <div className="pagination flex items-center justify-between">
        <Link
          href={`/posts/${post.id - 1}`}
          className={post.id > POST_MIN_COUNT ? "" : "pointer-events-none"}
        >
          Prev
        </Link>
        <Link
          href={`/posts/${post.id + 1}`}
          className={post.id < POST_MAX_COUNT ? "" : "pointer-events-none"}
        >
          Next
        </Link>
      </div>
    </section>
  );
}
