import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Eye, Code, Palette, Cloud } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning Solutions",
    description: "Custom ML models for image classification, predictive analytics, and real-time data processing. Specialized in healthcare diagnostics like pneumonia detection.",
    color: "primary",
    features: ["Custom ML Models", "Image Classification", "Predictive Analytics"]
  },
  {
    icon: Eye,
    title: "Computer Vision & Robotics",
    description: "Vision-based autonomous systems, lane detection, object tracking. Integration with Raspberry Pi, IoT sensors, and ADAS implementations.",
    color: "secondary",
    features: ["Lane Detection", "Object Tracking", "IoT Integration"]
  },
  {
    icon: Code,
    title: "Full-Stack Web Development",
    description: "Python (Flask) backends with modern frontends. Building dashboards, web tools, and complete applications for real-world use cases.",
    color: "accent",
    features: ["Flask Backend", "React Frontend", "REST APIs"]
  },
  {
    icon: Palette,
    title: "UI/UX for Technical Dashboards",
    description: "Data-heavy UI design for healthcare and disaster management. College navigation apps, file-sharing applications with intuitive interfaces.",
    color: "primary",
    features: ["Dashboard Design", "Mobile Apps", "Data Visualization"]
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps (AWS)",
    description: "Scalable and secure deployments with AWS architecture. Experience from hands-on AWS Jam challenges in cloud security.",
    color: "secondary",
    features: ["AWS Architecture", "Secure Deployment", "Scalability"]
  }
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 relative">
      <div className="section-container" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-primary font-medium mb-4 block">SERVICES</span>
          <h2 className="section-title">
            Expertise Service! <span className="gradient-text">Let's check it out</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Transforming ideas into powerful, scalable solutions
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group glass-card p-8 rounded-2xl relative overflow-hidden glow-border"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-${service.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-8 h-8 text-${service.color}`} />
              </div>

              <h3 className="text-xl font-display font-semibold mb-4 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-3 py-1 rounded-full bg-muted/50 text-muted-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
