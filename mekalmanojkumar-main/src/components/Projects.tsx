import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, ExternalLink, Cpu, BookOpen, Users, Eye } from 'lucide-react';

const projects = [
  {
    title: "Robotics System with OpenCV & ML",
    description: "Vision-based robotic system enhanced with machine learning models for autonomous navigation and object detection.",
    tech: ["Python", "OpenCV", "TensorFlow", "Raspberry Pi"],
    category: "AI/ML",
    icon: Eye,
    github: "#"
  },
  {
    title: "Pneumonia Detection Dashboard",
    description: "AI-powered healthcare dashboard for detecting pneumonia from chest X-rays with high accuracy using deep learning.",
    tech: ["Python", "Flask", "Deep Learning", "React"],
    category: "AI/ML",
    icon: Cpu,
    github: "#"
  },
  {
    title: "Library Management System",
    description: "Java-based system using JDBC for comprehensive database management of library resources and user interactions.",
    tech: ["Java", "JDBC", "SQL", "Swing"],
    category: "Full-Stack",
    icon: BookOpen,
    github: "#"
  },
  {
    title: "Migration Workers Application",
    description: "Full-stack solution supporting migration workers, developed for Kerala Migration Hackathon with comprehensive features.",
    tech: ["Python", "Flask", "PostgreSQL", "HTML/CSS"],
    category: "Full-Stack",
    icon: Users,
    github: "#"
  },
  {
    title: "Lane Detection System",
    description: "Computer vision system for real-time lane detection in autonomous driving applications using OpenCV.",
    tech: ["Python", "OpenCV", "NumPy", "ADAS"],
    category: "Computer Vision",
    icon: Eye,
    github: "#"
  },
  {
    title: "File Sharing Application",
    description: "Web-based file sharing application with secure transfers and intuitive user interface.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js"],
    category: "Web Dev",
    icon: ExternalLink,
    github: "#"
  }
];

const categories = ['All', 'AI/ML', 'Full-Stack', 'Computer Vision', 'Web Dev'];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-card/30" />
      
      <div className="section-container relative" ref={ref}>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-primary font-medium mb-4 block">PORTFOLIO</span>
          <h2 className="section-title">
            Digital Product <span className="gradient-text">Showcases</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A collection of projects demonstrating innovation and technical depth
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group glass-card rounded-2xl overflow-hidden glow-border"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              layout
            >
              {/* Project Icon/Preview */}
              <div className="h-48 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 flex items-center justify-center relative overflow-hidden">
                <project.icon className="w-20 h-20 text-primary/50 group-hover:scale-110 transition-transform duration-500" />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a
                    href={project.github}
                    className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <button className="p-3 rounded-full bg-secondary text-secondary-foreground hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-medium text-primary mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-lg font-display font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-muted/50 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
