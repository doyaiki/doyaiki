import { useEffect, useState } from 'react';
import { Terminal, Code2 } from 'lucide-react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [doyaikiText, setDoyaikiText] = useState('');
  const fullText = 'Full Stack Developer';
  const doyaikiName = 'Doyaiki';

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect for Doyaiki name
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= doyaikiName.length) {
        setDoyaikiText(doyaikiName.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center relative overflow-hidden"
      style={{ transform: `translateY(${scrollY * 0.3}px)` }}
    >
      <div className="absolute inset-0">
        <div className="absolute w-full h-full">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-cyan-500/20 code-text text-[10px]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${8 + Math.random() * 12}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 5}s`
              }}
            >
              {['{ }', '[ ]', '< >', '( )', '=/=', '==='][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div
              className="flex-1 text-center lg:text-left order-2 lg:order-1"
              style={{ transform: `translateX(${scrollY * -0.1}px)` }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-4">
                <Terminal className="w-3 h-3 text-cyan-400" />
                <span className="text-cyan-400 text-xs code-text">Available for work</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 tracking-tight">
                <span className="text-white">Hi, I'm </span>
                <span className="text-cyan-400 text-glow">
                  {doyaikiText}
                  <span className="animate-pulse text-cyan-400">|</span>
                </span>
              </h1>

              <div className="h-8 mb-4">
                <p className="text-lg md:text-xl text-gray-400 code-text">
                  {displayText}<span className="animate-pulse text-cyan-400">|</span>
                </p>
              </div>

              <p className="text-sm md:text-base text-gray-500 mb-6 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Crafting elegant digital experiences through clean code. Specialized in modern web technologies and scalable architectures.
              </p>

              <div className="flex gap-3 justify-center lg:justify-start flex-wrap">
                <a
                  href="#projects"
                  className="group relative px-6 py-2.5 bg-cyan-500 text-black text-sm font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
                >
                  <span className="relative z-10">View Projects</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </a>
                <a
                  href="#skills"
                  className="px-6 py-2.5 glass-morphism neon-border text-cyan-400 text-sm font-medium rounded-lg hover:bg-cyan-500/10 transition-all duration-300"
                >
                  Explore Skills
                </a>
              </div>
            </div>

            <div
              className="relative order-1 lg:order-2"
              style={{ transform: `translateY(${scrollY * -0.15}px)` }}
            >
              <div className="relative w-56 h-56 md:w-72 md:h-72">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/30 via-blue-500/20 to-transparent blur-2xl animate-pulse"></div>

                <div className="absolute inset-0 rounded-full overflow-hidden neon-border">
                  <img
                    src="/Doyaiki-removebg-preview.png"
                    alt="Doyaiki"
                    className="w-full h-full object-cover"
                    style={{
                      filter: 'brightness(1.1) contrast(1.2)',
                      mixBlendMode: 'lighten'
                    }}
                  />
                </div>

                <div className="absolute -top-4 -right-4 w-20 h-20 glass-morphism rounded-xl flex items-center justify-center transform rotate-12 animate-bounce">
                  <Code2 className="w-10 h-10 text-cyan-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              <span className="code-text">Based in Dhaka, Bangladesh</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-30px) rotate(180deg); opacity: 0.6; }
        }
      `}</style>
    </section>
  );
}
