import { Users, Target, Globe } from 'lucide-react';
import TeamCarousel from './TeamCarousel';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-purple-900 mb-6">ABOUT US</h2>
          <div className="w-24 h-2 bg-pink-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-pink-50 p-6 lg:p-8 border-2 lg:border-4 border-pink-300">
            <div className="w-16 h-16 bg-purple-700 flex items-center justify-center mb-6">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-purple-900 mb-4">OUR MISSION</h3>
            <p className="text-purple-800 leading-relaxed">
              To empower underserved communities through education, healthcare, and sustainable development initiatives that create lasting positive change.
            </p>
          </div>

          <div className="bg-purple-50 p-8 border-4 border-purple-700 transform hover:scale-105 transition-transform">
            <div className="w-16 h-16 bg-pink-400 flex items-center justify-center mb-6">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-purple-900 mb-4">OUR VISION</h3>
            <p className="text-purple-800 leading-relaxed">
              A world where every individual has access to the resources and opportunities needed to thrive, regardless of their circumstances.
            </p>
          </div>

          <div className="bg-pink-50 p-6 lg:p-8 border-2 lg:border-4 border-pink-300">
            <div className="w-16 h-16 bg-purple-700 flex items-center justify-center mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-purple-900 mb-4">OUR VALUES</h3>
            <p className="text-purple-800 leading-relaxed">
              Compassion, integrity, transparency, and accountability guide everything we do. We believe in the power of community and collaboration.
            </p>
          </div>
        </div>

        <TeamCarousel />
      </div>
    </section>
  );
}
