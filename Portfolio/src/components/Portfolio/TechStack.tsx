const skills = {
  frontend: [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'TailwindCSS', level: 95 },
    { name: 'Next.js', level: 80 },
  ],
  backend: [
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'PostgreSQL', level: 75 },
    { name: 'MongoDB', level: 80 },
  ],
  other: [
    { name: 'Git/GitHub', level: 90 },
    { name: 'Docker', level: 70 },
    { name: 'AWS', level: 65 },
    { name: 'Figma', level: 75 },
  ],
};

const SkillBar = ({ name, level }: { name: string; level: number }) => (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-300 font-medium">{name}</span>
      <span className="text-cyan-400">{level}%</span>
    </div>
    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

export const TechStack = () => {
  return (
    <section className="section-padding bg-black/20" id="skills">
      <div className="container-custom">
        <h2 className="text-3xl font-bold text-white mb-4">Tech Stack</h2>
        <div className="w-16 h-1 bg-purple-400 rounded-full mb-12"></div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Frontend */}
          <div className="card-custom bg-white/5 border-white/5 p-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              Frontend
            </h3>
            <div className="space-y-6">
              {skills.frontend.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="card-custom bg-white/5 border-white/5 p-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span>
              Backend
            </h3>
            <div className="space-y-6">
              {skills.backend.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>

          {/* Other */}
          <div className="card-custom bg-white/5 border-white/5 p-8">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              Other
            </h3>
            <div className="space-y-6">
              {skills.other.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
