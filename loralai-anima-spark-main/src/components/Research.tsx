import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Microscope, Cpu, Leaf } from 'lucide-react';
import researchImage from '@/assets/research-lab.jpg';

const Research = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const projects = [
    {
      icon: Microscope,
      title: 'Biomedical Research Initiative',
      description: 'Advancing healthcare through innovative medical research and drug development',
      status: 'Ongoing'
    },
    {
      icon: Cpu,
      title: 'AI & Machine Learning Lab',
      description: 'Developing intelligent systems for real-world applications',
      status: 'Active'
    },
    {
      icon: Leaf,
      title: 'Sustainable Development Studies',
      description: 'Research focused on environmental conservation and sustainable practices',
      status: 'Published'
    },
    {
      icon: FileText,
      title: 'Social Impact Research',
      description: 'Understanding community dynamics and social change',
      status: 'Ongoing'
    }
  ];

  return (
    <section id="research" className="py-20 bg-secondary relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, hsl(215 80% 25%) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Research & Innovation
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Pushing the boundaries of knowledge through groundbreaking research and innovation that addresses real-world challenges.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="bg-card p-6 rounded-xl shadow-lg hover-lift group cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <project.icon className="text-primary-foreground" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                      <span className="text-xs px-3 py-1 bg-accent/20 text-accent rounded-full font-medium">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={researchImage}
                alt="Research Laboratory"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">World-Class Facilities</h3>
                <p className="text-lg">
                  Our state-of-the-art research laboratories are equipped with cutting-edge technology to support groundbreaking discoveries.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Research;
