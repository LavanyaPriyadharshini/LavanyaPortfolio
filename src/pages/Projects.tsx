import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles - Updated for Swiper v12
import 'swiper/swiper-bundle.css';

// Import project images - Update these paths based on your actual image names
import project1_img1 from '../assets/images/project1/image1.png';
import project1_img2 from '../assets/images/project1/image2.png';
import project1_img3 from '../assets/images/project1/image3.png';


import project2_img1 from '../assets/images/project2/image1.png';
import project2_img2 from '../assets/images/project2/image2.png';
import project2_img3 from '../assets/images/project2/image3.png';


// Add more imports as needed



interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  images: string[]; // Changed from single image to array
  githubLink?: string;
  liveLink?: string;
}

function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: 'ATS - Applicant Tracking System',
      description:
        'An online assessment platform for candidate registration, test management, and real-time monitoring. Captures candidate images periodically, enables admin evaluations, and provides a live performance dashboard.',
      technologies: ['Angular', 'ASP.NET Core Web API', 'SQL Server', 'FFmpeg'],
      images: [project1_img1, project1_img2, project1_img3], // Multiple images
      // githubLink: 'https://github.com/yourusername/project1',
      // liveLink: 'https://project1.com',
    },
    {
      id: 2,
      title: 'Dog Park Registration Site',
      description:
        'A web platform for dog park membership registration and management, featuring user sign-ups, slot booking, and payment integration for seamless park access.',
      technologies: ['Angular', 'ASP.NET Core Web API', 'SQL Server', 'RazorPay'],
      images: [], // Add images when available
      // githubLink: 'https://github.com/yourusername/project2',
    },
    {
      id: 3,
      title: 'Vendor Management Portal',
      description:
        'A platform for managing vendor-based candidate onboarding, where vendors submit candidate details and recruiters can track progress, review status, and manage approvals through a centralized dashboard.',
      technologies: ['Angular', 'ASP.NET Core Web API', 'SQL Server'],
     images: [project2_img1, project2_img2, project2_img3],
      liveLink: 'https://project3.com',
    },
    {
      id: 4,
      title: 'Candidate Referral Application',
      description:
        'A web application that enables employees to refer candidates, track referral status, and allows recruiters to manage and update hiring progress in real time.',
      technologies: ['Angular', 'Node.js', 'SQL Server', 'Material-UI'],
      images: [],
      githubLink: 'https://github.com/yourusername/project4',
    },
    {
      id: 5,
      title: 'Ticketing Tool',
      description:
        'An internal support and issue-tracking system for raising, assigning, and resolving tickets, with status updates and role-based access for users and administrators.',
      technologies: ['ASP.NET Web Forms', 'C#', 'SQL Server'],
      images: [],
      liveLink: 'https://project5.com',
    },
    {
      id: 6,
      title: 'ISO Docs',
      description:
        'A document management system for handling ISO process documents, enabling version control, approval workflows, and secure access for auditors and teams.',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
      images: [],
      githubLink: 'https://github.com/yourusername/project6',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A collection of projects I've worked on, showcasing my skills and experience in web development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Project Image Carousel */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative">
                {project.images && project.images.length > 0 ? (
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: false,
                    }}
                    loop={true}
                    className="h-full w-full"
                  >
                    {project.images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <img
                          src={image}
                          alt={`${project.title} - Screenshot ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  // Fallback if no images
                  <div className="h-full flex items-center justify-center">
                    <span className="text-white text-6xl font-bold">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      GitHub →
                    </a>
                  )}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;