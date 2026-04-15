import Link from "next/link";
import Image from "next/image";
import { ServiceCard } from "./components/service-card";

interface SocialLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

type Service = {
  id: string;
  image: string;
  title: string;
  description: string;
  badge?: string;
  featured?: boolean;
};

const services: Service[] = [
  {
    id: 'web',
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451be9c?w=800&h=600&fit=crop',
    title: 'Web Development',
    description: 'Dedicated Web Developer with a solid Angular foundation, specialize in creating dynamic and user-friendly web applications.',
    badge: 'Featured',
    featured: true,
  },
  {
    id: 'design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994e5?w=800&h=600&fit=crop',
    title: 'Graphic Design',
    description: 'Specialized in design programs including Affinity Designer and Figma, create visually attractive and impactful designs.',
  },
  {
    id: 'consulting',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    title: 'General Consultant',
    description: 'Provide valuable guidance to individuals and organizations through deep expertise and insights.',
  },
];

const socialLinks: SocialLink[] = [
  {
    href: "https://www.instagram.com/muhammadfandu",
    label: "Instagram",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    )
  },
  {
    href: "https://www.linkedin.com/in/muhammad-widodo/",
    label: "LinkedIn",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
      </svg>
    )
  },
  {
    href: "https://medium.com/@muhammadfandu",
    label: "Medium",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2.846 6.887c.03-.295-.083-.586-.303-.784l-2.24-2.7v-.403h6.958l5.378 11.795 4.728-11.795h6.633v.403l-1.916 1.837c-.165.126-.247.317-.247.605v12.86c0 .295-.083.53-.248.604l-1.916 1.837v.403h-9.412v-.403l-1.939-1.837c-.165-.126-.248-.317-.248-.604V7.187c0-.295-.083-.53-.248-.604L2.846 6.887v-.001v-.001v-.001-.001zm-.246 15.179v.539h9.125v-.539l1.67-1.605V7.257l-1.67-1.606v-.539H2.6v.539l1.67 1.606v13.805l-1.67 1.605z"/>
      </svg>
    )
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 md:py-40 lg:py-48">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Professional workspace"
            fill
            className="object-cover opacity-90 dark:opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/50 dark:from-black/50 dark:to-black/70" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-gray-200 to-gray-400 dark:from-white dark:to-gray-400 bg-clip-text text-transparent mb-6 animate-fade-in-up">
              Hello, I Am Muhammad Fandu
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 dark:text-gray-400 max-w-4xl mb-8 animate-fade-in-up animation-delay-400">
              Frontend Web Artisan crafting digital experiences with code
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up animation-delay-600">
              <Link
                href="mailto:muhammad.p.widodo@gmail.com"
                className="flex items-center justify-center rounded-full bg-gray-900 text-white px-8 py-3 text-base font-medium hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors"
              >
                Contact Me
              </Link>
              <Link
                href="/portfolio"
                className="flex items-center justify-center rounded-full border border-gray-300 text-gray-200 px-8 py-3 text-base font-medium hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                View Portfolio
              </Link>
            </div>

            <div className="flex gap-6 animate-fade-in-up animation-delay-600">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-gray-200 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-8">
                Crafting Digital Experiences
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  I am a Frontend Developer specializing in creating dynamic and user-friendly web applications.
                  With expertise in modern frameworks and a passion for clean code, I transform ideas into
                  elegant digital solutions.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Based in Southeast Asia, I prefer to call myself a Frontend Web Artisan because I craft
                  beautiful, functional web experiences with code.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center rounded-full bg-gray-900 text-white px-6 py-3 text-base font-medium hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
            <div className="relative aspect-square max-w-md mx-auto">
              <Image
                src="/images/profile.png"
                alt="Muhammad Fandu"
                width={600}
                height={600}
                className="rounded-xl object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-24 bg-gray-200 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Available For
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Professional services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                image={service.image}
                title={service.title}
                description={service.description}
                badge={service.badge}
                featured={service.featured}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-8">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
              Let's collaborate to bring your vision to life with clean, modern web solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="mailto:muhammad.p.widodo@gmail.com"
                className="flex items-center justify-center rounded-full bg-gray-900 text-white px-8 py-3 text-base font-medium hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors"
              >
                Get In Touch
              </Link>
              <Link
                href="/portfolio"
                className="flex items-center justify-center rounded-full border border-gray-300 text-gray-700 px-8 py-3 text-base font-medium hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                View My Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
