import { Heart } from 'lucide-react';

export default function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-300 to-purple-700 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <h1 className="text-2xl text-purple-900">HOPE FOUNDATION</h1>
          </div>

          <div className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-purple-900 hover:text-pink-400 font-semibold transition-colors"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-purple-900 hover:text-pink-400 font-semibold transition-colors"
            >
              PROJECTS
            </button>
            <button
              onClick={() => scrollToSection('achievements')}
              className="text-purple-900 hover:text-pink-400 font-semibold transition-colors"
            >
              ACHIEVEMENTS
            </button>
            <button
              onClick={() => scrollToSection('donate')}
              className="bg-purple-700 text-white px-6 py-2 hover:bg-pink-400 transition-colors font-bold"
            >
              DONATE
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
