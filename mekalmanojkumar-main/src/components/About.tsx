import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen, School } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const education = [
    {
      icon: GraduationCap,
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Centurion University",
      period: "2023 - 2027",
      color: "primary"
    },
    {
      icon: BookOpen,
      degree: "Intermediate",
      institution: "Sri Balaji Junior College, Hindupur",
      period: "2021 - 2023",
      color: "secondary"
    },
    {
      icon: School,
      degree: "SSC",
      institution: "Santinikathan EM School, Penukonda",
      period: "2020 - 2021",
      color: "accent"
    }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-glow-gradient opacity-30" />
      
      <div className="section-container" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium mb-4 block">ABOUT ME</span>
            <h2 className="section-title mb-6">
              Designing Solutions,
              <br />
              <span className="gradient-text">Not Just Visuals</span>
            </h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm passionate about bridging advanced research and practical applications. 
              My focus lies in developing AI-powered solutions that solve real-world problems, 
              from healthcare diagnostics to autonomous systems.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              With a strong foundation in Python, cloud technologies, and scalable systems, 
              I create solutions that are not only technically robust but also impactful. 
              My experience spans machine learning, computer vision, robotics, and full-stack 
              web development.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <motion.div
                className="text-center p-4 glass-card rounded-xl"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold gradient-text">5+</h3>
                <p className="text-sm text-muted-foreground">Projects</p>
              </motion.div>
              <motion.div
                className="text-center p-4 glass-card rounded-xl"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold gradient-text-secondary">3+</h3>
                <p className="text-sm text-muted-foreground">Tech Stacks</p>
              </motion.div>
              <motion.div
                className="text-center p-4 glass-card rounded-xl"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-3xl font-bold gradient-text">2+</h3>
                <p className="text-sm text-muted-foreground">Years Learning</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <h3 className="text-xl font-display font-semibold mb-8 text-center lg:text-left">
              Educational Journey
            </h3>
            
            <div className="relative pl-8">
              {/* Timeline line */}
              <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />
              
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative mb-8 last:mb-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.15 }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute -left-5 w-4 h-4 rounded-full bg-${item.color} border-4 border-background`} />
                  
                  <div className="glass-card p-6 rounded-xl ml-4 hover:border-primary/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-${item.color}/10`}>
                        <item.icon className={`w-6 h-6 text-${item.color}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{item.degree}</h4>
                        <p className="text-muted-foreground text-sm mb-2">{item.institution}</p>
                        <span className={`text-xs font-medium text-${item.color}`}>{item.period}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
