import { getAllLibraryPosts, getLibraryPostBySlug } from "@/lib/library";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { notFound } from "next/navigation";
import Link from "next/link";
import Localized from "@/components/Localized";

// Generate static params for all posts
export async function generateStaticParams() {
  const posts = getAllLibraryPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const post = getLibraryPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  
  return {
    title: `${post.meta.title} | YEE Labs Library`,
    description: post.meta.excerpt,
  };
}

export default async function LibraryPostPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const post = getLibraryPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-6 pt-24 pb-12 md:pt-28 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 md:mb-12 border-b border-white/10 pb-6 md:pb-8">
           <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 font-mono text-sm text-neon-green">
              {post.meta.author && <span className="text-white/80"><Localized en="By " zh="作者：" />{post.meta.author}</span>}
              <span className="text-gray-500">|</span>
              <time>{post.meta.date}</time>
              <span>// {post.meta.tags?.join(", ")}</span>
           </div>
           <h1 className="text-2xl sm:text-3xl md:text-5xl font-orbitron font-bold text-white mb-4 md:mb-6 leading-tight">
             {post.meta.title}
           </h1>
           {post.meta.excerpt && (
             <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
               {post.meta.excerpt}
             </p>
           )}
           {post.meta.source && (
             <div className="mt-4">
               <span className="text-gray-500 font-mono text-sm"><Localized en="Source: " zh="来源：" /></span>
               <a href={post.meta.source} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:text-white transition-colors text-sm font-mono break-all">
                 {post.meta.source}
               </a>
             </div>
           )}
        </header>

        <MarkdownRenderer source={post.content} />
        
        <div className="mt-12 md:mt-20 pt-8 border-t border-white/10 text-center">
          <Link href="/library" className="text-neon-cyan hover:text-white transition-colors font-bold">
            &lt; RETURN_TO_LIBRARY
          </Link>
        </div>
      </div>
    </article>
  );
}
