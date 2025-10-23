import { Award, Heart, TrendingUp, Users } from 'lucide-react';

const stats = [
  { number: '50K+', label: 'LIVES IMPACTED', icon: Users },
  { number: '$2.5M', label: 'FUNDS RAISED', icon: Heart },
  { number: '150+', label: 'PROJECTS COMPLETED', icon: Award },
  { number: '98%', label: 'SUCCESS RATE', icon: TrendingUp },
];

const awards = [
  {
    year: '2023',
    title: 'Global Humanitarian Award',
    organization: 'International Charity Alliance',
  },
  {
    year: '2022',
    title: 'Community Impact Excellence',
    organization: 'World Development Forum',
  },
  {
    year: '2022',
    title: 'Transparency Leader Award',
    organization: 'Nonprofit Watchdog',
  },
  {
    year: '2021',
    title: 'Innovation in Social Change',
    organization: 'Global Impact Initiative',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-12 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-purple-900 mb-4 lg:mb-6">ACHIEVEMENTS</h2>
          <div className="w-24 h-2 bg-pink-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`p-4 lg:p-8 border-2 lg:border-4 text-center ${
                index % 2 === 0
                  ? 'bg-purple-700 border-purple-900'
                  : 'bg-pink-300 border-pink-400'
              }`}
            >
              <div className={`w-10 h-10 lg:w-16 lg:h-16 mx-auto mb-3 lg:mb-4 flex items-center justify-center ${
                index % 2 === 0 ? 'bg-pink-400' : 'bg-purple-700'
              }`}>
                <stat.icon className="w-6 h-6 lg:w-10 lg:h-10 text-white" />
              </div>
              <div className={`text-3xl lg:text-5xl mb-2 lg:mb-3 ${
                index % 2 === 0 ? 'text-white' : 'text-purple-900'
              }`}>
                {stat.number}
              </div>
              <div className={`text-xs lg:text-lg font-bold ${
                index % 2 === 0 ? 'text-pink-200' : 'text-purple-800'
              }`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 lg:p-12 border-2 lg:border-4 border-purple-900">
          <h3 className="text-2xl lg:text-4xl text-purple-900 mb-8 lg:mb-12 text-center">AWARDS & RECOGNITION</h3>
          <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
            {awards.map((award) => (
              <div
                key={award.title}
                className="bg-white p-4 lg:p-6 border-l-4 lg:border-l-8 border-pink-400"
              >
                <div className="flex items-start gap-3 lg:gap-4">
                  <div className="w-12 h-12 lg:w-20 lg:h-20 bg-purple-700 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 lg:w-10 lg:h-10 text-pink-300" />
                  </div>
                  <div>
                    <div className="text-xs lg:text-sm font-bold text-pink-400 mb-1 lg:mb-2">{award.year}</div>
                    <h4 className="text-base lg:text-xl text-purple-900 mb-1 lg:mb-2">{award.title}</h4>
                    <p className="text-sm lg:text-base text-purple-700 font-semibold">{award.organization}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
