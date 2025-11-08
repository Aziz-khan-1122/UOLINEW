import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Search, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Admissions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const steps = [
    {
      icon: FileText,
      title: 'Apply Online',
      description: 'Complete the online application form with your academic credentials and personal information.',
      step: 1
    },
    {
      icon: Search,
      title: 'Application Review',
      description: 'Our admissions committee carefully reviews your application and supporting documents.',
      step: 2
    },
    {
      icon: Users,
      title: 'Interview Process',
      description: 'Selected candidates are invited for an interview to assess their fit for the program.',
      step: 3
    },
    {
      icon: CheckCircle,
      title: 'Enrollment',
      description: 'Successful applicants receive admission letters and complete enrollment formalities.',
      step: 4
    }
  ];

  return (
    <section id="admissions" className="py-20 bg-primary text-primary-foreground relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, transparent 25%, currentColor 25%, currentColor 50%, transparent 50%, transparent 75%, currentColor 75%, currentColor)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Admissions Process
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
            Your journey to excellence begins here. Follow these simple steps to join the University of Loralai family.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-accent/30" style={{ top: '6rem' }} />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Number Circle */}
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center relative z-10 shadow-lg">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent-foreground">{step.step}</div>
                    </div>
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300 hover-lift">
                  <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <step.icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector Arrow (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 text-accent">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
                      <path d="M16 4 l12 12 l-12 12 l0 -8 l-12 0 l0 -8 l12 0 Z" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 hover-glow text-lg px-10">
            Start Your Application
          </Button>
          <p className="mt-4 text-primary-foreground/80">
            Have questions? <a href="#contact" className="underline hover:text-accent transition-colors">Contact our admissions team</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Admissions;
