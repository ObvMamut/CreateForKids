import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const team = [
  { name: 'Sarah Mitchell', role: 'Executive Director', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'James Chen', role: 'Operations Manager', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Maria Garcia', role: 'Program Director', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'David Brown', role: 'Community Outreach', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Emily Johnson', role: 'Finance Director', image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Michael Torres', role: 'Volunteer Coordinator', image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Aisha Patel', role: 'Education Lead', image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Robert Kim', role: 'Healthcare Manager', image: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Lisa Anderson', role: 'Marketing Director', image: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Carlos Rodriguez', role: 'Infrastructure Lead', image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const itemsPerView = 4;
  const maxIndex = Math.max(0, team.length - itemsPerView);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex]);

  const next = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <div className="bg-gradient-to-br from-purple-700 to-purple-900 p-12 mb-20 relative overflow-hidden">
      <h3 className="text-4xl text-white mb-8 text-center">OUR TEAM</h3>

      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
          >
            {team.map((member, index) => (
              <div
                key={`${member.name}-${index}`}
                className="flex-shrink-0 px-4"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <div className="text-center group">
                  <div className="mb-4 overflow-hidden border-4 border-pink-400">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                    />
                  </div>
                  <h4 className="text-xl text-white mb-2">{member.name}</h4>
                  <p className="text-pink-300 font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={prev}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-12 h-12 bg-pink-400 hover:bg-pink-300 transition-colors flex items-center justify-center group"
          aria-label="Previous"
        >
          <ChevronLeft className="w-8 h-8 text-purple-900" />
        </button>

        <button
          onClick={next}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-12 h-12 bg-pink-400 hover:bg-pink-300 transition-colors flex items-center justify-center group"
          aria-label="Next"
        >
          <ChevronRight className="w-8 h-8 text-purple-900" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setCurrentIndex(index);
            }}
            className={`h-2 transition-all ${
              index === currentIndex
                ? 'w-12 bg-pink-400'
                : 'w-2 bg-pink-400/40 hover:bg-pink-400/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
