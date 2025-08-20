import Footer from '../_components/shared/Footer';
import Navbar from '../_components/shared/Navbar';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900">
      <div className="absolute top-0 left-0 w-100 h-90 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.72),transparent_80%)] blur-lg"></div>
      <Navbar />
      <main className="relative z-10 pt-20">{children}</main>
      <Footer />
    </div>
  );
}
