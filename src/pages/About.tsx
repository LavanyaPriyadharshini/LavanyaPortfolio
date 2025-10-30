// Import about image
// import aboutImage from '../assets/images/about.jpg';


import profileImage from '../assets/images/profile2.jpg';  // Capital I


import resumePDF from '../assets/documents/jeera-sweet-potato-kulcha-pizza.pdf';



function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn more about my journey, skills, and what drives me as a developer.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-md h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
<img
  src={profileImage}
  alt="About me"
  className="w-full h-full object-cover object-top"
/>
              {/* <span className="text-white text-8xl font-bold">L</span> */}
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Hi, I'm Lavanya
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              I'm a passionate Full Stack Developer with over 2 years of experience building
              web and mobile applications that solve real-world problems. 
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I specialize in creating seamless user experiences using modern technologies like
              React, Angular, TypeScript, and ASP.NET Core entity framework web-api. I believe in writing clean,
              maintainable code and following best practices to deliver high-quality solutions.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to
              open-source projects.
            </p>

            <div className="flex gap-4 pt-4">
              <a
                href="/contact"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
              >
                Get In Touch
              </a>
              <a
               href={resumePDF}
                  download="Lavanya_Resume.pdf"
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Education & Experience Timeline */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            My Journey
          </h2>

          <div className="space-y-8">
            {/* Experience 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">Junior Software Developer</h3>
                <p className="text-blue-600 font-semibold">Redisolve Software pvt ltd| 2023 - Present</p>
                <p className="text-gray-600 mt-2">
                  Leading development of enterprise-level applications, mentoring junior developers,
                  and implementing best practices across the team.
                </p>
              </div>
            </div>

          

            {/* Education */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                🎓
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">Bachelor's in Information Technology - B.Tech</h3>
                <p className="text-green-600 font-semibold">Anna University | 2010 - 2014</p>
                <p className="text-gray-600 mt-2">
                  Graduated with First Class with 8.1cgpa. Focused on software engineering, web development, and database systems.
                </p>
              </div>
            </div>

            
            {/* Education */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                🎓
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">12th</h3>
                <p className="text-green-600 font-semibold">Anna adharsh Mat.Hr.Sec school | 2009 - 2010</p>
                <p className="text-gray-600 mt-2">
                  Graduated with 80.1 percent. Focused on software engineering, web development, and database systems.
                </p>
              </div>
            </div>
         


             {/* Education */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                🎓
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">10th</h3>
                <p className="text-green-600 font-semibold">Anna adharsh Mat.Hr.Sec school | 2008 - 2009</p>
                <p className="text-gray-600 mt-2">
                  Graduated with 81.1 percent. Focused on software engineering, web development, and database systems.
                </p>
              </div>
            </div>


          </div>
        </div>



        

        {/* Interests & Hobbies */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Learning</h3>
            <p className="text-gray-600">
              Constantly exploring new technologies and frameworks to stay updated.
            </p>
          </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
  <div className="text-4xl mb-3">💡</div>
  <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation & Problem Solving</h3>
  <p className="text-gray-600">
    Designing efficient, scalable solutions to real-world challenges through creative thinking and modern technologies.
  </p>
</div>
         <div className="bg-white p-6 rounded-lg shadow-md text-center">
  <div className="text-4xl mb-3">🔧</div>
  <h3 className="text-xl font-bold text-gray-900 mb-2">Development & Optimization</h3>
  <p className="text-gray-600">
    Building high-performance applications and continuously optimizing code, UI, and workflows for seamless experiences.
  </p>
</div>
        </div>
      </div>
    </div>
  );
}

export default About;