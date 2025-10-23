import { useEffect, useRef, useState } from 'react';
import { BookOpen, Droplets, Home, Sprout, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    icon: BookOpen,
    title: 'EDUCATION FOR ALL',
    description: 'Built 15 schools in rural communities, providing quality education to over 5,000 children.',
    year: '2023',
    images: [
      'https://images.pexels.com/photos/8197543/pexels-photo-8197543.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    stats: '15 Schools • 5,000 Students',
    color: 'from-pink-300 to-pink-400'
  },
  {
    icon: Droplets,
    title: 'CLEAN WATER INITIATIVE',
    description: 'Installed 50 water wells across 30 villages, bringing safe drinking water to 25,000 people.',
    year: '2022',
    images: [
      'https://images.pexels.com/photos/4666751/pexels-photo-4666751.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2469810/pexels-photo-2469810.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1458457/pexels-photo-1458457.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    stats: '50 Wells • 30 Villages',
    color: 'from-purple-700 to-purple-900'
  },
  {
    icon: Home,
    title: 'SHELTER PROJECT',
    description: 'Constructed 100 sustainable homes for families displaced by natural disasters.',
    year: '2023',
    images: [
      'https://images.pexels.com/photos/7876708/pexels-photo-7876708.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    stats: '100 Homes • 400+ People',
    color: 'from-pink-400 to-purple-600'
  },
  {
    icon: Sprout,
    title: 'SUSTAINABLE FARMING',
    description: 'Trained 500 farmers in sustainable agriculture practices, increasing crop yields by 40%.',
    year: '2022',
    images: [
      'https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/574919/pexels-photo-574919.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    stats: '500 Farmers • 40% Increase',
    color: 'from-purple-600 to-pink-400'
  },
];

export default function ProjectsSticky() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndices, setImageIndices] = useState<number[]>([0, 0, 0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const { top, height } = container.getBoundingClientRect();
      const scrollStart = window.innerHeight * 0.2;
      const scrollEnd = height - window.innerHeight * 2.0;
      const scrollProgress = Math.max(0, Math.min(1, (-top + scrollStart) / scrollEnd));
      const index = Math.min(
        Math.max(0, Math.floor(scrollProgress * projects.length)),
        projects.length - 1
      );

      setActiveIndex(index);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextImage = (projectIndex: number) => {
    setImageIndices(prev => {
      const newIndices = [...prev];
      newIndices[projectIndex] = (newIndices[projectIndex] + 1) % projects[projectIndex].images.length;
      return newIndices;
    });
  };

  const prevImage = (projectIndex: number) => {
    setImageIndices(prev => {
      const newIndices = [...prev];
      newIndices[projectIndex] = newIndices[projectIndex] === 0
        ? projects[projectIndex].images.length - 1
        : newIndices[projectIndex] - 1;
      return newIndices;
    });
  };

  return (
    <section id="projects" ref={containerRef} className="relative bg-pink-50 py-12 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10 lg:mb-20">
          <h2 className="text-5xl md:text-6xl text-purple-900 mb-6">PAST PROJECTS</h2>
          <div className="w-24 h-2 bg-purple-700 mx-auto mb-6"></div>
          <p className="text-xl text-purple-800 max-w-3xl mx-auto font-semibold">
            Our completed initiatives have transformed lives and built stronger communities across the globe.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-20 relative lg:h-[85vh] flex items-start lg:items-center">
            <div className="relative w-full">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`lg:absolute relative inset-0 transition-all duration-700 mb-8 lg:mb-0 ${
                    activeIndex === index
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-30 opacity-100 scale-95 lg:scale-95 z-0'
                  }`}
                >
                  <div className="bg-white border-4 border-purple-900 p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-20 h-20 bg-gradient-to-br ${project.color} flex items-center justify-center border-4 border-purple-900`}>
                        <project.icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="bg-purple-900 px-4 py-2">
                        <span className="text-pink-300 font-bold text-lg">{project.year}</span>
                      </div>
                    </div>

                    <h3 className="text-3xl text-purple-900 mb-4">{project.title}</h3>
                    <p className="text-lg text-purple-800 leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="border-t-2 border-pink-300 pt-4">
                      <p className="text-pink-500 font-bold">{project.stats}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:h-[400vh]">
            <div className="lg:sticky lg:top-32 h-[50vh] lg:h-[80vh] mt-8 lg:mt-0">
            <div className="relative h-full border-8 border-purple-900 overflow-hidden">
              {projects.map((project, projectIndex) => (
                <div
                  key={project.title}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    activeIndex === projectIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={project.images[imageIndices[projectIndex]]}
                    alt={`${project.title} - Image ${imageIndices[projectIndex] + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30`}></div>
                </div>
              ))}

              <button
                onClick={() => prevImage(activeIndex)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-pink-400 hover:bg-pink-300 transition-colors flex items-center justify-center z-10 border-2 border-white"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8 text-white" />
              </button>

              <button
                onClick={() => nextImage(activeIndex)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-pink-400 hover:bg-pink-300 transition-colors flex items-center justify-center z-10 border-2 border-white"
                aria-label="Next image"
              >
                <ChevronRight className="w-8 h-8 text-white" />
              </button>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-900 to-transparent p-8">
                <div className="flex items-center gap-4 mb-2">
                  {(() => {
                    const Icon = projects[activeIndex].icon;
                    return <Icon className="w-12 h-12 text-pink-300" />;
                  })()}
                  <h4 className="text-2xl text-white">{projects[activeIndex].title}</h4>
                </div>
                <p className="text-pink-200 font-semibold">{projects[activeIndex].stats}</p>
                <div className="flex gap-2 mt-3">
                  {projects[activeIndex].images.map((_, imgIndex) => (
                    <button
                      key={imgIndex}
                      onClick={() => setImageIndices(prev => {
                        const newIndices = [...prev];
                        newIndices[activeIndex] = imgIndex;
                        return newIndices;
                      })}
                      className={`h-2 transition-all ${
                        imageIndices[activeIndex] === imgIndex ? 'w-8 bg-pink-300' : 'w-2 bg-white/60'
                      }`}
                      aria-label={`Go to image ${imgIndex + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="absolute top-8 right-8 flex gap-2">
                {projects.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 transition-all ${
                      index === activeIndex ? 'w-12 bg-pink-300' : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
