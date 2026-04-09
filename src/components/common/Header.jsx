import { Link } from "react-router-dom";
import logo from "../../assets/brown logo.jpg";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-site-background/80 backdrop-blur-md border-b border-surface-variant/30 transition-all duration-300">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 overflow-hidden rounded-full border border-primary/20 transition-transform duration-500 group-hover:rotate-[360deg]">
              <img src={logo} alt="Freshly Ground Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-xl md:text-2xl font-black text-primary italic font-headline tracking-tight uppercase">
              Freshly Ground
            </h1>
          </Link>
        </div>

        <nav className="hidden md:flex gap-8 items-center">
          <Link to="/" className="font-headline font-bold text-lg tracking-tight text-on-surface/40 hover:text-primary transition-colors duration-300">
            Home
          </Link>
          <Link to="/collection" className="font-headline font-bold text-lg tracking-tight text-on-surface/40 hover:text-primary transition-colors duration-300">
            Menu
          </Link>
          <Link to="/about" className="font-headline font-bold text-lg tracking-tight text-on-surface/40 hover:text-primary transition-colors duration-300">
            Our Story
          </Link>
        </nav>

        <div className="flex items-center gap-2">
           <span className="material-symbols-outlined text-primary text-sm">location_on</span>
           <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant hidden sm:block">Sam Levy Village</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
