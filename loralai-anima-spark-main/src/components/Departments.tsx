import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Computer, Briefcase, Languages, GraduationCap, TestTube, Calculator, Globe, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Departments = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const departments = [
    {
      icon: Computer,
      name: 'Computer Science',
      description: 'Cutting-edge programs in AI, software engineering, and data science',
      programs: ['BS Computer Science', 'MS Software Engineering', 'PhD CS'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Briefcase,
      name: 'Business Administration',
      description: 'Comprehensive business education with focus on entrepreneurship',
      programs: ['BBA', 'MBA', 'Executive MBA'],
      color: 'from-emerald-500 to-green-500'
    },
    {
      icon: Languages,
      name: 'English Language',
      description: 'Literature, linguistics, and communication excellence',
      programs: ['BA English', 'MA English', 'Applied Linguistics'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: GraduationCap,
      name: 'Education',
      description: 'Preparing future educators and educational leaders',
      programs: ['B.Ed', 'M.Ed', 'Educational Psychology'],
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: TestTube,
      name: 'Chemistry',
      description: 'Advanced research in analytical and organic chemistry',
      programs: ['BS Chemistry', 'MS Chemistry', 'Applied Chemistry'],
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: Calculator,
      name: 'Mathematics',
      description: 'Pure and applied mathematics with research focus',
      programs: ['BS Mathematics', 'MS Mathematics', 'Statistics'],
      color: 'from-indigo-500 to-violet-500'
    },
    {
      icon: Globe,
      name: 'Social Sciences',
      description: 'Understanding society, culture, and human behavior',
      programs: ['Sociology', 'Political Science', 'Psychology'],
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: Lightbulb,
      name: 'Engineering',
      description: 'Innovation-driven engineering programs',
      programs: ['Civil Engineering', 'Electrical Engineering', 'Mechanical'],
      color: 'from-yellow-500 to-amber-500'
    }
  ];

  return (
    <section id="departments" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Departments & Programs
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our diverse range of academic departments offering world-class programs designed to shape future leaders and innovators.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift hover-glow cursor-pointer border-2 hover:border-accent transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-br ${dept.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <dept.icon className="text-white" size={32} />
                  </div>
                  <CardTitle className="text-xl text-primary">{dept.name}</CardTitle>
                  <CardDescription className="text-sm">{dept.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Programs Offered:
                    </p>
                    <ul className="space-y-1">
                      {dept.programs.map((program) => (
                        <li key={program} className="text-sm text-foreground flex items-center">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                          {program}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
