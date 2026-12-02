import Link from "next/link";
import { getAllLibraryPosts } from "@/lib/library";
import FilteredPostList from "@/components/FilteredPostList";
import Localized from "@/components/Localized";

export const metadata = {
  title: "Digital Library | YEE Labs",
  description: "Curated collection of valuable external articles and resources.",
};

export default function LibraryListingPage() {
  const posts = getAllLibraryPosts();

  return (
    <div className="container mx-auto px-6 pt-24 pb-12 md:pt-28 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-3 md:mb-4">
          <Localized
            en={<>DIGITAL <span className="text-neon-cyan">LIBRARY</span></>}
            zh={<>数字<span className="text-neon-cyan">图书馆</span></>}
          />
        </h1>
        <p className="text-gray-400 mb-10 md:mb-12 md:text-lg">
          <Localized
            en="Curated collection of valuable external articles and resources."
            zh="精选的优质外部文章与资源合集。"
          />
        </p>

        <FilteredPostList
          posts={posts}
          basePath="/library"
          type="library"
          emptyMessage={{ en: "No archives found for selected language.", zh: "当前语言下暂无文章。" }}
        />
      </div>
    </div>
  );
}
