import { MapPin, Mail, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-cyan-500/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3 code-text">
                Doyaiki
              </h3>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                Full Stack Developer passionate about building elegant digital solutions.
              </p>
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span className="text-xs">Dhaka, Bangladesh</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#skills" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">
                    Projects
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-3">Connect</h4>
              <div className="flex gap-2 mb-3">
                <a
                  href="#"
                  className="w-8 h-8 glass-morphism rounded-lg flex items-center justify-center hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500 transition-all"
                  aria-label="Github"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 glass-morphism rounded-lg flex items-center justify-center hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 glass-morphism rounded-lg flex items-center justify-center hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500 transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              </div>
              <a
                href="mailto:contact@doyaiki.dev"
                className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span className="text-xs">contact@doyaiki.dev</span>
              </a>
            </div>
          </div>

          <div className="border-t border-cyan-500/10 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <p className="text-gray-600 text-xs code-text">
                © {currentYear} Doyaiki. All rights reserved.
              </p>
              <p className="text-gray-600 text-xs code-text">
                Designed & Developed by <span className="text-cyan-400">Doyaiki</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
