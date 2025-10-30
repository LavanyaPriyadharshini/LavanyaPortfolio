interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

function Experience() {
  const experiences: Experience[] = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      period: 'Jan 2023 - Present',
      description: 'Leading the development of enterprise-level web applications and mentoring junior developers.',
      responsibilities: [
        'Architected and developed TQV assessment platform supporting 10,000+ concurrent users',
        'Implemented advanced proctoring features including face detection and video recording',
        'Optimized database queries reducing response time by 60%',
        'Led code reviews and established best practices for the development team',
        'Mentored 5 junior developers and conducted technical training sessions',
      ],
      technologies: ['Angular', 'ASP.NET Core', 'SQL Server', 'Azure', 'Docker'],
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Innovations Ltd.',
      period: 'Mar 2021 - Dec 2022',
      description: 'Developed and maintained multiple client-facing applications with focus on user experience.',
      responsibilities: [
        'Built responsive web applications using React and TypeScript',
        'Developed RESTful APIs with Node.js and Express',
        'Integrated third-party services including payment gateways and analytics',
        'Collaborated with UX designers to implement pixel-perfect designs',
        'Improved application performance by 40% through code optimization',
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Redux'],
    },
    {
      id: 3,
      title: 'Junior Web Developer',
      company: 'StartUp Ventures',
      period: 'Jun 2020 - Feb 2021',
      description: 'Started my professional journey building web applications and learning industry best practices.',
      responsibilities: [
        'Developed frontend components using React and Material-UI',
        'Assisted in backend development with ASP.NET Core',
        'Fixed bugs and implemented new features based on user feedback',
        'Participated in daily standups and sprint planning meetings',
        'Wrote unit tests to ensure code quality',
      ],
      technologies: ['React', 'ASP.NET Core', 'SQL Server', 'Git'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Work Experience
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My professional journey and the companies I've worked with.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Left Content (or empty for odd items) */}
                <div className={index % 2 === 0 ? 'md:text-right' : 'md:order-2'}>
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all">
                    <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                      {exp.period}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-blue-600 font-semibold mb-4">
                      {exp.company}
                    </p>
                    <p className="text-gray-600 mb-6">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Responsibilities:</h4>
                      <ul className="space-y-2 text-gray-600">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-blue-600 mt-1">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Circle */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                    <span className="text-white font-bold text-xl">{exp.id}</span>
                  </div>
                </div>

                {/* Right Content (or empty for even items) */}
                <div className={index % 2 === 0 ? 'md:order-2' : ''} />
              </div>
            ))}
          </div>
        </div>

        {/* Download Resume CTA */}
        <div className="mt-16 text-center bg-white rounded-2xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Want to know more?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Download my complete resume to see my full work history, education, and achievements.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg">
            Download Resume (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}

export default Experience;