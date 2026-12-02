import LinkCard from "../components/LinkCard.tsx";
import Page from "../components/Page.tsx";
import { posts } from "../data/blog.ts";

export default function Blog() {
  return (
    <Page banner="none" heading="Blog" current="blog">
      <LinkCard
        title="blog"
        items={posts}
        empty="Posts will appear here. Please check back later."
      />
    </Page>
  );
}
