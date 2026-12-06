import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MapContactSection } from './components/MapContactSection';
import { MenuSection } from './components/MenuSection';
import { Preloader } from './components/Preloader';
import { ReviewsSection } from './components/ReviewsSection';

export function App() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <MapContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
