import { Post } from "@/utils/types";
import Link from "next/link";

export default function PostsView({ posts }: { posts: Post[] }) {
  return (
    <section className="container mx-auto">
      <h1>Posts page</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
