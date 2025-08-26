import React, { useState } from 'react';
import { 
  Home, 
  User, 
  Code, 
  FolderOpen, 
  FileText, 
  Mail, 
  Menu, 
  X, 
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Send,
  Star,
  GitFork
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const skills = [
    'Java', 'DSA', 'HTML', 'CSS', 'JavaScript', 
    'MySQL', 'React', 'Node.js', 'Git'
  ];

  const projects = [
    {
      title: 'Student Attendance System',
      description: 'A comprehensive attendance management system built with Java and MySQL for educational institutions.',
      tech: ['Java', 'MySQL', 'Swing'],
      github: 'https://github.com/parampreet/attendance-system',
      demo: '#',
      stars: 24,
      forks: 8
    },
    {
      title: 'Book Blog App',
      description: 'A responsive web application for book reviews and recommendations with modern UI design.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      github: 'https://github.com/parampreet/book-blog',
      demo: 'https://book-blog-demo.vercel.app',
      stars: 18,
      forks: 5
    },
    {
      title: 'DSA Tracker',
      description: 'Track your Data Structures and Algorithms progress with this React-based application.',
      tech: ['React', 'Firebase', 'Tailwind CSS'],
      github: 'https://github.com/parampreet/dsa-tracker',
      demo: 'https://dsa-tracker-demo.vercel.app',
      stars: 32,
      forks: 12
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-white">
              Parampreet Singh
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-gray-900 border-t border-gray-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  Hi, I'm{' '}
                  <span className="text-blue-400">
                    Parampreet Singh
                  </span>
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mt-4">
                  B.E CSE Student | Web Dev & DSA Enthusiast
                </p>
              </div>
              
              <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Passionate Computer Science student with a love for building innovative web applications 
                and solving complex algorithmic problems. Always eager to learn new technologies and 
                contribute to meaningful projects.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                  <Download size={20} />
                  Download Resume
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail size={20} />
                  Contact Me
                </button>
              </div>
            </div>
            
            <div className="flex justify-center order-first lg:order-last">
              <div className="relative">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gray-800 border-4 border-gray-700 p-2">
                  <img
                    src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Parampreet Singh"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-24 sm:h-24 bg-green-600 rounded-full flex items-center justify-center animate-bounce">
                  <Code size={24} className="sm:w-10 sm:h-10 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                I'm a dedicated Computer Science Engineering student at Chitkara University, 
                passionate about creating innovative solutions through code. My journey in 
                technology spans web development, data structures, and algorithmic problem-solving.
              </p>
              
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                I believe in the power of clean, efficient code and user-centered design. 
                Whether it's building responsive web applications or optimizing algorithms, 
                I approach every challenge with curiosity and determination.
              </p>

              <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Education</h3>
                <p className="text-sm sm:text-base text-gray-300">
                  <strong>Bachelor of Engineering in Computer Science</strong><br />
                  Chitkara University<br />
                  Currently pursuing (Expected 2025)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 lg:mt-0">
              <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg text-center">
                <Code className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-semibold text-white">Web Development</h3>
                <p className="text-sm sm:text-base text-gray-400">Full-stack development with modern frameworks</p>
              </div>
              <div className="bg-gray-900 border border-gray-700 p-6 rounded-lg text-center">
                <FolderOpen className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-semibold text-white">DSA</h3>
                <p className="text-sm sm:text-base text-gray-400">Strong foundation in algorithms and data structures</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Skills & Technologies</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="bg-gray-800 border border-gray-700 px-3 py-3 sm:px-6 sm:py-4 rounded-lg hover:border-blue-400 hover:bg-gray-750 transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-sm sm:text-lg font-semibold text-blue-400">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="bg-gray-900 border border-gray-700 rounded-lg hover:border-blue-400 transition-all duration-300 overflow-hidden"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="h-32 sm:h-48 bg-gradient-to-br from-gray-700 to-gray-800 border-b border-gray-700"></div>
                <div className="p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 sm:px-3 bg-blue-900 text-blue-300 rounded-full text-xs sm:text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-sm sm:text-base text-gray-400 hover:text-white transition-colors"
                      >
                        <Github size={18} />
                        <span>Code</span>
                      </a>
                      <a
                        href={project.demo}
                        className="flex items-center gap-2 text-sm sm:text-base text-gray-400 hover:text-blue-400 transition-colors"
                      >
                        <ExternalLink size={18} />
                        <span>Demo</span>
                      </a>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Star size={14} />
                        <span>{project.stars}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork size={14} />
                        <span>{project.forks}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Resume</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 sm:p-12">
            <FileText className="w-16 h-16 sm:w-24 sm:h-24 text-blue-400 mx-auto mb-6 sm:mb-8" />
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Download My Resume</h3>
            <p className="text-base sm:text-lg text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Get a detailed overview of my education, skills, projects, and experience. 
              Perfect for recruitment and collaboration opportunities.
            </p>
            
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 sm:px-12 sm:py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-3 mx-auto">
              <Download size={24} />
              <span className="text-sm sm:text-base">Download Resume (PDF)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
            <p className="text-base sm:text-lg text-gray-400 mt-6 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, interesting projects, 
              or just having a chat about technology. Let's connect!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gray-900 border border-gray-700 rounded-lg">
                    <Mail className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white">Email</p>
                      <p className="text-sm sm:text-base text-gray-400">parampreet.singh@example.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-gray-900 border border-gray-700 rounded-lg">
                    <Linkedin className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white">LinkedIn</p>
                      <p className="text-sm sm:text-base text-gray-400">linkedin.com/in/parampreet-singh</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-gray-900 border border-gray-700 rounded-lg">
                    <Github className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white">GitHub</p>
                      <p className="text-sm sm:text-base text-gray-400">github.com/parampreet</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Send Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-colors"
                    placeholder="Project Collaboration"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-base sm:text-lg text-center md:text-left">© Parampreet Singh, 2025</p>
              <p className="text-sm sm:text-base text-gray-400 text-center md:text-left">All rights reserved.</p>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;