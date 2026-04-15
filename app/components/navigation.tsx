'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md dark:bg-black/70 border-b border-gray-200/50 dark:border-gray-700/50 transition-all">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl text-gray-500 dark:text-gray-400 font-semibold tracking-tight">
              Muhammad Fandu
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base font-medium transition-colors hover:text-gray-900 dark:hover:text-white ${
                  pathname === item.href
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {/* <div className="pl-4 border-l border-gray-200 dark:border-gray-700">
              <ThemeToggle />
            </div> */}
          </div>
        </div>
      </div>
    </nav>
  );
}
