import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'AI Image Generator',
    description: 'A full-stack SaaS platform for generating high-quality images using Stable Diffusion API. Features user authentication, credits system, and cloud storage integration.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Python', 'AWS'],
    github: '#',
    live: '#',
  },
  {
    title: 'Smart E-Commerce Dashboard',
    description: 'An intelligent admin dashboard that predicts sales trends and analyzes customer behavior using machine learning models to provide actionable insights.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Recharts'],
    github: '#',
    live: '#',
  },
  {
    title: 'Real-time Chat Application',
    description: 'A scalable messaging platform with end-to-end encryption, presence indicators, real-time typing status, and rich media support.',
    tech: ['React', 'Socket.io', 'Express', 'MongoDB'],
    github: '#',
    live: '#',
  },
];

export const Projects = () => {
  return (
    <section className="section-padding bg-black/20" id="projects">
      <div className="container-custom">
        <h2 className="text-3xl font-bold text-white mb-4">Featured Work</h2>
        <div className="w-16 h-1 bg-purple-400 rounded-full mb-12"></div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="card-custom hover:-translate-y-2 flex flex-col group p-8">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <ExternalLink className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.live} className="text-gray-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
