import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-pink-200 to-purple-700 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-900 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400 transform translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-900 transform -translate-y-1/2 rotate-45"></div>
      </div>

      <div className="relative z-10 px-6 max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-8xl text-purple-900 mb-4 lg:mb-6 leading-tight">
              CHANGING LIVES<br />BUILDING FUTURES
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-purple-800 mb-8 lg:mb-12 font-semibold">
              Join us in making a lasting impact on communities around the world through compassion, dedication, and action.
            </p>
            <button
              onClick={scrollToAbout}
              className="bg-purple-700 text-white px-8 lg:px-12 py-3 lg:py-4 text-lg lg:text-xl font-bold hover:bg-purple-900 transition-all transform hover:scale-105 shadow-lg"
            >
              DISCOVER OUR MISSION
            </button>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -top-8 -left-8 w-full h-full bg-purple-900 opacity-20"></div>
            <div className="relative border-8 border-purple-900 overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community helping hands"
                className="w-full h-full object-cover aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="w-8 h-8 text-purple-900" />
      </button>
    </section>
  );
}
