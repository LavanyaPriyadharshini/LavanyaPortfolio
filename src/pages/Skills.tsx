interface Skill {
  name: string;
  years: number; // Years of experience
  category: string;
}

function Skills() {
  const skillsData: Skill[] = [
    // Frontend
    { name: 'Angular 17,18,19', years: 1.5, category: 'Frontend' },
    { name: 'TypeScript', years: 1.5, category: 'Frontend' },
    { name: 'JavaScript', years: 1, category: 'Frontend' },
    { name: 'HTML/CSS', years: 1.6, category: 'Frontend' },
    { name: 'Tailwind CSS', years: 1, category: 'Frontend' },
    { name: 'React', years: 1, category: 'Frontend' },
    
    // Backend
    { name: 'ASP.NET Core Web-API', years: 2, category: 'Backend' },
    { name: 'Node.js', years: 1, category: 'Backend' },
    { name: 'C#', years: 2, category: 'Backend' },
    { name: 'SQL Server', years: 2, category: 'Backend' },
    { name: 'MongoDB', years: 1, category: 'Backend' },
    { name: 'RESTful APIs', years: 2, category: 'Backend' },
    
    // Tools & Others
    { name: 'Git / GitHub', years: 1.5, category: 'Tools' },
     { name: 'Gitlab', years: 1, category: 'Tools' },
   
  ];

  const categories = ['Frontend', 'Backend', 'Tools'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            My Skills
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category} className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {category}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {skillsData
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-gray-800 text-lg">{skill.name}</span>
                        <span className="text-blue-600 font-bold text-xl">
                          {skill.years} {skill.years === 1 ? 'year' : 'years'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500 group-hover:from-blue-600 group-hover:to-purple-600"
                          style={{ width: `${Math.min((skill.years / 3) * 100, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        {/* <span>Beginner</span> */}
                        {/* <span>Expert (3+ years)</span> */}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Certifications & Achievements
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border-2 border-blue-200 rounded-lg hover:border-blue-400 transition">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="font-bold text-gray-900 mb-2">Softlogic Institute</h3>
              <p className="text-gray-600 text-sm">Full Stack Web Development with Angular</p>
            </div>
            <div className="p-6 border-2 border-purple-200 rounded-lg hover:border-purple-400 transition">
              <div className="text-3xl mb-3">🎓</div>
              <h3 className="font-bold text-gray-900 mb-2">IBM Certified</h3>
              <p className="text-gray-600 text-sm">Angular</p>
            </div>
            <div className="p-6 border-2 border-green-200 rounded-lg hover:border-green-400 transition">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="font-bold text-gray-900 mb-2">AWS Certified</h3>
              <p className="text-gray-600 text-sm">Solutions Architect</p>
            </div>
          </div>
        </div>

        {/* What I'm Learning */}
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Currently Learning
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Next.js', 'GraphQL', 'Kubernetes', 'Machine Learning', 'Web3'].map((tech) => (
              <span
                key={tech}
                className="px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-full font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;