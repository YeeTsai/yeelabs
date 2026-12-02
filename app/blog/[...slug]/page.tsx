import { getAllPosts, getPostBySlug } from "@/lib/blog";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { notFound } from "next/navigation";

// Generate static params for all posts
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: `${post.meta.title} | YEE Labs`,
    description: post.meta.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-6 pt-24 pb-12 md:pt-28 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 md:mb-12 border-b border-white/10 pb-6 md:pb-8">
           <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 font-mono text-sm text-neon-green">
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
        </header>

        <MarkdownRenderer source={post.content} />
        
        <div className="mt-12 md:mt-20 pt-8 border-t border-white/10 text-center">
          <a href="/blog" className="text-neon-cyan hover:text-white transition-colors font-bold">
            &lt; RETURN_TO_LOGS
          </a>
        </div>
      </div>
    </article>
  );
}
