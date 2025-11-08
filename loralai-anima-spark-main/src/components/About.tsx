import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Users, BookOpen, Award, Building2 } from 'lucide-react';

const StatCounter = ({ end, duration = 2 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = (currentTime - startTime) / (duration * 1000);

        if (progress < 1) {
          setCount(Math.floor(end * progress));
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Users, value: 5000, label: 'Students Enrolled', suffix: '+' },
    { icon: BookOpen, value: 12, label: 'Academic Departments', suffix: '' },
    { icon: Award, value: 150, label: 'Faculty Members', suffix: '+' },
    { icon: Building2, value: 50, label: 'Research Projects', suffix: '+' },
  ];

  return (
    <section id="about" className="py-20 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            About University of Loralai
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Founded in 2016, the University of Loralai stands as a beacon of academic excellence in the region, committed to fostering innovation, research, and holistic development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card p-8 rounded-xl shadow-lg hover-lift"
          >
            <h3 className="text-2xl font-bold text-primary mb-4 flex items-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                <Award className="text-primary" size={24} />
              </div>
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To provide world-class education that empowers students with knowledge, skills, and values necessary to excel in their chosen fields and contribute meaningfully to society. We strive to create an environment that promotes critical thinking, creativity, and lifelong learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card p-8 rounded-xl shadow-lg hover-lift"
          >
            <h3 className="text-2xl font-bold text-primary mb-4 flex items-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                <BookOpen className="text-accent" size={24} />
              </div>
              Our Vision
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To be recognized as a leading institution of higher learning that inspires excellence, fosters innovation, and produces graduates who are ethical leaders and global citizens. We envision a university that bridges tradition with modernity and local values with global perspectives.
            </p>
          </motion.div>
        </div>

        {/* Stats Counter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 * index }}
              className="bg-card p-6 rounded-xl text-center shadow-lg hover-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-primary-foreground" size={28} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <StatCounter end={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
