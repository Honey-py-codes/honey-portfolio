import { Code2, Users, Rocket, Target } from 'lucide-react';

const stats = [
  {
    icon: Code2,
    value: '5+',
    label: 'Years Experience',
    color: 'text-cyan-400',
  },
  {
    icon: Users,
    value: '30+',
    label: 'Clients Served',
    color: 'text-purple-400',
  },
  {
    icon: Rocket,
    value: '50+',
    label: 'Projects Delivered',
    color: 'text-green-400',
  },
  {
    icon: Target,
    value: '100%',
    label: 'Client Satisfaction',
    color: 'text-orange-400',
  },
];

export const About = () => {
  return (
    <section className="section-padding" id="about">
      <div className="container-custom">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-cyan-400 rounded-full mb-8"></div>
          <div className="max-w-3xl text-gray-400 text-lg leading-relaxed">
            <p>
              I am a passionate AI Full Stack Developer focused on building high-performance, intelligent applications. 
              My journey began precisely at the intersection of web development and artificial intelligence, seeking to build solutions that are not only functional but smart and adaptive.
            </p>
            <p className="mt-4">
              With deep expertise in modern React ecosystems, Node.js backends, and integrating machine learning models, I strive to deliver production-ready software that meets the highest standards of clean architecture and user experience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card-custom hover:-translate-y-2 flex flex-col items-center text-center">
                <Icon className={`w-8 h-8 mb-4 ${stat.color}`} />
                <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
