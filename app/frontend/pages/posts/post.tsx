import { PostType } from "./types";

interface PostProps {
  post: PostType;
}

export default function Post({ post }: PostProps) {
  return (
    <div>
      <h1 className="my-5 text-2xl underline font-bold">
        {post.title?.toString()}
      </h1>
      <p className="my-5">{post.body?.toString()}</p>
    </div>
  );
}
