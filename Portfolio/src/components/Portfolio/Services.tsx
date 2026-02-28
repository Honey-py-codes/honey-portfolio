import { Layout, Server, BrainCircuit, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: 'Frontend Development',
    description: 'Building responsive, performant, and accessible user interfaces using React, Next.js, and modern CSS frameworks.',
    color: 'text-cyan-400',
  },
  {
    icon: Server,
    title: 'Backend Engineering',
    description: 'Designing scalable APIs, robust database architectures, and microservices with Node.js and Python.',
    color: 'text-purple-400',
  },
  {
    icon: BrainCircuit,
    title: 'AI Integration',
    description: 'Implementing machine learning models and LLMs to create intelligent, automated, and context-aware applications.',
    color: 'text-green-400',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Creating cross-platform mobile experiences with React Native that perform beautifully on both iOS and Android.',
    color: 'text-orange-400',
  },
];

export const Services = () => {
  return (
    <section className="section-padding" id="services">
      <div className="container-custom">
        <h2 className="text-3xl font-bold text-white mb-4">What I Do</h2>
        <div className="w-16 h-1 bg-cyan-400 rounded-full mb-12"></div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="card-custom hover:-translate-y-2 flex flex-col md:flex-row gap-6 p-8"
              >
                <div className="shrink-0 flex items-start">
                  <div className={`p-4 rounded-xl bg-white/5 border border-white/10 ${service.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
