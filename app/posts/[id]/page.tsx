import { API_ENDPOINTS, API_URL } from "@/utils/constants";
import { getData } from "@/utils/helpers";
import type { IPageProps } from "@/utils/types";
import PostView from "@/views/Post";

export default async function Post({ params }: IPageProps) {
  const { id } = await params;
  const post = await getData(`${API_URL}${API_ENDPOINTS.posts}/${id}`);

  return <PostView post={post} />;
}
