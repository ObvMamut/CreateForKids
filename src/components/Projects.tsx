import { BookOpen, Droplets, Home, Sprout } from 'lucide-react';

const projects = [
  {
    icon: BookOpen,
    title: 'EDUCATION FOR ALL',
    description: 'Built 15 schools in rural communities, providing quality education to over 5,000 children.',
    year: '2023',
    image: 'https://images.pexels.com/photos/8197543/pexels-photo-8197543.jpeg?auto=compress&cs=tinysrgb&w=600',
    bg: 'from-pink-300 to-pink-400'
  },
  {
    icon: Droplets,
    title: 'CLEAN WATER INITIATIVE',
    description: 'Installed 50 water wells across 30 villages, bringing safe drinking water to 25,000 people.',
    year: '2022',
    image: 'https://images.pexels.com/photos/4666751/pexels-photo-4666751.jpeg?auto=compress&cs=tinysrgb&w=600',
    bg: 'from-purple-700 to-purple-900'
  },
  {
    icon: Home,
    title: 'SHELTER PROJECT',
    description: 'Constructed 100 sustainable homes for families displaced by natural disasters.',
    year: '2023',
    image: 'https://images.pexels.com/photos/7876708/pexels-photo-7876708.jpeg?auto=compress&cs=tinysrgb&w=600',
    bg: 'from-pink-400 to-purple-600'
  },
  {
    icon: Sprout,
    title: 'SUSTAINABLE FARMING',
    description: 'Trained 500 farmers in sustainable agriculture practices, increasing crop yields by 40%.',
    year: '2022',
    image: 'https://images.pexels.com/photos/2933243/pexels-photo-2933243.jpeg?auto=compress&cs=tinysrgb&w=600',
    bg: 'from-purple-600 to-pink-400'
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-purple-900 mb-6">PAST PROJECTS</h2>
          <div className="w-24 h-2 bg-purple-700 mx-auto mb-6"></div>
          <p className="text-xl text-purple-800 max-w-3xl mx-auto font-semibold">
            Our completed initiatives have transformed lives and built stronger communities across the globe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white border-4 border-purple-900 overflow-hidden group hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.bg} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
                <div className="absolute top-4 right-4 bg-white px-4 py-2">
                  <span className="text-purple-900 font-bold">{project.year}</span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-pink-400 flex items-center justify-center">
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl text-purple-900">{project.title}</h3>
                </div>
                <p className="text-purple-800 leading-relaxed text-lg">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
