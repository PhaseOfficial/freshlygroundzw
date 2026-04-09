import { Link } from "react-router-dom";
import storeFront from "../assets/store front.jpg";
import insideStore from "../assets/store inside.jpg";
import coffeeImg from "../assets/cofee.jpg";
import breakfastImg from "../assets/breakfast plate.jpg";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center px-6 py-12 overflow-hidden bg-white">
        {/* Decorative Swirl */}
        <div className="absolute top-20 -right-10 opacity-30 pointer-events-none transform rotate-12">
          <svg fill="none" height="240" viewBox="0 0 200 200" width="240" xmlns="http://www.w3.org/2000/svg">
            <path className="animate-draw" d="M10 100C10 50 50 10 100 10C150 10 190 50 190 100C190 150 150 190 100 190C50 190 10 150 10 100Z" stroke="#77574d" strokeDasharray="8 8" strokeWidth="1.5"></path>
          </svg>
        </div>
        <div className="z-10 max-w-lg">
          <span className="doodle-accent text-tertiary text-lg mb-2 block transform -rotate-2">Sam Levy Village, Harare</span>
          <h2 className="font-headline text-5xl md:text-6xl font-black tracking-tighter leading-tight mb-6 text-on-surface">
            Freshly Ground <br />
            <span className="text-primary italic underline decoration-tertiary/40">Coffee Bar</span>
          </h2>
          <p className="font-body text-xl text-on-surface-variant mb-8 leading-relaxed">
            Coffee: Liquid that smells like Freshly Ground Heaven! <br/>
            <span className="text-lg opacity-80 italic">We're your cozy corner for caffeine cravings and tasty treats.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/collection" className="sketch-border bg-primary text-on-primary font-bold py-4 px-8 rounded-lg text-lg active:scale-95 transition-all shadow-lg shadow-primary/10 text-center">
              View Our Menu
            </Link>
            <div className="flex items-center gap-2 mt-4 sm:mt-0 ml-2">
              <span className="material-symbols-outlined text-tertiary">schedule</span>
              <span className="font-label text-sm uppercase tracking-widest text-on-surface-variant">Open 7 days a week</span>
            </div>
          </div>
        </div>
        
        {/* Hero Background Image - Desktop */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[70%] hidden lg:block opacity-20">
           <img src={storeFront} alt="store front" className="w-full h-full object-cover rounded-l-3xl grayscale" />
        </div>

        {/* Hand-drawn Doodle Overlay */}
        <div className="absolute bottom-10 right-10 opacity-10 hidden md:block">
          <span className="material-symbols-outlined text-9xl text-primary">coffee</span>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="px-6 py-20 bg-surface-container-low relative">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[2px] w-12 bg-primary"></div>
            <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-primary">The Vibe</h3>
          </div>
          <div className="relative mb-12 taped-image">
            <div className="aspect-[4/5] bg-white rounded-sm p-2 shadow-xl transform rotate-1">
              <img
                className="w-full h-full object-cover grayscale brightness-90"
                alt="cozy coffee corner"
                src={insideStore}
              />
            </div>
          </div>
          <p className="font-body text-lg leading-relaxed text-on-surface mb-6">
            Located in the heart of Sam Levy Village, we've created a sanctuary for coffee lovers and foodies alike.
          </p>
          <p className="font-body text-on-surface-variant leading-relaxed italic">
            "Whether you're here for a quick morning pick-me-up or a relaxed afternoon treat, our space is your space."
          </p>
        </div>
      </section>

      {/* Curator's Choice Section */}
      <section className="px-6 py-20 bg-white relative">
        <div className="absolute top-10 right-6 transform rotate-3">
          <span className="doodle-accent text-primary text-xs border-2 border-primary/20 border-dashed px-4 py-1.5 rounded-full bg-white shadow-sm">
            Freshly Baked!
          </span>
        </div>
        <div className="text-center mb-12">
          <h3 className="font-headline text-4xl font-black mb-2 text-on-surface">Daily Favorites</h3>
          <div className="flex justify-center items-center gap-2 opacity-30">
            <div className="h-px w-8 bg-on-surface"></div>
            <span className="material-symbols-outlined text-xs">favorite</span>
            <div className="h-px w-8 bg-on-surface"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Item 1 */}
          <div className="group relative">
            <div className="aspect-square bg-surface-container overflow-hidden rounded-2xl taped-image mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="perfect pour"
                src={coffeeImg}
              />
            </div>
            <div className="px-2">
              <h4 className="font-headline text-2xl font-bold text-on-surface">Perfect Pour</h4>
              <p className="font-body text-on-surface-variant mt-2 leading-relaxed">
                Liquid that smells like heaven. Hand-crafted with our house-roasted beans.
              </p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="group relative">
            <div className="aspect-square bg-surface-container overflow-hidden rounded-2xl taped-image mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="fresh breakfast"
                src={breakfastImg}
              />
            </div>
            <div className="px-2">
              <h4 className="font-headline text-2xl font-bold text-on-surface">Breakfast Plates</h4>
              <p className="font-body text-on-surface-variant mt-2 leading-relaxed">
                Made fresh every morning at 5 AM. The perfect companion to your coffee.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-20 text-center">
          <Link to="/collection" className="group relative inline-flex items-center gap-4 py-5 px-12 transition-all">
            <span className="font-headline font-black text-xl uppercase tracking-tight text-on-surface">Full Menu</span>
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-2 text-primary">arrow_forward</span>
            <div className="absolute inset-0 border-2 border-primary/10 rounded-xl transform translate-x-1 translate-y-1"></div>
            <div className="absolute inset-0 border-2 border-primary rounded-xl"></div>
          </Link>
        </div>
      </section>

      {/* Location Section */}
      <section className="px-6 py-20 bg-surface-dim">
        <div className="bg-white rounded-[2rem] p-10 border-b-8 border-r-8 border-surface-container shadow-sm max-w-3xl mx-auto text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-6">location_on</span>
          <h3 className="font-headline text-4xl font-black text-on-surface mb-4">Visit Us</h3>
          <p className="font-body text-lg text-on-surface-variant mb-6">
             Shop 23, Sam Levy Village, <br/>
             Borrowdale, Harare, Zimbabwe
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
