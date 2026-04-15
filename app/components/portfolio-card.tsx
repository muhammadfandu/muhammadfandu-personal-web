import Link from 'next/link';
import { PortfolioItem } from '../data/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700" />

      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight mb-2 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
          {item.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {item.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
          {item.techStack.length > 4 && (
            <span className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
              +{item.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="flex gap-3">
          {item.liveUrl && (
            <Link
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              View Demo
            </Link>
          )}
          {item.githubUrl && (
            <Link
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              GitHub
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
