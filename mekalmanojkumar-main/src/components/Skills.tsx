import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { name: 'Python', level: 90, category: 'Programming' },
  { name: 'Java', level: 75, category: 'Programming' },
  { name: 'C++', level: 70, category: 'Programming' },
  { name: 'SQL', level: 80, category: 'Programming' },
  { name: 'Machine Learning', level: 85, category: 'AI/ML' },
  { name: 'Computer Vision (OpenCV)', level: 80, category: 'AI/ML' },
  { name: 'Deep Learning', level: 75, category: 'AI/ML' },
  { name: 'Data Science', level: 80, category: 'AI/ML' },
  { name: 'HTML/CSS/JS', level: 85, category: 'Frontend' },
  { name: 'React', level: 70, category: 'Frontend' },
  { name: 'Flask', level: 80, category: 'Backend' },
  { name: 'AWS Cloud', level: 75, category: 'Cloud' },
  { name: 'DSA', level: 80, category: 'Core' },
];

const categories = ['All', 'Programming', 'AI/ML', 'Frontend', 'Backend', 'Cloud', 'Core'];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-card/30" />
      
      <div className="section-container relative" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-primary font-medium mb-4 block">EXPERTISE</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A comprehensive toolkit for building innovative solutions
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="glass-card p-6 rounded-xl glow-border"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-foreground">{skill.name}</h4>
                <span className="text-sm text-primary font-medium">{skill.level}%</span>
              </div>
              
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, hsl(190 95% 55%), hsl(270 80% 60%))',
                  }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                />
              </div>
              
              <span className="text-xs text-muted-foreground mt-2 block">
                {skill.category}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          {['Git', 'Linux', 'Docker', 'REST APIs', 'Raspberry Pi', 'IoT', 'ADAS', 'Flutter'].map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full text-sm font-medium bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
