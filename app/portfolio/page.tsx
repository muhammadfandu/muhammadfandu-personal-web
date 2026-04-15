import { portfolioData } from '../data/portfolio';
import { PortfolioCard } from '../components/portfolio-card';

export const metadata = {
  title: 'Portfolio | Muhammad Fandu',
  description: 'Explore my portfolio of projects and applications.',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4">
            Portfolio
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
            A collection of my recent projects and applications. Each piece represents
            a journey of learning, problem-solving, and creating value.
          </p>
        </header>

        {portfolioData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-6 dark:bg-gray-700 dark:border-gray-600" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No projects yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Projects will appear here once they are added to the portfolio.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
