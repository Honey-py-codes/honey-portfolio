import { CheckCircle2, Zap, Shield, SearchCode } from 'lucide-react';

const reasons = [
  {
    title: 'Clean Architecture',
    description: 'I build robust software architectures that prioritize maintainability and scalability from day one.',
    icon: SearchCode,
    color: 'text-purple-400',
  },
  {
    title: 'High Performance',
    description: 'Every application is optimized meticulously. I ensure fast load times and smooth rendering.',
    icon: Zap,
    color: 'text-cyan-400',
  },
  {
    title: 'Secure & Reliable',
    description: 'Implementing modern security standards, data protection protocols, and robust error handling.',
    icon: Shield,
    color: 'text-green-400',
  },
  {
    title: 'Detail Oriented',
    description: 'I obsess over the details, from perfect pixel implementations to writing the cleanest possible code.',
    icon: CheckCircle2,
    color: 'text-orange-400',
  },
];

export const WhyMe = () => {
  return (
    <section className="section-padding" id="why-me">
      <div className="container-custom text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Why Work With Me</h2>
        <div className="w-16 h-1 bg-cyan-400 rounded-full mx-auto mb-16"></div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="card-custom hover:bg-white/10 flex flex-col items-center text-center p-8">
                <div className={`p-4 rounded-xl bg-white/5 border border-white/10 mb-6 ${reason.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
