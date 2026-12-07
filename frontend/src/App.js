import { useEffect, Component } from "react";
import "@/App.css";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ConvenienceBar from "@/components/ConvenienceBar";
import Marquee from "@/components/Marquee";
import MenuSection from "@/components/MenuSection";
import Reviews from "@/components/Reviews";
import Story from "@/components/Story";
import FooterLocation from "@/components/FooterLocation";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ink flex items-center justify-center p-6 text-center">
          <p className="text-gold font-display text-2xl uppercase tracking-wide">
            Algo se derritió en la plancha… recarga la página.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function KrustaceoLanding() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="relative bg-ink text-white">
      <Navbar />
      <main>
        <Hero />
        <ConvenienceBar />
        <Marquee />
        <MenuSection />
        <Reviews />
        <Story />
        <FooterLocation />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <KrustaceoLanding />
    </ErrorBoundary>
  );
}

export default App;
