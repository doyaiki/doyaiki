import { useEffect, useState, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'Comprehensive online marketplace with payment integration and real-time inventory tracking',
    tech: ['React', 'Laravel', 'MySQL'],
    color: 'from-cyan-500/20 to-blue-500/20'
  },
  {
    title: 'AI Content CMS',
    desc: 'Next-gen CMS with AI content optimization and automated SEO workflows',
    tech: ['Next.js', 'WordPress', 'AI'],
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    title: 'Analytics Dashboard',
    desc: 'Real-time data visualization platform with custom reporting and collaboration',
    tech: ['React', 'Node.js', 'Socket'],
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    title: 'SaaS Platform',
    desc: 'Cloud subscription system with automated billing and multi-tenant architecture',
    tech: ['Next.js', 'Laravel', 'Stripe'],
    color: 'from-orange-500/20 to-red-500/20'
  },
  {
    title: 'Social Network',
    desc: 'Modern social platform with real-time messaging and advanced privacy controls',
    tech: ['React', 'Laravel', 'Redis'],
    color: 'from-blue-500/20 to-indigo-500/20'
  },
  {
    title: 'Portfolio Builder',
    desc: 'Drag-and-drop portfolio creator with customizable themes and SEO optimization',
    tech: ['Next.js', 'WordPress', 'Tailwind'],
    color: 'from-teal-500/20 to-cyan-500/20'
  }
];

export default function Projects() {
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.75 && !visibleProjects.includes(index)) {
            setVisibleProjects(prev => [...prev, index]);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleProjects]);

  return (
    <section id="projects" className="min-h-screen py-16 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-3">
            <span className="text-cyan-400 text-glow">Featured Work</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            Selected projects showcasing innovation and technical excellence
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <div
              key={index}
              ref={el => projectRefs.current[index] = el}
              className="group"
              style={{
                opacity: visibleProjects.includes(index) ? 1 : 0,
                transform: visibleProjects.includes(index)
                  ? 'translateY(0)'
                  : 'translateY(40px)',
                transition: `all 0.6s ease ${index * 0.1}s`
              }}
            >
              <div className="glass-morphism rounded-xl p-5 h-full hover:bg-gradient-to-br hover:from-cyan-500/5 hover:to-transparent transition-all duration-300 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                      <div className="w-4 h-4 bg-cyan-400 rounded-sm"></div>
                    </div>
                    <div className="flex gap-2">
                      <button className="w-7 h-7 rounded-lg bg-black/30 border border-cyan-500/20 flex items-center justify-center hover:border-cyan-500 hover:bg-cyan-500/10 transition-all">
                        <Github className="w-3 h-3 text-cyan-400" />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-black/30 border border-cyan-500/20 flex items-center justify-center hover:border-cyan-500 hover:bg-cyan-500/10 transition-all">
                        <ExternalLink className="w-3 h-3 text-cyan-400" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 code-text"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button className="glass-morphism px-6 py-2.5 rounded-lg text-cyan-400 text-sm border border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300">
            View All Projects →
          </button>
        </div>
      </div>
    </section>
  );
}
