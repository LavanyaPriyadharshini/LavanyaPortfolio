import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';


import profileImage from '../assets/images/profile2.jpg';  // Capital I

function Home() {
  const [isVisible, setIsVisible] = useState(false);


  

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Floating Circles Animation */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 pt-16">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Text Content with Fade In Animation */}
              <div className={`flex-1 text-center lg:text-left transform transition-all duration-1000 ${
                isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
              }`}>
                <div className="inline-block mb-4">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold animate-pulse">
                    👋 Welcome to my portfolio
                  </span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                  Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-gradient">Lavanya</span>
                </h1>
                
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-700 mb-6">
                  <span className="inline-block animate-fadeIn">Full Stack Developer</span>
                </h2>
                
                <p className="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed">
                  Passionate about crafting <span className="font-semibold text-blue-600">elegant</span>, 
                  <span className="font-semibold text-purple-600"> high-performance</span>, and 
                  <span className="font-semibold text-pink-600"> user-centric</span> web applications. 
                  Skilled in Angular, React, TypeScript, Node.js, and ASP.NET Core Web API.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/projects"
                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center font-semibold"
                  >
                    View My Work
                    <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                  <Link
                    to="/contact"
                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-center font-semibold transform hover:-translate-y-1"
                  >
                    Get In Touch
                  </Link>
                </div>
              </div>

              {/* Profile Image/Avatar with Animation */}
              <div className={`flex-1 flex justify-center transform transition-all duration-1000 delay-300 ${
                isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}>
                <div className="relative">
                  {/* Rotating Ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-blue-400 border-t-transparent animate-spin-slow"></div>
                  
                  {/* Main Avatar */}
                  <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center overflow-hidden transform hover:scale-105 transition-transform duration-300">
                    {/* Replace with actual image when you have one */}
<img 
  src={profileImage} 
  alt="Lavanya - Full Stack Developer" 
  className="w-full h-full object-cover object-top"  // Focus on top part
/>                    {/* <span className="text-white text-6xl sm:text-7xl lg:text-8xl font-bold animate-pulse">L</span> */}
                  </div>

                  {/* Floating Tech Icons */}
                  <div className="absolute -top-4 -right-4 bg-white p-3 rounded-lg shadow-lg ">
                    <span className="text-2xl">⚛️</span>
                  </div>
                <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-lg shadow-lg">
  <span className="text-2xl">🅰️</span> {/* Angular */}
</div>
<div className="absolute top-1/2 -left-8 bg-white p-3 rounded-lg shadow-lg">
  <span className="text-2xl text-blue-600 font-bold">TS</span> {/* TypeScript */}
</div>
        </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats with Animation */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white bg-opacity-80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '2+', label: 'Years Experience', color: 'blue', delay: '0' },
                { number: '6+', label: 'Projects Done', color: 'purple', delay: '100' },
                { number: '10+', label: 'Happy Clients', color: 'green', delay: '200' },
                { number: '7+', label: 'Technologies', color: 'orange', delay: '300' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`text-center p-6 bg-${stat.color}-50 rounded-lg transform hover:scale-110 transition-all duration-300 hover:shadow-xl cursor-pointer`}
                  style={{ animationDelay: `${stat.delay}ms` }}
                >
                  <h3 className={`text-4xl font-bold text-${stat.color}-600 mb-2 animate-countUp`}>
                    {stat.number}
                  </h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Skills with Hover Effects */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What I Do
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12 rounded-full"></div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '💻',
                  title: 'Frontend Development',
                  description: 'Building responsive and interactive user interfaces with React, Angular, and modern CSS frameworks.',
                  gradient: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: '⚙️',
                  title: 'Backend Development',
                  description: 'Creating robust APIs and server-side logic with ASP.NET Core, Node.js, and SQL databases.',
                  gradient: 'from-purple-500 to-pink-500'
                },
                {
                  icon: '🎨',
                  title: 'Responsive UI/Mobile App',
                  description: 'Designing beautiful and intuitive user experiences that delight users.',
                  gradient: 'from-orange-500 to-red-500'
                }
              ].map((skill, index) => (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Decorative corner */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${skill.gradient} opacity-10 rounded-bl-full`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;