import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Departments from '@/components/Departments';
import Research from '@/components/Research';
import News from '@/components/News';
import Admissions from '@/components/Admissions';
import CampusLife from '@/components/CampusLife';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Departments />
      <Research />
      <News />
      <Admissions />
      <CampusLife />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
