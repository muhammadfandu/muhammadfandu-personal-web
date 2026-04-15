export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with React and Node.js, featuring real-time inventory management and secure payment processing.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/project'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    techStack: ['TypeScript', 'Next.js', 'PostgreSQL', 'WebSocket'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/project'
  },
  {
    id: '3',
    title: 'AI Chat Assistant',
    description: 'An intelligent chat assistant powered by OpenAI API, featuring context-aware conversations and custom knowledge base integration.',
    techStack: ['Python', 'FastAPI', 'React', 'OpenAI API'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/project'
  }
];
