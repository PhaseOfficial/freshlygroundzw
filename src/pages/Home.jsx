import { Link } from "react-router-dom";
import storeFront from "../assets/store front.jpg";
import insideStore from "../assets/store inside.jpg";
import coffeeImg from "../assets/cofee.jpg";
import breakfastImg from "../assets/breakfast plate.jpg";
import logo from "../assets/brown logo.jpg";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 py-12 overflow-hidden bg-white">
        <div className="absolute -top-20 -left-20 w-64 h-64 opacity-5 pointer-events-none animate-pulse">
           <img src={logo} alt="" className="w-full h-full object-contain rounded-full" />
        </div>

        {/* Decorative Swirl */}
        <div className="absolute top-20 -right-10 opacity-30 pointer-events-none transform rotate-12">
          <svg fill="none" height="240" viewBox="0 0 200 200" width="240" xmlns="http://www.w3.org/2000/svg">
            <path className="sketch-path animate-draw" d="M10 100C10 50 50 10 100 10C150 10 190 50 190 100C190 150 150 190 100 190C50 190 10 150 10 100Z" stroke="#77574d" strokeDasharray="8 8" strokeWidth="1.5"></path>
          </svg>
        </div>
        
        <div className="z-10 max-w-lg relative">
          <div className="mb-6 flex items-center gap-4 animate-bounce">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20 shadow-xl relative">
               <img src={logo} alt="Logo" className="w-full h-full object-cover" />
               {/* Circle highlight doodle */}
               <svg className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] pointer-events-none" viewBox="0 0 100 100">
                 <circle cx="50" cy="50" r="48" fill="none" stroke="#825500" strokeWidth="2" strokeDasharray="300" className="sketch-path" />
               </svg>
            </div>
            <span className="doodle-accent text-tertiary text-lg block transform -rotate-2">Freshly Ground Heaven</span>
          </div>

          <h2 className="font-headline text-5xl md:text-6xl font-black tracking-tighter leading-tight mb-6 text-on-surface">
            Freshly <br />
            <span className="text-primary italic underline decoration-tertiary/40">Ground</span>
          </h2>
          <p className="font-body text-xl text-on-surface-variant mb-8 leading-relaxed">
            Coffee: Liquid that smells like Freshly Ground Heaven! <br/>
            <span className="text-lg opacity-80 italic">We're your cozy corner for caffeine cravings and tasty treats.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/collection" className="sketch-border bg-primary text-on-primary font-bold py-4 px-8 rounded-lg text-lg active:scale-95 transition-all shadow-lg shadow-primary/10 text-center hover:bg-primary/90">
              View Our Menu
            </Link>
            <div className="flex items-center gap-2 mt-4 sm:mt-0 ml-2">
              <span className="material-symbols-outlined text-tertiary animate-spin-slow">schedule</span>
              <span className="font-label text-sm uppercase tracking-widest text-on-surface-variant">Open 7 days a week</span>
            </div>
          </div>

          {/* Connector to next section */}
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-24 h-32 opacity-20 hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 50 0 Q 70 50 50 100 L 40 85 M 50 100 L 60 85" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
            </svg>
          </div>
        </div>
        
        {/* Hero Background Image - Desktop */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[70%] hidden lg:block opacity-20 hover:opacity-40 transition-opacity duration-700 group">
           <img src={storeFront} alt="store front" className="w-full h-full object-cover rounded-l-3xl grayscale group-hover:grayscale-0" />
           <div className="absolute -bottom-4 -left-4 bg-[#ffb954] text-[#442a22] font-handwritten px-6 py-2 text-xl rotate-3 shadow-lg wiggle-element">
              Shop 23
           </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="px-6 py-24 bg-surface-container-low relative">
        {/* Wavy line highlight */}
        <div className="absolute top-0 left-0 w-full h-8 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 40" preserveAspectRatio="none">
            <path d="M 0 20 Q 50 0 100 20 T 200 20 T 300 20 T 400 20 T 500 20 T 600 20 T 700 20 T 800 20 T 900 20 T 1000 20" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>

        <div className="max-w-md mx-auto relative">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[2px] w-12 bg-primary"></div>
            <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-primary">The Vibe</h3>
          </div>
          <div className="relative mb-12 taped-image group">
            <div className="aspect-[4/5] bg-white rounded-sm p-2 shadow-xl transform rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                alt="cozy coffee corner"
                src={insideStore}
              />
            </div>
            {/* Scribble comment */}
            <div className="absolute -right-8 -bottom-4 font-handwritten text-tertiary text-xl rotate-6 wiggle-element bg-white/80 backdrop-blur-sm px-2 py-1 rounded border border-tertiary/10 shadow-sm">
              Our cozy nook!
            </div>
          </div>
          <p className="font-body text-lg leading-relaxed text-on-surface mb-6">
            Located in the heart of Sam Levy Village, we've created a sanctuary for coffee lovers and foodies alike.
          </p>
          <p className="font-body text-on-surface-variant leading-relaxed italic relative">
            "Whether you're here for a quick morning pick-me-up or a relaxed afternoon treat, our space is your space."
            <svg className="absolute -bottom-2 left-0 w-full h-2 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M 0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="#825500" strokeWidth="2" className="sketch-path" />
            </svg>
          </p>
        </div>

        {/* Connector line to next section */}
        <div className="absolute -bottom-16 right-10 w-32 h-32 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path d="M 0 0 Q 50 50 100 100 M 80 100 L 100 100 L 100 80" fill="none" stroke="#8f4c38" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>
      </section>

      {/* Curator's Choice Section */}
      <section className="px-6 py-20 bg-white relative">
        <div className="absolute top-10 right-6 transform rotate-3">
          <span className="doodle-accent text-primary text-xs border-2 border-primary/20 border-dashed px-4 py-1.5 rounded-full bg-white shadow-sm relative overflow-hidden">
            Freshly Baked!
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 40">
              <path d="M 5 5 L 95 35 M 5 35 L 95 5" stroke="#8f4c38" strokeWidth="1" className="sketch-path" />
            </svg>
          </span>
        </div>
        <div className="text-center mb-12 relative">
          <h3 className="font-headline text-4xl font-black mb-2 text-on-surface">Daily Favorites</h3>
          <div className="flex justify-center items-center gap-2 opacity-30">
            <div className="h-px w-8 bg-on-surface"></div>
            <span className="material-symbols-outlined text-xs">favorite</span>
            <div className="h-px w-8 bg-on-surface"></div>
          </div>
          {/* Arrow highlight */}
          <div className="absolute -left-4 top-0 w-12 h-12 text-tertiary opacity-40 -rotate-12 hidden md:block">
            <svg viewBox="0 0 100 100">
              <path d="M 90 10 Q 50 10 10 90 L 25 85 M 10 90 L 15 70" fill="none" stroke="currentColor" strokeWidth="4" className="sketch-path" />
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Item 1 */}
          <div className="group relative">
            <div className="aspect-square bg-surface-container overflow-hidden rounded-2xl taped-image mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="perfect pour"
                src={coffeeImg}
              />
            </div>
            <div className="px-2">
              <h4 className="font-headline text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">Perfect Pour</h4>
              <p className="font-body text-on-surface-variant mt-2 leading-relaxed">
                Liquid that smells like heaven. Hand-crafted with our house-roasted beans.
              </p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="group relative">
            <div className="aspect-square bg-surface-container overflow-hidden rounded-2xl taped-image mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="fresh breakfast"
                src={breakfastImg}
              />
            </div>
            <div className="px-2">
              <h4 className="font-headline text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">Breakfast Plates</h4>
              <p className="font-body text-on-surface-variant mt-2 leading-relaxed">
                Made fresh every morning at 5 AM. The perfect companion to your coffee.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-20 text-center">
          <Link to="/collection" className="group relative inline-flex items-center gap-4 py-5 px-12 transition-all active:scale-95">
            <span className="font-headline font-black text-xl uppercase tracking-tight text-on-surface">Full Menu</span>
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-2 text-primary">arrow_forward</span>
            <div className="absolute inset-0 border-2 border-primary/10 rounded-xl transform translate-x-1 translate-y-1"></div>
            <div className="absolute inset-0 border-2 border-primary rounded-xl"></div>
          </Link>
        </div>
      </section>

      {/* Location Section */}
      <section className="px-6 py-20 bg-surface-dim relative">
        {/* Background scribble circles */}
        <div className="absolute left-10 top-10 w-32 h-32 opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#8f4c38" strokeWidth="1" className="sketch-path" />
            <circle cx="55" cy="45" r="35" fill="none" stroke="#8f4c38" strokeWidth="1" className="sketch-path" />
          </svg>
        </div>

        <div className="bg-white rounded-[2rem] p-10 border-b-8 border-r-8 border-surface-container shadow-sm max-w-3xl mx-auto text-center hover:scale-[1.02] transition-transform duration-500 relative overflow-hidden">
          <span className="material-symbols-outlined text-4xl text-primary mb-6 animate-bounce">location_on</span>
          <h3 className="font-headline text-4xl font-black text-on-surface mb-4">Visit Us</h3>
          <p className="font-body text-lg text-on-surface-variant mb-6 relative inline-block">
             Shop 23, Sam Levy Village, <br/>
             Borrowdale, Harare, Zimbabwe
             {/* Underline highlight */}
             <svg className="absolute -bottom-1 left-0 w-full h-2 opacity-20" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M 0 8 Q 50 2 100 8" fill="none" stroke="#8f4c38" strokeWidth="3" className="sketch-path" />
             </svg>
          </p>
          <div className="flex flex-col gap-2 items-center">
             <span className="font-label text-sm uppercase tracking-widest text-secondary font-bold">Open Every Day</span>
             <span className="font-body text-primary">7:30 AM - 6:00 PM</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
