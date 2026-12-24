import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Crew from './components/Crew';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Articles from './components/Articles';
import FAQ from './components/FAQ';
import Join from './components/Join';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Intro />
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Crew />
        <Events />
        <Gallery />
        <Articles />
        <FAQ />
        <Join />
      </main>
      <Footer />
    </>
  );
}
