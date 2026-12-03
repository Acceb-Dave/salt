import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import InfoStrip from './components/InfoStrip.jsx';
import MenuSection from './components/MenuSection.jsx';
import StorySection from './components/StorySection.jsx';
import GallerySection from './components/GallerySection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <InfoStrip />
        <MenuSection />
        <StorySection />
        <GallerySection />
      </main>
      <Footer />
    </>
  );
}
