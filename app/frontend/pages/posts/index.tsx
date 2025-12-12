import { Head, Link } from "@inertiajs/react";
import { Fragment } from "react";
// import Post from "./post";
import { PostType } from "./types";

interface IndexProps {
  posts: PostType[];
  flash: { notice?: string };
}

export default function Index({ posts, flash }: IndexProps) {
  return (
    <>
      <Head title="Posts" />
      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        {flash.notice && (
          <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
            {flash.notice}
          </p>
        )}
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-4xl">Posts</h1>
          <a
            href="/posts/new"
            className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
          >
            New post
          </a>
        </div>

        <div className="min-w-full my-5 border-t-2 border-blue-50 pt-3">
          {posts.map((post) => (
            <Fragment key={post.id}>
              <div className="flex justify-between my-2">
                <div className="flex text-xl">
                  {post.id}.{" "}
                  <h3 className="text-3xl font-bold">{post.title}</h3>
                </div>
                <Link
                  href={`/posts/${post.id}`}
                  className="rounded p-2 bg-blue-100 inline-block font-medium"
                >
                  Show this post
                </Link>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
