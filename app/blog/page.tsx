import { blogData } from '../data/blog';
import { BlogCard } from '../components/blog-card';

export const metadata = {
  title: 'Blog | Muhammad Fandu',
  description: 'Thoughts, tutorials, and insights on web development and technology.',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4">
            Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
            Thoughts on web development, technology, and the craft of building
            digital experiences. Sharing lessons learned and insights gained along the way.
          </p>
        </header>

        {blogData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {blogData.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-6 dark:bg-gray-700 dark:border-gray-600" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No posts yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Blog posts will appear here once they are published.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
