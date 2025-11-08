import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const News = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const newsItems = [
    {
      title: 'UoL Hosts International Conference on Climate Change',
      date: 'March 15, 2025',
      category: 'Events',
      description: 'Leading researchers from around the world gathered to discuss sustainable solutions.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop'
    },
    {
      title: 'New Computer Science Lab Opens with AI Focus',
      date: 'March 10, 2025',
      category: 'Infrastructure',
      description: 'State-of-the-art facility equipped with latest technology for AI and ML research.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'
    },
    {
      title: 'Students Win National Innovation Award',
      date: 'March 5, 2025',
      category: 'Achievements',
      description: 'Engineering students recognized for groundbreaking renewable energy project.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop'
    },
    {
      title: 'Spring Semester Admissions Now Open',
      date: 'February 28, 2025',
      category: 'Admissions',
      description: 'Applications being accepted for all undergraduate and graduate programs.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop'
    },
    {
      title: 'Faculty Research Published in Leading Journal',
      date: 'February 20, 2025',
      category: 'Research',
      description: 'Dr. Ahmed\'s work on sustainable agriculture featured in international publication.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop'
    },
    {
      title: 'Annual Sports Gala Concludes Successfully',
      date: 'February 15, 2025',
      category: 'Campus Life',
      description: 'Students from all departments participated in inter-departmental sports competitions.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop'
    }
  ];

  const categoryColors: Record<string, string> = {
    Events: 'bg-blue-500',
    Infrastructure: 'bg-green-500',
    Achievements: 'bg-purple-500',
    Admissions: 'bg-orange-500',
    Research: 'bg-red-500',
    'Campus Life': 'bg-pink-500'
  };

  return (
    <section id="news" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            News & Events
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest happenings, achievements, and events at the University of Loralai.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift cursor-pointer group overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`${categoryColors[item.category]} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Calendar size={14} className="mr-2" />
                    {item.date}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <button className="text-accent font-medium flex items-center group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={16} className="ml-1 group-hover:ml-0" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Load More News
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default News;
