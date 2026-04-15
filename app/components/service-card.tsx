import Image from 'next/image';

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  badge?: string;
  featured?: boolean;
}

export function ServiceCard({ image, title, description, badge, featured }: ServiceCardProps) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border ${
      featured
        ? 'border-gray-300 shadow-lg dark:border-gray-600'
        : 'border-gray-200/50 dark:border-gray-700/50'
    } bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300`}>
      {featured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 text-xs font-semibold">
            {badge || 'Featured'}
          </span>
        </div>
      )}

      <div className="aspect-video relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={featured}
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white mb-3">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-4">
          {description}
        </p>

        <button className="w-full inline-flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 px-6 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          Learn More
        </button>
      </div>
    </div>
  );
}
