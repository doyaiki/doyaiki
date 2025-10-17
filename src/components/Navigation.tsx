import { useState, useEffect } from 'react';
import { Home, Code2, Briefcase, Mail } from 'lucide-react';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'skills', icon: Code2, label: 'Skills' },
    { id: 'projects', icon: Briefcase, label: 'Work' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass-morphism rounded-2xl px-4 py-3 neon-border">
        <ul className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isHovered = hoveredItem === item.id;

            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  className={`
                    relative flex items-center justify-center w-11 h-11 rounded-xl
                    transition-all duration-300
                    ${isActive ? 'bg-cyan-500 text-black' : 'text-cyan-400 hover:bg-cyan-500/10'}
                    ${isHovered ? 'scale-110' : 'scale-100'}
                  `}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    transform: isHovered ? 'translateY(-4px)' : undefined,
                  }}
                >
                  <Icon className="w-4 h-4" />

                  {isActive && !isHovered && (
                    <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full"></span>
                  )}
                </a>

                {isHovered && (
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="glass-morphism px-2.5 py-1 rounded-lg border border-cyan-500/30">
                      <span className="text-cyan-400 text-[10px] code-text font-medium">{item.label}</span>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
