import BlogDetailsRendering from '@/renderning/blogDetails';
import { getBlogByIdOrSlug, getAllBlogs } from '@/data/blogData';

export async function generateStaticParams() {
    const posts = getAllBlogs();
    const paramsList = [];
    
    posts.forEach((post) => {
        // Support both numeric id (e.g. /blog/1) and slug (e.g. /blog/institutional-trading-strategies...)
        paramsList.push({ slug: String(post.id) });
        paramsList.push({ slug: post.slug });
    });

    return paramsList;
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const slug = resolvedParams?.slug;
    const blog = getBlogByIdOrSlug(slug);

    if (!blog) {
        return {
            title: 'Article Not Found | FIFO Markets Insights',
            description: 'The requested insight article could not be found.',
        };
    }

    return {
        title: `${blog.title} | FIFO Markets Insights`,
        description: blog.summary || 'In-depth market intelligence and trading guides from FIFO Markets.',
        openGraph: {
            title: blog.title,
            description: blog.summary,
            type: 'article',
            publishedTime: blog.date,
            authors: [blog.author],
        },
    };
}

export default async function BlogDetailsPage({ params }) {
    const resolvedParams = await params;
    const slug = resolvedParams?.slug;
    const blog = getBlogByIdOrSlug(slug);

    return (
        <div>
            <BlogDetailsRendering blog={blog} />
        </div>
    );
}
