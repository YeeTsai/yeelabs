import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import FilteredPostList from "@/components/FilteredPostList";
import Localized from "@/components/Localized";

export const metadata = {
  title: "Engineering Logs | YEE Labs",
  description: "Technical writings on Blockchain, AI, and Financial Engineering.",
};

export default function BlogListingPage() {
  const posts = getAllPosts();

  return (
    <div className="container mx-auto px-6 pt-24 pb-12 md:pt-28 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-3 md:mb-4">
          <Localized
            en={<>ENGINEERING <span className="text-neon-cyan">LOGS</span></>}
            zh={<>工程<span className="text-neon-cyan">日志</span></>}
          />
        </h1>
        <p className="text-gray-400 mb-10 md:mb-12 md:text-lg">
          <Localized
            en="Insights from the intersection of Decentralized Finance and Artificial Intelligence."
            zh="来自去中心化金融与人工智能交叉领域的思考。"
          />
        </p>

        <FilteredPostList
          posts={posts}
          basePath="/blog"
          type="blog"
          emptyMessage={{ en: "No logs found for selected language.", zh: "当前语言下暂无日志。" }}
        />
      </div>
    </div>
  );
}
