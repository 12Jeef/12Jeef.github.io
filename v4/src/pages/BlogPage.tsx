import { useNavigate, useParams } from "react-router-dom";
import Page from "../components/Page";
import type { FullPost } from "../features/post";
import PostCard from "../components/PostCard";
import { useEffect } from "react";
import Background from "../components/Background";
import OnWriting from "../components/posts/OnWriting";
import OnArt from "../components/posts/OnArt";

export type BlogPageProps = {};

export default function BlogPage({}: BlogPageProps) {
  const { postName } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (postName == null) return;
    for (const post of posts) if (post.name === postName) return;
    navigate("/blog");
  }, [postName]);

  const post = posts.find((post) => post.name === postName);

  return (
    <Page>
      <Background
        background="var(--color-mg)"
        logo={false}
        type="solid"
        className="opacity-20"
      />
      <Background logo={false} type="outline" className="opacity-10" />
      <div className="max-w-[40rem] w-full flex flex-col items-stretch justify-start gap-2">
        {postName == null &&
          [...posts]
            .reverse()
            .map((post, i) => <PostCard key={i} post={post} />)}
        {post && <post.post post={post} />}
      </div>
    </Page>
  );
}

const posts: FullPost[] = [OnWriting, OnArt];
