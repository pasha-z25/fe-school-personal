import { API_ENDPOINTS, API_URL } from "@/utils/constants";
import { getData } from "@/utils/helpers";
import PostsView from "@/views/Posts";

export default async function Posts() {
  const posts = await getData(`${API_URL}${API_ENDPOINTS.posts}`);

  return <PostsView posts={posts} />;
}
