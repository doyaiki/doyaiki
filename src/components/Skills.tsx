import { useEffect, useState, useRef } from 'react';

const skills = [
  { name: 'HTML5', level: 95, color: 'from-orange-500 to-red-500' },
  { name: 'CSS3', level: 90, color: 'from-blue-500 to-cyan-500' },
  { name: 'JavaScript', level: 92, color: 'from-yellow-400 to-yellow-600' },
  { name: 'React.js', level: 88, color: 'from-cyan-400 to-blue-500' },
  { name: 'Next.js', level: 85, color: 'from-gray-400 to-gray-600' },
  { name: 'Laravel', level: 87, color: 'from-red-500 to-red-700' },
  { name: 'WordPress', level: 90, color: 'from-blue-600 to-cyan-600' },
];

export default function Skills() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.6) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen py-16 md:py-20 relative"
    >
      <div className="container mx-auto px-6">
        <div
          className="text-center mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease'
          }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-3">
            <span className="text-cyan-400 text-glow">Tech Stack</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            Expertise across modern web development technologies and frameworks
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="glass-morphism rounded-xl p-5 transform transition-all duration-500 hover:scale-105"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible
                    ? `translateY(0) translateX(0)`
                    : `translateY(40px) translateX(${index % 2 === 0 ? -20 : 20}px)`,
                  transition: `all 0.6s ease ${index * 0.1}s`
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-white code-text">{skill.name}</h3>
                  <span className="text-xs text-cyan-400 font-bold">{skill.level}%</span>
                </div>

                <div className="relative w-full h-1.5 bg-gray-800/50 rounded-full overflow-hidden">
                  <div
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      boxShadow: isVisible ? '0 0 10px rgba(0, 255, 255, 0.4)' : 'none'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <div className="inline-block glass-morphism px-5 py-3 rounded-xl">
              <p className="text-xs text-gray-400 code-text">
                <span className="text-cyan-400">const</span> <span className="text-white">expertise</span> = <span className="text-yellow-400">"Full Stack Development"</span>;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
