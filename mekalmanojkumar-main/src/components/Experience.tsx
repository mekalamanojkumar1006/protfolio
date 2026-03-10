import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Cloud } from 'lucide-react';

const experiences = [
  {
    role: "Participant & Team Lead",
    organization: "AWS Jam",
    period: "August 2025",
    description: "Led a team in hands-on cloud security and architecture challenges. Collaborated to solve real-world AWS problems under time constraints.",
    highlights: [
      "Cloud security problem-solving",
      "Team leadership and collaboration",
      "Hands-on AWS architecture experience"
    ],
    icon: Cloud,
    type: "event"
  },
  {
    role: "Developer",
    organization: "Kerala Migration Hackathon",
    period: "2024",
    description: "Developed SSH Statement 25083 website for supporting migration workers. Built a full-stack Python application with real-world impact.",
    highlights: [
      "Full-stack development",
      "Social impact project",
      "Hackathon experience"
    ],
    icon: Users,
    type: "hackathon"
  },
  {
    role: "Project Developer",
    organization: "Personal Projects",
    period: "2023 - Present",
    description: "Continuously building AI/ML solutions, robotics systems, and web applications. Focus on innovation and practical problem-solving.",
    highlights: [
      "AI & ML implementations",
      "Computer vision projects",
      "Continuous learning"
    ],
    icon: Award,
    type: "ongoing"
  }
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="section-container" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-primary font-medium mb-4 block">JOURNEY</span>
          <h2 className="section-title">
            My <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Key milestones and experiences in my development journey
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.role}
                className="relative pl-20 pb-12 last:pb-0"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.2 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/30" />

                {/* Content Card */}
                <div className="glass-card p-6 rounded-xl hover:border-primary/30 transition-all group">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <exp.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-muted-foreground text-sm">{exp.organization}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs px-3 py-1 rounded-full bg-muted/50 text-muted-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
