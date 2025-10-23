import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import StickyScroll from './components/StickyScroll';
import ProjectsSticky from './components/ProjectsSticky';
import Achievements from './components/Achievements';
import Donate from './components/Donate';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <StickyScroll />
      <ProjectsSticky />
      <Achievements />
      <Donate />
      <Footer />
    </div>
  );
}

export default App;
