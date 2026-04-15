export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  readingTime: number;
  imageUrl?: string;
  tags: string[];
}

export const blogData: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable React Applications',
    excerpt: 'Learn the best practices for building large-scale React applications that are maintainable, performant, and easy to debug.',
    date: '2024-03-15',
    readingTime: 5,
    tags: ['React', 'JavaScript', 'Architecture']
  },
  {
    id: '2',
    title: 'The Future of Web Development',
    excerpt: 'Exploring emerging technologies and trends that are shaping the future of web development, from AI integration to new frameworks.',
    date: '2024-02-28',
    readingTime: 8,
    tags: ['Web Development', 'AI', 'Future Tech']
  },
  {
    id: '3',
    title: 'Mastering TypeScript in 2024',
    excerpt: 'A comprehensive guide to advanced TypeScript features and patterns that will level up your type-safe development workflow.',
    date: '2024-01-20',
    readingTime: 10,
    tags: ['TypeScript', 'Programming', 'Tutorial']
  }
];
