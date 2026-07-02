import VideoBackground from './components/VideoBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutVillage from './components/AboutVillage';
import JournalGrid from './components/JournalGrid';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="relative w-full bg-background">
      {/* Hero Section Wrapper */}
      <div className="relative min-h-screen w-full overflow-hidden">
        <VideoBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <Hero />
        </div>
      </div>
      
      {/* Scrollable Content */}
      <AboutVillage />
      <JournalGrid />
      <Gallery />
      <Footer />
    </main>
  );
}
